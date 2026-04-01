package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.shopx.ui.components.admin.OrderStatusBadge;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "admin/orders", layout = AdminLayout.class)
public class AdminOrdersView extends Div {
  public AdminOrdersView() {
    add(new OrderStatusBadge("NEW"));
  }
}
