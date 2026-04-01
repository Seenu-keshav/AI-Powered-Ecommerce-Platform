package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.shopx.ui.components.admin.ChartComponent;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "admin/traffic-analytics", layout = AdminLayout.class)
public class AdminTrafficAnalyticsView extends VerticalLayout {
  public AdminTrafficAnalyticsView() {
    add(new ChartComponent());
  }
}
