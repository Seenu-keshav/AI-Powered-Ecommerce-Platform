package com.shopx.user.service;

import com.shopx.user.model.User;
import com.shopx.user.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.UUID;

@Service
public class UserService {
  private final UserRepository repo;

  @Autowired
  public UserService(UserRepository repo) { this.repo = repo; }

  public User register(String name, String email, String password) {
    User existing = repo.findByEmail(email);
    if (existing != null) return null;
    User u = new User();
    u.setId(UUID.randomUUID().toString());
    u.setName(name);
    u.setEmail(email);
    u.setPasswordHash(Integer.toHexString(password.hashCode()));
    repo.save(u);
    return u;
  }

  public User login(String email, String password) {
    User u = repo.findByEmail(email);
    if (u == null) return null;
    String h = Integer.toHexString(password.hashCode());
    return h.equals(u.getPasswordHash()) ? u : null;
  }

  public User profile(String userId) { return repo.findById(userId); }

  public User updateProfile(String userId, String name, String email) {
    User u = repo.findById(userId);
    if (u == null) return null;
    if (name != null) u.setName(name);
    if (email != null) u.setEmail(email);
    repo.save(u);
    return u;
  }
}
