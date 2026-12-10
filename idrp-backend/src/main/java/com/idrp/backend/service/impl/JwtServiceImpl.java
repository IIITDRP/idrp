
package com.idrp.backend.service.impl;

import com.idrp.backend.entity.Admin;
import com.idrp.backend.entity.User;
import com.idrp.backend.entity.UserAccountStatus;
import com.idrp.backend.service.JwtService;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import jakarta.annotation.PostConstruct;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service
public class JwtServiceImpl implements JwtService {

    @Value("${app.jwt.secret}")
    private String jwtSecret;

    @Value("${app.jwt.expiration}")
    private long jwtExpiration;

    // User access token: defaults to 10 minutes.
    @Value("${app.jwt.user-access-expiration:600000}")
    private long userAccessExpiration;

    // Registration verification token: defaults to 30 minutes.
    @Value("${app.jwt.registration-token-expiration:1800000}")
    private long registrationTokenExpiration;

    private Key signInKey;

    @PostConstruct
    void validateSecret() {

        byte[] keyBytes;

        try {
            keyBytes = Decoders.BASE64.decode(jwtSecret);
        } catch (IllegalArgumentException e) {
            throw new IllegalStateException(
                    "Invalid JWT Base64 secret", e);
        }

        if (keyBytes.length < 32) {
            throw new IllegalStateException(
                    "JWT secret must contain at least 32 bytes");
        }

        this.signInKey = Keys.hmacShaKeyFor(keyBytes);
    }

    // Admin token generation

    @Override
    public String generateToken(Admin admin) {
        return generateToken(new HashMap<>(), admin);
    }

    @Override
    public String generateToken(
            Map<String, Object> extraClaims,
            Admin admin) {

        extraClaims.put("role", admin.getRole().name());
        extraClaims.put("adminId", admin.getId());
        extraClaims.put("tokenType", "ADMIN");

        return buildToken(
                extraClaims,
                admin.getEmail(),
                jwtExpiration
        );
    }

    // Normal User access token generation

    @Override
    public String generateUserToken(User user) {

        Map<String, Object> claims = new HashMap<>();

        claims.put("userId", user.getId());
        claims.put("role", "USER");
        claims.put("tokenType", "USER");

        return buildToken(
                claims,
                user.getEmail(),
                userAccessExpiration
        );
    }

    // Registration verification token generation

    @Override
    public String generateRegistrationToken(User user) {

        Map<String, Object> claims = new HashMap<>();

        claims.put("userId", user.getId());
        claims.put("tokenType", "REGISTRATION");

        return buildToken(
                claims,
                user.getEmail(),
                registrationTokenExpiration
        );
    }

    // Shared JWT builder

    private String buildToken(
            Map<String, Object> claims,
            String subject,
            long expiration) {

        Date now = new Date();

        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(now)
                .setExpiration(
                        new Date(now.getTime() + expiration))
                .signWith(
                        getSignInKey(),
                        SignatureAlgorithm.HS256)
                .compact();
    }

    // Common JWT methods

    @Override
    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    @Override
    public String extractTokenType(String token) {
        return extractClaim(
                token,
                claims -> claims.get("tokenType", String.class)
        );
    }

    @Override
    public <T> T extractClaim(
            String token,
            Function<Claims, T> claimsResolver) {

        Claims claims = extractAllClaims(token);

        return claimsResolver.apply(claims);
    }

    // Admin token validation

    @Override
    public boolean isTokenValid(String token, Admin admin) {

        String tokenType = extractTokenType(token);
        String username = extractUsername(token);

        return (tokenType == null || "ADMIN".equals(tokenType))
                && username.equals(admin.getEmail())
                && !isTokenExpired(token);
    }

    // Normal User token validation

    @Override
    public boolean isUserTokenValid(String token, User user) {

        String tokenType = extractTokenType(token);
        String username = extractUsername(token);

        Long tokenUserId = extractClaim(
                token,
                claims -> claims.get("userId", Long.class)
        );

        return "USER".equals(tokenType)
                && username.equals(user.getEmail())
                && user.getId().equals(tokenUserId)
                && !isTokenExpired(token);
    }

    // Registration token validation

    @Override
    public boolean isRegistrationTokenValid(
            String token,
            User user) {

        String tokenType = extractTokenType(token);
        String username = extractUsername(token);

        Long tokenUserId = extractClaim(
                token,
                claims -> claims.get("userId", Long.class)
        );

        return "REGISTRATION".equals(tokenType)
                && username.equals(user.getEmail())
                && user.getId().equals(tokenUserId)
                && user.getAccountStatus()
                        == UserAccountStatus.PENDING_VERIFICATION
                && !isTokenExpired(token);
    }

    // Token expiry validation

    private boolean isTokenExpired(String token) {
        return extractClaim(
                token,
                Claims::getExpiration
        ).before(new Date());
    }

    // Extract JWT claims

    private Claims extractAllClaims(String token) {

        return Jwts.parserBuilder()
                .setSigningKey(getSignInKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    private Key getSignInKey() {
        return signInKey;
    }
}
