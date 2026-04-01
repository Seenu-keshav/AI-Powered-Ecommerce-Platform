package com.shopx.user.controller;

import com.shopx.user.model.User;
import com.shopx.user.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
public class UserController {
  private final UserService service;

  @Autowired
  public UserController(UserService service) { this.service = service; }

  @GetMapping("/user/profile")
  public User profile(@RequestParam String userId) {
    return service.profile(userId);
  }

  @PutMapping("/user/profile")
  public User update(@RequestParam String userId, @RequestParam(required=false) String name, @RequestParam(required=false) String email) {
    return service.updateProfile(userId, name, email);
  }

  @GetMapping("/user/orders")
  public List<Map<String, String>> orders(@RequestParam String userId) {
    return List.of();
  }
}
