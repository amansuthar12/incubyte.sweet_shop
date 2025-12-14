package com.incubyte.sweet_shop;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable()) // Disable protections for dev speed
                .authorizeHttpRequests(auth -> auth
                        .anyRequest().permitAll() // <--- CRITICAL: Allow all requests
                );
        return http.build();
    }
}