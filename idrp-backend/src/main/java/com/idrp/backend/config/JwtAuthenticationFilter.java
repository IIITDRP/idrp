
package com.idrp.backend.config;

import com.idrp.backend.entity.Admin;
import com.idrp.backend.entity.User;
import com.idrp.backend.entity.UserAccountStatus;
import com.idrp.backend.repository.AdminRepository;
import com.idrp.backend.repository.UserRepository;
import com.idrp.backend.security.CustomUserDetails;
import com.idrp.backend.service.JwtService;

import io.jsonwebtoken.JwtException;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import lombok.RequiredArgsConstructor;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final Logger log =
            LoggerFactory.getLogger(JwtAuthenticationFilter.class);

    private final JwtService jwtService;
    private final AdminRepository adminRepository;
    private final UserRepository userRepository;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        final String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        final String jwt = authHeader.substring(7);

        try {
            String tokenType = jwtService.extractTokenType(jwt);
            String email = jwtService.extractUsername(jwt);

            if (email == null ||
                    SecurityContextHolder.getContext().getAuthentication() != null) {
                filterChain.doFilter(request, response);
                return;
            }

            if ("ADMIN".equals(tokenType) || tokenType == null) {
                authenticateAdmin(jwt, email, request);
            } else if ("USER".equals(tokenType)) {
                authenticateUser(jwt, email, request);
            } else {
                // REGISTRATION tokens and unknown token types
                // must never authenticate normal API requests.
                log.debug("Rejected unsupported JWT token type");
            }

        } catch (JwtException | IllegalArgumentException e) {
            log.debug("Rejecting invalid bearer token: {}", e.getMessage());
        } catch (UsernameNotFoundException e) {
            log.debug("JWT subject does not match an existing account");
        }

        filterChain.doFilter(request, response);
    }

    private void authenticateAdmin(
            String jwt,
            String email,
            HttpServletRequest request
    ) {

        Admin admin = adminRepository.findByEmail(email).orElse(null);

        if (admin == null ||
                !Boolean.TRUE.equals(admin.getActive()) ||
                !jwtService.isTokenValid(jwt, admin)) {
            return;
        }

        var authorities = java.util.List.of(
                new org.springframework.security.core.authority.SimpleGrantedAuthority(
                        "ROLE_" + admin.getRole().name()
                )
        );

       UsernamePasswordAuthenticationToken authentication =
        new UsernamePasswordAuthenticationToken(
                email,
                null,
                authorities
        );

        authentication.setDetails(
                new WebAuthenticationDetailsSource().buildDetails(request)
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
    }

    private void authenticateUser(
            String jwt,
            String email,
            HttpServletRequest request
    ) {

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null ||
                user.getAccountStatus() != UserAccountStatus.ACTIVE ||
                !jwtService.isUserTokenValid(jwt, user)) {
            return;
        }

        CustomUserDetails userDetails = new CustomUserDetails(user);

        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(
                        userDetails,
                        null,
                        userDetails.getAuthorities()
                );

        authentication.setDetails(
                new WebAuthenticationDetailsSource().buildDetails(request)
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
    }
}
