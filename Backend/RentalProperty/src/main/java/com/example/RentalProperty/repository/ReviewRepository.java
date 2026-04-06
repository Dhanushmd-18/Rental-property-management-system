package com.example.RentalProperty.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.RentalProperty.model.Review;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByPropertyId(Long propertyId);
}
