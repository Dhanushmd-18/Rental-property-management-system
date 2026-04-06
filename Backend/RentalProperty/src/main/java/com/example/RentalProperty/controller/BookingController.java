package com.example.RentalProperty.controller;

import com.example.RentalProperty.dto.request.BookingRequest;
import com.example.RentalProperty.enums.BookingStatus;
import com.example.RentalProperty.enums.Role;
import com.example.RentalProperty.model.Booking;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.service.BookingService;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    // 🔐 BUYER creates booking
    @PreAuthorize("hasRole('BUYER')")
    @PostMapping
    public Booking createBooking(@RequestBody BookingRequest request,
                                 Authentication authentication) {
        User actor = extractAuthenticatedUser(authentication);
        return bookingService.createBooking(request, actor.getEmail());
    }

    // 🔐 ADMIN / SELLER view all bookings
    @PreAuthorize("hasAnyRole('ADMIN','SELLER')")
    @GetMapping
    public List<Booking> getAll() {
        return bookingService.getAllBookings();
    }

    // 🔐 ADMIN / SELLER update status
    @PreAuthorize("hasAnyRole('ADMIN','SELLER')")
    @PutMapping("/{id}")
    public Booking updateStatus(@PathVariable Long id,
                                @RequestParam BookingStatus status,
                                Authentication authentication) {

        User actor = extractAuthenticatedUser(authentication);
        return bookingService.updateStatus(id, status, actor);
    }

    @PreAuthorize("hasAnyRole('ADMIN','SELLER')")
    @DeleteMapping("/{id}")
    public String deleteBooking(@PathVariable Long id,
                                Authentication authentication) {
        User actor = extractAuthenticatedUser(authentication);
        bookingService.deleteBooking(id, actor);
        return "Booking deleted successfully";
    }

    @PreAuthorize("hasAnyRole('ADMIN','SELLER','BUYER')")
    @GetMapping("/user/{id}")
    public ResponseEntity<List<Booking>> getUserBookings(@PathVariable Long id,
                                                         Authentication authentication) {
        User user = extractAuthenticatedUser(authentication);
        boolean isElevated = user.getRole() == Role.ADMIN || user.getRole() == Role.SELLER;
        if (!isElevated && !user.getId().equals(id)) {
            throw new AccessDeniedException("Access denied");
        }

        return ResponseEntity.ok(bookingService.getBookingsByUserId(id));
    }

    private User extractAuthenticatedUser(Authentication authentication) {
        Object principal = authentication.getPrincipal();
        if (principal instanceof User user) {
            return user;
        }
        throw new AccessDeniedException("Unauthorized access");
    }
}