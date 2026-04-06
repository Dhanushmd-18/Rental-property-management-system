package com.example.RentalProperty.service;

import com.example.RentalProperty.enums.PropertyType;
import com.example.RentalProperty.enums.Role;
import com.example.RentalProperty.model.Property;
import com.example.RentalProperty.model.User;
import com.example.RentalProperty.repository.PropertyRepository;
import com.example.RentalProperty.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PropertyService {

    private final PropertyRepository propertyRepository;
    private final UserRepository userRepository;

    // 🔹 Get all properties
    public List<Property> getAllProperties() {
        return propertyRepository.findAll();
    }

    public Property getPropertyById(Long id) {
        return propertyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found"));
    }

    public List<Property> getPropertiesByOwnerId(Long ownerId) {
        return propertyRepository.findByOwnerId(ownerId);
    }

    // 🔹 Add property
    public Property addProperty(Property property, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        property.setOwner(user);

        return propertyRepository.save(property);
    }

    // 🔹 Delete property with ownership check
    public void deleteProperty(Long id, User actor) {
        Property property = propertyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Property not found"));

        if (actor.getRole() != Role.ADMIN) {
            Long ownerId = property.getOwner() != null ? property.getOwner().getId() : null;
            if (ownerId == null || !ownerId.equals(actor.getId())) {
                throw new AccessDeniedException("You can delete only your own properties");
            }
        }

        propertyRepository.delete(property);
    }

    // 🔍 search by location
public List<Property> searchByLocation(String location) {
    return propertyRepository.findByLocationContainingIgnoreCase(location);
}

// 🔍 filter by type
public List<Property> filterByType(PropertyType type) {
    return propertyRepository.findByType(type);
}

// 🔍 filter by price
public List<Property> filterByPrice(double min, double max) {
    return propertyRepository.findByPriceBetween(min, max);
}
}