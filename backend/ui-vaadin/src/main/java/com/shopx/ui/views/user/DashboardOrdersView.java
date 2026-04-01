package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.user.OrderItemComponent;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "dashboard/orders", layout = MainLayout.class)
public class DashboardOrdersView extends Div {
  public DashboardOrdersView() {
    add(new OrderItemComponent("#1"));
  }
}
