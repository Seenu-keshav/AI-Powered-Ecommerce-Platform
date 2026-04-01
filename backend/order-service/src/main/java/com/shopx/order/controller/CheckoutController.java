package com.shopx.order.controller;

import com.shopx.order.model.Order;
import com.shopx.order.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class CheckoutController {
  private final OrderService service;
  @Autowired
  public CheckoutController(OrderService service) { this.service = service; }

  @PostMapping("/checkout")
  public Order checkout(@RequestParam String userId) { return service.checkout(userId); }
}
