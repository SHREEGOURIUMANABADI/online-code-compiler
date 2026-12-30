package com.onlinecompiler.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // Register API
    @PostMapping("/register")
    public String register(@RequestBody User user) {

        User existingUser = userRepository.findByUsername(user.getUsername());

        if (existingUser != null) {
            return "Username already exists!";
        }

        userRepository.save(user);

        return "User registered successfully!";
    }

    // Login API
    @PostMapping("/login")
    public String login(@RequestBody User user) {

        User existingUser = userRepository.findByUsername(user.getUsername());

        if (existingUser == null) {
            return "User not found!";
        }

        if (existingUser.getPassword().equals(user.getPassword())) {
            return "Login Successful!";
        }

        return "Wrong Password!";
    }
}