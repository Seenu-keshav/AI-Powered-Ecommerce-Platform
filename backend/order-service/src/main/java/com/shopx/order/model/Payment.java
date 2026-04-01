package com.shopx.order.model;

public class Payment {
  private String orderId;
  private String status;
  private String provider;
  private String reference;

  public String getOrderId() { return orderId; }
  public void setOrderId(String orderId) { this.orderId = orderId; }
  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
  public String getProvider() { return provider; }
  public void setProvider(String provider) { this.provider = provider; }
  public String getReference() { return reference; }
  public void setReference(String reference) { this.reference = reference; }
}
