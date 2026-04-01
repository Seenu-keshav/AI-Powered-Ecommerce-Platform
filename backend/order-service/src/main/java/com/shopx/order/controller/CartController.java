package com.shopx.order.controller;

import com.shopx.order.model.Cart;
import com.shopx.order.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class CartController {
  private final OrderService service;
  @Autowired
  public CartController(OrderService service) { this.service = service; }

  @PostMapping("/cart")
  public Cart add(@RequestParam String userId, @RequestParam String productId, @RequestParam int qty, @RequestParam double price) {
    return service.addToCart(userId, productId, qty, price);
  }

  @GetMapping("/cart")
  public Cart get(@RequestParam String userId) { return service.getCart(userId); }
}
