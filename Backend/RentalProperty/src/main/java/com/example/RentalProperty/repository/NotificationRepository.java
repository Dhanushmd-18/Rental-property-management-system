package com.example.RentalProperty.repository;

import com.example.RentalProperty.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByUserIdOrderByCreatedAtDesc(Long userId);

    boolean existsByBookingIdAndReminderDaysBeforeEndDate(Long bookingId, Integer reminderDaysBeforeEndDate);
}