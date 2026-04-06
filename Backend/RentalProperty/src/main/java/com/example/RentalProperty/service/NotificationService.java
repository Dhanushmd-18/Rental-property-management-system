package com.example.RentalProperty.service;

import com.example.RentalProperty.enums.BookingStatus;
import com.example.RentalProperty.model.Booking;
import com.example.RentalProperty.model.Notification;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.repository.BookingRepository;
import com.example.RentalProperty.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final BookingRepository bookingRepository;

    public void createUpcomingCheckoutReminder(Booking booking, int daysBeforeEndDate) {
        if (booking == null || booking.getBuyer() == null || booking.getEndDate() == null) {
            return;
        }

        if (notificationRepository.existsByBookingIdAndReminderDaysBeforeEndDate(
                booking.getId(), daysBeforeEndDate)) {
            return;
        }

        Notification notification = new Notification();
        notification.setUser(booking.getBuyer());
        notification.setBooking(booking);
        notification.setTitle("Booking ending soon");
        notification.setMessage(String.format(
                "%s ends on %s. Your booking will finish in %d day%s.",
                booking.getProperty() != null ? booking.getProperty().getTitle() : "Your booking",
                booking.getEndDate(),
                daysBeforeEndDate,
                daysBeforeEndDate == 1 ? "" : "s"));
        notification.setReminderDaysBeforeEndDate(daysBeforeEndDate);

        notificationRepository.save(notification);
    }

    public List<Notification> getNotificationsForUser(Long userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public Notification markAsRead(Long notificationId, User actor) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        if (!notification.getUser().getId().equals(actor.getId())) {
            throw new RuntimeException("Access denied");
        }

        notification.setReadStatus(true);
        return notificationRepository.save(notification);
    }

    public long getUnreadCountForUser(Long userId) {
        return notificationRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .filter(notification -> !notification.isReadStatus())
                .count();
    }

    @Transactional
    public void generateCheckoutReminders() {
        LocalDate today = LocalDate.now();
        List<Booking> confirmedBookings = bookingRepository.findAll()
                .stream()
            .filter(booking -> booking.getStatus() == BookingStatus.APPROVED)
                .toList();

        for (Booking booking : confirmedBookings) {
            LocalDate endDate = booking.getEndDate();
            if (endDate == null) {
                continue;
            }

            long daysUntilEnd = java.time.temporal.ChronoUnit.DAYS.between(today, endDate);
            if (daysUntilEnd == 3 || daysUntilEnd == 2) {
                createUpcomingCheckoutReminder(booking, (int) daysUntilEnd);
            }
        }
    }
}