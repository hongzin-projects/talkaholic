package com.ren.backend.auth;

import com.ren.backend.user.UserService;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class CustomOidcUserService extends OidcUserService {

    private static final int DISPLAY_NAME_MAX_LENGTH = 100;

    private final UserService userService;

    public CustomOidcUserService(UserService userService) {
        this.userService = userService;
    }

    @Override
    public OidcUser loadUser(OidcUserRequest userRequest) throws OAuth2AuthenticationException {
        OidcUser oidcUser = super.loadUser(userRequest);

        userService.syncUser(
                oidcUser.getSubject(),
                resolveDisplayName(oidcUser.getFullName(), oidcUser.getEmail(), oidcUser.getSubject()),
                oidcUser.getEmail(),
                oidcUser.getPicture());

        return oidcUser;
    }

    private static String resolveDisplayName(String fullName, String email, String subject) {
        String displayName = StringUtils.hasText(fullName) ? fullName : emailLocalPart(email);
        if (!StringUtils.hasText(displayName)) {
            displayName = subject;
        }
        if (!StringUtils.hasText(displayName)) {
            return "User";
        }
        return displayName.length() <= DISPLAY_NAME_MAX_LENGTH
                ? displayName
                : displayName.substring(0, DISPLAY_NAME_MAX_LENGTH);
    }

    private static String emailLocalPart(String email) {
        if (!StringUtils.hasText(email)) {
            return null;
        }
        int atIndex = email.indexOf('@');
        if (atIndex <= 0) {
            return null;
        }
        String localPart = email.substring(0, atIndex);
        return StringUtils.hasText(localPart) ? localPart : null;
    }
}
