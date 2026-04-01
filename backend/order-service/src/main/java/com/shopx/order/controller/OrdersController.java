package com.shopx.order.controller;

import com.shopx.order.model.Order;
import com.shopx.order.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class OrdersController {
  private final OrderService service;
  @Autowired
  public OrdersController(OrderService service) { this.service = service; }

  @GetMapping("/orders")
  public List<Order> list(@RequestParam String userId) { return service.listOrders(userId); }
}
