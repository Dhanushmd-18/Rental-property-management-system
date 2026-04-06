package com.example.RentalProperty.service;

import com.example.RentalProperty.dto.request.BookingRequest;
import com.example.RentalProperty.enums.BookingStatus;
import com.example.RentalProperty.enums.Role;
import com.example.RentalProperty.model.Booking;
import com.example.RentalProperty.model.Property;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.repository.BookingRepository;
import com.example.RentalProperty.repository.PropertyRepository;
import com.example.RentalProperty.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;

    // 🔹 Create booking (Buyer)
    public Booking createBooking(BookingRequest request, String email) {

        User buyer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Property property = propertyRepository.findById(request.getPropertyId())
                .orElseThrow(() -> new RuntimeException("Property not found"));

        Booking booking = new Booking();
        booking.setBuyer(buyer);
        booking.setProperty(property);
        booking.setStatus(BookingStatus.PENDING);
        booking.setStartDate(request.getStartDate());
        booking.setEndDate(request.getEndDate());
        booking.setTotalPrice(request.getTotalPrice());

        return bookingRepository.save(booking);
    }

    // 🔹 Get all bookings
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // 🔹 Get bookings by user ID ✅ (FIXED METHOD)
    public List<Booking> getBookingsByUserId(Long userId) {
        return bookingRepository.findByBuyerId(userId);
    }

    // 🔹 Update booking status
    public Booking updateStatus(Long bookingId, BookingStatus status, User actor) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (actor.getRole() != Role.ADMIN) {
            Long ownerId = booking.getProperty() != null && booking.getProperty().getOwner() != null
                    ? booking.getProperty().getOwner().getId()
                    : null;

            if (ownerId == null || !ownerId.equals(actor.getId())) {
                throw new AccessDeniedException("You can update only bookings for your own properties");
            }
        }

        booking.setStatus(status);

        return bookingRepository.save(booking);
    }

    public void deleteBooking(Long id, User actor) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (actor.getRole() != Role.ADMIN) {
            Long ownerId = booking.getProperty() != null && booking.getProperty().getOwner() != null
                    ? booking.getProperty().getOwner().getId()
                    : null;

            if (ownerId == null || !ownerId.equals(actor.getId())) {
                throw new AccessDeniedException("You can delete only bookings for your own properties");
            }
        }

        bookingRepository.delete(booking);
    }
}