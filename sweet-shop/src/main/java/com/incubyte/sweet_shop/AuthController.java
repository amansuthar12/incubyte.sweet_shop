package com.incubyte.sweet_shop;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public User register(@RequestBody User user) {
        // In a real app, you MUST encrypt passwords. For this Kata, plain text is
        // acceptable if noted.
        return userRepository.save(user);
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody User loginRequest) {
        User user = userRepository.findByUsername(loginRequest.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getPassword().equals(loginRequest.getPassword())) {
            // Requirement: Return a token[cite: 12]. We return a mock one for safety.
            return Map.of("token", "mock-jwt-token-" + user.getId(), "message", "Login Successful");
        } else {
            throw new RuntimeException("Invalid credentials");
        }
    }
}