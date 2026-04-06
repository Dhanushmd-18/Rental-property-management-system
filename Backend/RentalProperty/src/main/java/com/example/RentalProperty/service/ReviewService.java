package com.example.RentalProperty.service;

import org.springframework.stereotype.Service;

import com.example.RentalProperty.model.Property;
import com.example.RentalProperty.model.Review;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.repository.PropertyRepository;
import com.example.RentalProperty.repository.ReviewRepository;
import com.example.RentalProperty.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final PropertyRepository propertyRepository;

    public Review addReview(Long propertyId, int rating,
                            String comment, String email) {

        User user = userRepository.findByEmail(email).orElseThrow();
        Property property = propertyRepository.findById(propertyId).orElseThrow();

        Review review = new Review();
        review.setUser(user);
        review.setProperty(property);
        review.setRating(rating);
        review.setComment(comment);

        return reviewRepository.save(review);
    }

    public java.util.List<Review> getReviewsByPropertyId(Long propertyId) {
        return reviewRepository.findByPropertyId(propertyId);
    }
}