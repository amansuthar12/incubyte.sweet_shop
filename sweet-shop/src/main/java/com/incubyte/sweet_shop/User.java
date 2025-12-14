package com.incubyte.sweet_shop;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "app_users") // 'user' is a reserved keyword in H2
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
    private String password;
}