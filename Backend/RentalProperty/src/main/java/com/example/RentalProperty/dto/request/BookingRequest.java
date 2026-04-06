package com.example.RentalProperty.dto.request;

import java.time.LocalDate;

import lombok.Data;

@Data
public class BookingRequest {

    private Long propertyId;
    private LocalDate startDate;
    private LocalDate endDate;
    private double totalPrice;
}