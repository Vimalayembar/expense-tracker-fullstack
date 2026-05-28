package com.vimala.expense_tracker_backend.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.security.core.userdetails.User;

import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;

import org.springframework.stereotype.Component;

import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

import java.util.Collections;

@Component
public class JwtFilter
        extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(

            HttpServletRequest request,

            HttpServletResponse response,

            FilterChain filterChain

    ) throws ServletException, IOException {

        /* =========================
           GET AUTH HEADER
        ========================= */

        final String authHeader =
                request.getHeader(
                        "Authorization"
                );

        String email = null;

        String token = null;

        /* =========================
           CHECK TOKEN
        ========================= */

        if (

            authHeader != null

            && authHeader.startsWith(
                    "Bearer "
            )
        ) {

            token =
                    authHeader.substring(7);

            email =
                    jwtUtil.extractEmail(
                            token
                    );
        }

        /* =========================
           AUTHENTICATE USER
        ========================= */

        if (

            email != null

            && SecurityContextHolder
                    .getContext()
                    .getAuthentication()
                    == null
        ) {

            if (

                jwtUtil.validateToken(
                        token,
                        email
                )
            ) {

                UsernamePasswordAuthenticationToken authToken =

                        new UsernamePasswordAuthenticationToken(

                                new User(
                                        email,
                                        "",
                                        Collections.emptyList()
                                ),

                                null,

                                Collections.emptyList()
                        );

                authToken.setDetails(

                        new WebAuthenticationDetailsSource()

                                .buildDetails(
                                        request
                                )
                );

                SecurityContextHolder
                        .getContext()
                        .setAuthentication(
                                authToken
                        );
            }
        }

        filterChain.doFilter(
                request,
                response
        );
    }
}