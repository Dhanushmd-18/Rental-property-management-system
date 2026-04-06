package com.example.RentalProperty.controller;

import com.example.RentalProperty.model.Wishlist;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
@PreAuthorize("hasRole('BUYER')")
public class WishlistController {

    private final WishlistService wishlistService;

    @PostMapping("/{propertyId}")
    public Wishlist add(@PathVariable Long propertyId,
                        Authentication authentication) {
        User actor = extractAuthenticatedUser(authentication);
        return wishlistService.addToWishlist(propertyId, actor.getEmail());
    }

    @GetMapping
    public List<Wishlist> get(Authentication authentication) {
        User actor = extractAuthenticatedUser(authentication);
        return wishlistService.getWishlist(actor.getEmail());
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id,
                         Authentication authentication) {
        User actor = extractAuthenticatedUser(authentication);
        wishlistService.deleteWishlistItem(id, actor);
        return "Wishlist item deleted successfully";
    }

    private User extractAuthenticatedUser(Authentication authentication) {
        Object principal = authentication.getPrincipal();
        if (principal instanceof User user) {
            return user;
        }
        throw new AccessDeniedException("Unauthorized access");
    }
}