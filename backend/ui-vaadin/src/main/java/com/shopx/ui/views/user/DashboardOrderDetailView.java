package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "dashboard/orders/:orderId", layout = MainLayout.class)
public class DashboardOrderDetailView extends Div {
  public DashboardOrderDetailView() {
    setText("Order Detail");
  }
}
