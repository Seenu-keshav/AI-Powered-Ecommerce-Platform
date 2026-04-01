package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "order-confirmation/:orderId", layout = MainLayout.class)
public class OrderConfirmationView extends Div {
  public OrderConfirmationView() {
    setText("Order Confirmation");
  }
}
