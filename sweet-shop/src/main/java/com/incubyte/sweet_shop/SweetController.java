package com.incubyte.sweet_shop;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "*") // <--- Allows React running on ANY port to connect
@RestController
@RequestMapping("/api/sweets")
public class SweetController {

    @Autowired
    private SweetRepository sweetRepository;

    @GetMapping
    public List<Sweet> getAllSweets() {
        return sweetRepository.findAll();
    }

    // Adding a manual add method just in case you need to force-add data
    @PostMapping
    public Sweet addSweet(@RequestBody Sweet sweet) {
        return sweetRepository.save(sweet);
    }
    
    @PostMapping("/{id}/purchase")
    public Sweet purchaseSweet(@PathVariable Long id) {
        Sweet sweet = sweetRepository.findById(id).orElseThrow();
        if (sweet.getQuantity() > 0) {
            sweet.setQuantity(sweet.getQuantity() - 1);
            return sweetRepository.save(sweet);
        } else {
            throw new RuntimeException("Out of Stock");
        }
    }
}