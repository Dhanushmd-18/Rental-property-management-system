package com.example.RentalProperty.controller;

import com.example.RentalProperty.model.Booking;
import com.example.RentalProperty.model.Property;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.enums.BookingStatus;
import com.example.RentalProperty.service.AdminService;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasAuthority('ROLE_ADMIN')")
public class AdminController {

    private final AdminService adminService;

    // ✅ Constructor
    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // 👤 GET ALL USERS
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return adminService.getAllUsers();
    }

    // ❌ DELETE USER
    @DeleteMapping("/users/{id}")
    public String deleteUser(@PathVariable Long id) {
        adminService.deleteUser(id);
        return "User deleted successfully";
    }

    // 🏠 GET ALL PROPERTIES
    @GetMapping("/properties")
    public List<Property> getAllProperties() {
        return adminService.getAllProperties();
    }

    // ❌ DELETE PROPERTY
    @DeleteMapping("/properties/{id}")
    public String deleteProperty(@PathVariable Long id) {
        adminService.deleteProperty(id);
        return "Property deleted successfully";
    }

    // 📅 GET ALL BOOKINGS
    @GetMapping("/bookings")
    public List<Booking> getAllBookings() {
        return adminService.getAllBookings();
    }

    // 🔄 UPDATE BOOKING STATUS
    @PutMapping("/bookings/{id}")
    public Booking updateBookingStatus(@PathVariable Long id,
                                       @RequestParam BookingStatus status) {
        return adminService.updateBookingStatus(id, status);
    }
}