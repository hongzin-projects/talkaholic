package com.ren.backend.user;

import com.ren.backend.common.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User getUserByProviderId(String providerId) {
        return userRepository.findByProviderId(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found for provider ID: " + providerId));
    }

    @Transactional
    public void syncUser(String providerId, String displayName, String email, String avatarUrl) {
        userRepository.findByProviderId(providerId).ifPresentOrElse(
                existingUser -> {
                    existingUser.setDisplayName(displayName);
                    existingUser.setEmail(email);
                    existingUser.setAvatarUrl(avatarUrl);
                    userRepository.save(existingUser);
                },
                () -> {
                    User newUser = new User(providerId, displayName, email, avatarUrl);
                    userRepository.save(newUser);
                }
        );
    }
}
