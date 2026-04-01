package com.shopx.order.model;

import java.util.*;

public class Order {
  private String id;
  private String userId;
  private List<OrderItem> items = new ArrayList<>();
  private double total;
  private String status;

  public String getId() { return id; }
  public void setId(String id) { this.id = id; }
  public String getUserId() { return userId; }
  public void setUserId(String userId) { this.userId = userId; }
  public List<OrderItem> getItems() { return items; }
  public void setItems(List<OrderItem> items) { this.items = items; }
  public double getTotal() { return total; }
  public void setTotal(double total) { this.total = total; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
}
