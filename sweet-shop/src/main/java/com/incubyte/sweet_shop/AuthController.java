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

    // Updated Login: Include userId in response
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User loginRequest) {
        User user = userRepository.findByUsername(loginRequest.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getPassword().equals(loginRequest.getPassword())) {
            // Safety Patch for Admin role
            String role = user.getRole();
            if ("admin".equalsIgnoreCase(user.getUsername()))
                role = "ADMIN";
            if (role == null)
                role = "USER";

            return Map.of(
                    "token", "mock-jwt-token-" + user.getId(),
                    "userId", user.getId(), // <--- NEW: Send ID to frontend
                    "role", role,
                    "message", "Login Successful");
        } else {
            throw new RuntimeException("Invalid credentials");
        }
    }

    // New: Update Profile
    @PutMapping("/users/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
        User existing = userRepository.findById(id).orElseThrow();
        existing.setUsername(updatedUser.getUsername());
        existing.setPassword(updatedUser.getPassword());
        return userRepository.save(existing);
    }
}