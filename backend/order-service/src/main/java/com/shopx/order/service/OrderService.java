package com.shopx.order.service;

import com.shopx.order.model.*;
import com.shopx.order.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.UUID;

@Service
public class OrderService {
  private final CartRepository carts;
  private final OrderRepository orders;

  @Autowired
  public OrderService(CartRepository carts, OrderRepository orders) { this.carts = carts; this.orders = orders; }

  public Cart addToCart(String userId, String productId, int qty, double price) {
    Cart c = carts.findByUser(userId);
    if (c == null) { c = new Cart(); c.setUserId(userId); }
    CartItem item = new CartItem();
    item.setProductId(productId);
    item.setQuantity(qty);
    item.setPrice(price);
    c.getItems().add(item);
    carts.save(c);
    return c;
  }

  public Cart getCart(String userId) {
    Cart c = carts.findByUser(userId);
    if (c == null) { c = new Cart(); c.setUserId(userId); carts.save(c); }
    return c;
  }

  public Order checkout(String userId) {
    Cart c = getCart(userId);
    Order o = new Order();
    o.setId(UUID.randomUUID().toString());
    o.setUserId(userId);
    List<OrderItem> oi = new ArrayList<>();
    double total = 0;
    for (CartItem ci : c.getItems()) {
      OrderItem it = new OrderItem();
      it.setProductId(ci.getProductId());
      it.setQuantity(ci.getQuantity());
      it.setPrice(ci.getPrice());
      total += ci.getQuantity() * ci.getPrice();
      oi.add(it);
    }
    o.setItems(oi);
    o.setTotal(total);
    o.setStatus("NEW");
    orders.save(o);
    c.getItems().clear();
    carts.save(c);
    return o;
  }

  public Payment verifyPayment(String orderId, String provider, String reference) {
    Payment p = new Payment();
    p.setOrderId(orderId);
    p.setProvider(provider);
    p.setReference(reference);
    p.setStatus("PAID");
    return p;
  }

  public List<Order> listOrders(String userId) { return orders.findByUser(userId); }
}
