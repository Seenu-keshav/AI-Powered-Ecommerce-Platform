package com.shopx.user.controller;

import com.shopx.user.model.User;
import com.shopx.user.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {
  private final UserService service;

  @Autowired
  public AuthController(UserService service) { this.service = service; }

  @PostMapping("/register")
  public User register(@RequestParam String name, @RequestParam String email, @RequestParam String password) {
    return service.register(name, email, password);
  }

  @PostMapping("/login")
  public Map<String, String> login(@RequestParam String email, @RequestParam String password) {
    User u = service.login(email, password);
    String token = u != null ? u.getId() : null;
    return Map.of("token", token == null ? "" : token);
  }
}
