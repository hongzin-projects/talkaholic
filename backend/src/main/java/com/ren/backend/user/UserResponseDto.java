package com.ren.backend.user;

import java.time.Instant;
import java.util.UUID;

public record UserResponseDto(
        UUID id,
        String displayName,
        String email,
        String avatarUrl,
        Instant createdAt
) {
    public static UserResponseDto fromEntity(User user) {
        return new UserResponseDto(
                user.getId(),
                user.getDisplayName(),
                user.getEmail(),
                user.getAvatarUrl(),
                user.getCreatedAt()
        );
    }
}