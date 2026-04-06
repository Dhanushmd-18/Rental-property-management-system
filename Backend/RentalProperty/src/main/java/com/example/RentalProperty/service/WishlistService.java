package com.example.RentalProperty.service;

import com.example.RentalProperty.model.*;
import com.example.RentalProperty.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final PropertyRepository propertyRepository;

    public Wishlist addToWishlist(Long propertyId, String email) {

        User user = userRepository.findByEmail(email).orElseThrow();
        Property property = propertyRepository.findById(propertyId).orElseThrow();

        Wishlist wishlist = new Wishlist();
        wishlist.setUser(user);
        wishlist.setProperty(property);

        return wishlistRepository.save(wishlist);
    }

    public List<Wishlist> getWishlist(String email) {

        User user = userRepository.findByEmail(email).orElseThrow();

        return wishlistRepository.findByUserId(user.getId());
    }

    public void deleteWishlistItem(Long id, User actor) {
        Wishlist wishlist = wishlistRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Wishlist item not found"));

        Long ownerId = wishlist.getUser() != null ? wishlist.getUser().getId() : null;
        if (ownerId == null || !ownerId.equals(actor.getId())) {
            throw new AccessDeniedException("You can delete only your own wishlist items");
        }

        wishlistRepository.delete(wishlist);
    }
}