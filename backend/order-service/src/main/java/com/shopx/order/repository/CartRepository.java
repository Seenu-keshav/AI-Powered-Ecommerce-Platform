package com.shopx.order.repository;

import com.shopx.order.model.Cart;
import org.springframework.stereotype.Repository;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class CartRepository {
  private final Map<String, Cart> byUser = new ConcurrentHashMap<>();
  public Cart findByUser(String userId) { return byUser.get(userId); }
  public void save(Cart c) { byUser.put(c.getUserId(), c); }
}
