package com.ren.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(path = "/api/test")
public class TestController {

    @GetMapping("/public")
    public ResponseEntity<String> getPublic() {
        return ResponseEntity.ok("Public GET endpoint");
    }

    @PostMapping("/public")
    public ResponseEntity<String> postPublic() {
        return ResponseEntity.ok("Public POST endpoint");
    }

    @GetMapping("/protected")
    public ResponseEntity<String> getProtected() {
        return ResponseEntity.ok("Protected GET endpoint");
    }

    @PostMapping("/protected")
    public ResponseEntity<String> postProtected() {
        return ResponseEntity.ok("Protected POST endpoint");
    }
}
