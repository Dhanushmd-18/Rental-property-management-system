package com.example.RentalProperty.dto.request;

import lombok.Data;

@Data
public class ReviewRequest {

    private int rating;
    private String comment;
}