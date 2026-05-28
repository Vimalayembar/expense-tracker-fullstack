package com.vimala.expense_tracker_backend.service;

import com.vimala.expense_tracker_backend.dto.AuthRequest;
import com.vimala.expense_tracker_backend.dto.AuthResponse;
import com.vimala.expense_tracker_backend.entity.User;
import com.vimala.expense_tracker_backend.repository.UserRepository;
import com.vimala.expense_tracker_backend.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private final BCryptPasswordEncoder
            passwordEncoder =
            new BCryptPasswordEncoder();

    /* =========================
       REGISTER
    ========================= */

    public AuthResponse register(
            User user) {

        /* EMAIL EXISTS */

        if (
            userRepository
                .findByEmail(
                    user.getEmail()
                )
                .isPresent()
        ) {

            throw new RuntimeException(
                    "Email already exists"
            );
        }

        /* ENCRYPT PASSWORD */

        user.setPassword(

                passwordEncoder.encode(
                        user.getPassword()
                )
        );

        /* SAVE USER */

        userRepository.save(user);

        /* GENERATE TOKEN */

        String token =
                jwtUtil.generateToken(
                        user.getEmail()
                );

        return new AuthResponse(
                token
        );
    }

    /* =========================
       LOGIN
    ========================= */

    public AuthResponse login(
            AuthRequest request) {

        User user =
                userRepository
                    .findByEmail(
                        request.getEmail()
                    )
                    .orElseThrow(
                        () -> new RuntimeException(
                                "Invalid email"
                        )
                    );

        /* CHECK PASSWORD */

        boolean matches =

                passwordEncoder.matches(

                        request.getPassword(),

                        user.getPassword()
                );

        if (!matches) {

            throw new RuntimeException(
                    "Invalid password"
            );
        }

        /* GENERATE JWT */

        String token =
                jwtUtil.generateToken(
                        user.getEmail()
                );

        return new AuthResponse(
                token
        );
    }
}