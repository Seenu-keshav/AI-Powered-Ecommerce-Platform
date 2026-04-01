package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.shopx.ui.components.admin.AnalyticsCard;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "admin", layout = AdminLayout.class)
public class AdminDashboardView extends HorizontalLayout {
  public AdminDashboardView() {
    add(new AnalyticsCard("Sales", "0"));
    add(new AnalyticsCard("Users", "0"));
  }
}
