package com.example.RentalProperty.controller;

import com.example.RentalProperty.dto.request.ReviewRequest;
import com.example.RentalProperty.model.Review;
import com.example.RentalProperty.model.User;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.RentalProperty.service.ReviewService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping("/property/{propertyId}")
    public java.util.List<Review> getByProperty(@PathVariable Long propertyId) {
        return reviewService.getReviewsByPropertyId(propertyId);
    }

    @PreAuthorize("hasRole('BUYER')")
    @PostMapping("/{propertyId}")
    public Review add(@PathVariable Long propertyId,
                      @RequestBody ReviewRequest request,
                      Authentication auth) {
        User actor = extractAuthenticatedUser(auth);

        return reviewService.addReview(propertyId,
                request.getRating(), request.getComment(), actor.getEmail());
    }

    private User extractAuthenticatedUser(Authentication authentication) {
        Object principal = authentication.getPrincipal();
        if (principal instanceof User user) {
            return user;
        }
        throw new AccessDeniedException("Unauthorized access");
    }
}