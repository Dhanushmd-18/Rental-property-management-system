package com.example.RentalProperty.controller;

import com.example.RentalProperty.model.Notification;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @PreAuthorize("hasAnyRole('BUYER','SELLER','ADMIN')")
    @GetMapping("/me")
    public List<Notification> getMyNotifications(Authentication authentication) {
        User actor = extractAuthenticatedUser(authentication);
        return notificationService.getNotificationsForUser(actor.getId());
    }

    @PreAuthorize("hasAnyRole('BUYER','SELLER','ADMIN')")
    @PutMapping("/{id}/read")
    public Notification markAsRead(@PathVariable Long id, Authentication authentication) {
        User actor = extractAuthenticatedUser(authentication);
        return notificationService.markAsRead(id, actor);
    }

    private User extractAuthenticatedUser(Authentication authentication) {
        Object principal = authentication.getPrincipal();
        if (principal instanceof User user) {
            return user;
        }
        throw new RuntimeException("Unauthorized access");
    }
}