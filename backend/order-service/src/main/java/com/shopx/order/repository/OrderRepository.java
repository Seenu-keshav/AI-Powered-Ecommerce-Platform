package com.shopx.order.repository;

import com.shopx.order.model.Order;
import org.springframework.stereotype.Repository;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class OrderRepository {
  private final Map<String, List<Order>> byUser = new ConcurrentHashMap<>();
  public List<Order> findByUser(String userId) { return byUser.getOrDefault(userId, List.of()); }
  public void save(Order o) { byUser.computeIfAbsent(o.getUserId(), k -> new ArrayList<>()).add(o); }
}
