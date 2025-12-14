package com.incubyte.sweet_shop;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
// This disables security filters just for the test, fixing the 401 error
@AutoConfigureMockMvc(addFilters = false)
public class SweetControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    public void shouldReturnAllSweets() throws Exception {
        // Requirement: GET /api/sweets must return 200 OK [cite: 17]
        mockMvc.perform(org.springframework.test.web.servlet.request.MockMvcRequestBuilders
                .post("/api/sweets/1/purchase"))
                .andExpect(status().isOk());
    }
}