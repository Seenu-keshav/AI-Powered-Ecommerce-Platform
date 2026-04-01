package com.shopx.user.repository;

import com.shopx.user.model.User;
import org.springframework.stereotype.Repository;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class UserRepository {
  private final Map<String, User> byId = new ConcurrentHashMap<>();
  private final Map<String, User> byEmail = new ConcurrentHashMap<>();

  public User findByEmail(String email) { return byEmail.get(email); }
  public User findById(String id) { return byId.get(id); }
  public void save(User u) { byId.put(u.getId(), u); byEmail.put(u.getEmail(), u); }
}
