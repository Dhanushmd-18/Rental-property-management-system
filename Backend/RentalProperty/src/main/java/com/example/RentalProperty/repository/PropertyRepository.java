package com.example.RentalProperty.repository;

import com.example.RentalProperty.model.Property;
import com.example.RentalProperty.enums.PropertyType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PropertyRepository extends JpaRepository<Property, Long> {

    // 🔍 Search by location
    List<Property> findByLocationContainingIgnoreCase(String location);

    // 🔍 Filter by type
    List<Property> findByType(PropertyType type);

    // 🔍 Filter by price range
    List<Property> findByPriceBetween(double min, double max);

    List<Property> findByOwnerId(Long ownerId);
}