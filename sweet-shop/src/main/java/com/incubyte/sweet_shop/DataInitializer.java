package com.incubyte.sweet_shop;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner initDatabase(SweetRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Sweet(null, "Chocolate Fudge", "Chocolate", 50.0, 10));
                repository.save(new Sweet(null, "Rasgulla", "Dairy", 20.0, 5));
                repository.save(new Sweet(null, "Kaju Katli", "Nut", 15.0, 0)); // Out of stock example
            }
        };
    }
}