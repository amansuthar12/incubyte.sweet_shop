package com.incubyte.sweet_shop;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource; // Import this
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc(addFilters = false)
// FIX: Use a temporary in-memory DB for tests to avoid locking the file used by
// the running app
@TestPropertySource(properties = "spring.datasource.url=jdbc:h2:mem:testdb")
public class SweetControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    public void shouldReturnAllSweets() throws Exception {
        // Requirement: GET /api/sweets must return 200 OK
        mockMvc.perform(get("/api/sweets"))
                .andExpect(status().isOk());
    }
    
    @Test
    public void shouldRestockSweet() throws Exception {
        // Requirement: POST /api/sweets/{id}/restock increases quantity
        mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders
                .post("/api/sweets/1/restock")
                .content("5") // Adding 5 items
                .contentType(org.springframework.http.MediaType.APPLICATION_JSON))
                .andExpect(status().isOk());
    }

    @Test
    public void shouldDeleteSweet() throws Exception {
        // Requirement: DELETE /api/sweets/{id} removes the sweet
        mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders
                .delete("/api/sweets/1"))
                .andExpect(status().isOk());
    }
}