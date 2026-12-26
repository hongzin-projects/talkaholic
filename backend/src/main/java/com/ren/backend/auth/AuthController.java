package com.ren.backend.auth;

import com.ren.backend.user.User;
import com.ren.backend.user.UserResponseDto;
import com.ren.backend.user.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(path = "/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponseDto> getCurrentUser(@AuthenticationPrincipal OidcUser oidcUser) {
        User user = userService.getUserByProviderId(oidcUser.getSubject());
        return ResponseEntity.ok(UserResponseDto.fromEntity(user));
    }
}
