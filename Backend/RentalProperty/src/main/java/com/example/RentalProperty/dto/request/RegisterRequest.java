package com.example.RentalProperty.dto.request;

import com.fasterxml.jackson.annotation.JsonAlias;
import lombok.Data;

@Data
public class RegisterRequest {

    @JsonAlias("fullName")
    private String name;
    private String email;
    private String password;
    private String role; // ADMIN / SELLER / BUYER
}