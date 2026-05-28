package com.vimala.expense_tracker_backend.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import io.jsonwebtoken.security.Keys;

import org.springframework.stereotype.Component;

import java.security.Key;

import java.util.Date;

@Component
public class JwtUtil {

    private final Key SECRET_KEY =

            Keys.secretKeyFor(
                    SignatureAlgorithm.HS256
            );

    /* =========================
       GENERATE TOKEN
    ========================= */

    public String generateToken(
            String email) {

        return Jwts.builder()

                .setSubject(email)

                .setIssuedAt(
                        new Date()
                )

                .setExpiration(
                        new Date(
                                System.currentTimeMillis()
                                        + 1000 * 60 * 60 * 24
                        )
                )

                .signWith(
                        SECRET_KEY
                )

                .compact();
    }

    /* =========================
       EXTRACT EMAIL
    ========================= */

    public String extractEmail(
            String token) {

        return extractClaims(token)
                .getSubject();
    }

    /* =========================
       EXTRACT CLAIMS
    ========================= */

    private Claims extractClaims(
            String token) {

        return Jwts.parserBuilder()

                .setSigningKey(
                        SECRET_KEY
                )

                .build()

                .parseClaimsJws(
                        token
                )

                .getBody();
    }

    /* =========================
       VALIDATE TOKEN
    ========================= */

    public boolean validateToken(
            String token,
            String email) {

        final String extractedEmail =
                extractEmail(token);

        return extractedEmail.equals(email)
                && !isTokenExpired(token);
    }

    /* =========================
       CHECK EXPIRATION
    ========================= */

    private boolean isTokenExpired(
            String token) {

        return extractClaims(token)

                .getExpiration()

                .before(new Date());
    }
}