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

    @GetMapping("/search")
    public List<Sweet> searchSweets(@RequestParam String name) {
        return sweetRepository.findByNameContainingIgnoreCase(name);
    }

    // Adding a manual add method just in case you need to force-add data
    @PostMapping
    public Sweet addSweet(@RequestBody Sweet sweet) {
        return sweetRepository.save(sweet);
    }

    // Admin Feature: Restock
    @PostMapping("/{id}/restock")
    public Sweet restockSweet(@PathVariable Long id, @RequestBody Integer amount) {
        Sweet sweet = sweetRepository.findById(id).orElseThrow();
        sweet.setQuantity(sweet.getQuantity() + amount);
        return sweetRepository.save(sweet);
    }

    // Admin Feature: Delete
    @DeleteMapping("/{id}")
    public void deleteSweet(@PathVariable Long id) {
        sweetRepository.deleteById(id);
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