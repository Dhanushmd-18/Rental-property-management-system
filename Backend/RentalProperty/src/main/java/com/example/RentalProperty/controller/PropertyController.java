package com.example.RentalProperty.controller;

import com.example.RentalProperty.enums.PropertyType;
import com.example.RentalProperty.model.Property;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.service.PropertyService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/properties")
@RequiredArgsConstructor
public class PropertyController {

    private final PropertyService propertyService;

    // ✅ ALL USERS
    @GetMapping
    public List<Property> getAll() {
        return propertyService.getAllProperties();
    }

    @GetMapping("/{id}")
    public Property getById(@PathVariable Long id) {
        return propertyService.getPropertyById(id);
    }

    @GetMapping("/owner/{ownerId}")
    public List<Property> getByOwner(@PathVariable Long ownerId) {
        return propertyService.getPropertiesByOwnerId(ownerId);
    }

    // 🔐 ONLY SELLER
    @PreAuthorize("hasRole('SELLER')")
    @PostMapping
    public Property addProperty(@RequestBody Property property,
                                Authentication authentication) {
        User actor = extractAuthenticatedUser(authentication);
        return propertyService.addProperty(property, actor.getEmail());
    }

    // 🔐 SELLER OR ADMIN
    @PreAuthorize("hasAnyRole('SELLER','ADMIN')")
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id, Authentication authentication) {
        User actor = extractAuthenticatedUser(authentication);
        propertyService.deleteProperty(id, actor);

        return "Property deleted successfully";
    }

    private User extractAuthenticatedUser(Authentication authentication) {
        Object principal = authentication.getPrincipal();
        if (principal instanceof User user) {
            return user;
        }
        throw new AccessDeniedException("Unauthorized access");
    }

    // 🔍 search by location
@GetMapping("/search")
public List<Property> search(@RequestParam String location) {
    return propertyService.searchByLocation(location);
}

// 🔍 filter by type
@GetMapping("/type")
public List<Property> filterType(@RequestParam PropertyType type) {
    return propertyService.filterByType(type);
}

// 🔍 filter by price
@GetMapping("/price")
public List<Property> filterPrice(@RequestParam double min,
                                 @RequestParam double max) {
    return propertyService.filterByPrice(min, max);
}
}