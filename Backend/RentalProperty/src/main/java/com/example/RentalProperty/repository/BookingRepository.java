package com.example.RentalProperty.repository;

import com.example.RentalProperty.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    // 🔹 Get bookings by user (buyer)
    List<Booking> findByBuyerId(Long userId);
}