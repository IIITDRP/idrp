
package com.idrp.backend.service;

import com.idrp.backend.entity.Admin;
import com.idrp.backend.entity.User;

import io.jsonwebtoken.Claims;

import java.util.Map;
import java.util.function.Function;

public interface JwtService {

    // Existing Admin token methods
    String generateToken(Admin admin);

    String generateToken(
            Map<String, Object> extraClaims,
            Admin admin
    );

    boolean isTokenValid(String token, Admin admin);

    // New common User token methods
    String generateUserToken(User user);

    boolean isUserTokenValid(String token, User user);

    // Common JWT methods
    String extractUsername(String token);

    <T> T extractClaim(
            String token,
            Function<Claims, T> claimsResolver
    );

    String extractTokenType(String token);
    // Registration verification token methods
String generateRegistrationToken(User user);

boolean isRegistrationTokenValid(
        String token,
        User user
);
}
