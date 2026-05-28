package com.vimala.expense_tracker_backend.controller;

import com.vimala.expense_tracker_backend.dto.AuthRequest;
import com.vimala.expense_tracker_backend.dto.AuthResponse;
import com.vimala.expense_tracker_backend.entity.User;
import com.vimala.expense_tracker_backend.service.AuthService;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

@RestController

@RequestMapping("/auth")

@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    /* =========================
       REGISTER
    ========================= */

    @PostMapping("/register")
    public AuthResponse register(
            @RequestBody User user) {

        return authService.register(
                user
        );
    }

    /* =========================
       LOGIN
    ========================= */

    @PostMapping("/login")
    public AuthResponse login(
            @RequestBody AuthRequest request) {

        return authService.login(
                request
        );
    }
}