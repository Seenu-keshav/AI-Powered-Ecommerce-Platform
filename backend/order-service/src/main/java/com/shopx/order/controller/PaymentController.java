package com.shopx.order.controller;

import com.shopx.order.model.Payment;
import com.shopx.order.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class PaymentController {
  private final OrderService service;
  @Autowired
  public PaymentController(OrderService service) { this.service = service; }

  @PostMapping("/payment/verify")
  public Payment verify(@RequestParam String orderId, @RequestParam String provider, @RequestParam String reference) {
    return service.verifyPayment(orderId, provider, reference);
  }
}
