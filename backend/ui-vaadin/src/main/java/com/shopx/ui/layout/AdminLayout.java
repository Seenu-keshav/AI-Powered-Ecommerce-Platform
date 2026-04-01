package com.shopx.ui.layout;

import com.vaadin.flow.component.applayout.AppLayout;
import com.vaadin.flow.component.html.H3;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;
import com.vaadin.flow.router.RouterLink;

public class AdminLayout extends AppLayout {
  public AdminLayout() {
    HorizontalLayout header = new HorizontalLayout();
    H3 brand = new H3("Admin");
    HorizontalLayout nav = new HorizontalLayout(
      new RouterLink("Dashboard", com.shopx.ui.views.admin.AdminDashboardView.class),
      new RouterLink("Products", com.shopx.ui.views.admin.AdminProductsView.class),
      new RouterLink("Orders", com.shopx.ui.views.admin.AdminOrdersView.class),
      new RouterLink("Users", com.shopx.ui.views.admin.AdminUsersView.class)
    );
    header.add(brand, nav);
    header.expand(nav);
    addToNavbar(header);
  }
}
