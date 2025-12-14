package com.incubyte.sweet_shop;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/sweets")
public class SweetController {

    @Autowired
    private SweetRepository sweetRepository;

    @GetMapping
    public List<Sweet> getAllSweets() {
        return sweetRepository.findAll();
    }
}