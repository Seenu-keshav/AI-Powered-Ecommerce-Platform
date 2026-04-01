package com.shopx.ui.components.admin;

import com.vaadin.flow.component.badge.Badge;

public class OrderStatusBadge extends Badge {
  public OrderStatusBadge(String status) {
    setText(status);
  }
}
