package com.ren.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class UserService {

    private final UserRepository userRepository;

    @Autowired
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User getUserByProviderId(String providerId) {
        return userRepository.findByProviderId(providerId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found for provider ID: " + providerId));
    }

    @Transactional
    public void syncUser(String providerId, String email, String username, String avatarUrl) {
        userRepository.findByProviderId(providerId).ifPresentOrElse(
                existingUser -> {
                    existingUser.setEmail(email);
                    userRepository.save(existingUser);
                },
                () -> {
                    User newUser = new User(providerId, email, username, avatarUrl);
                    userRepository.save(newUser);
                }
        );
    }
}
