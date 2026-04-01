package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "admin/orders/:orderId", layout = AdminLayout.class)
public class AdminOrderDetailView extends Div {
  public AdminOrderDetailView() {
    setText("Order Detail");
  }
}
