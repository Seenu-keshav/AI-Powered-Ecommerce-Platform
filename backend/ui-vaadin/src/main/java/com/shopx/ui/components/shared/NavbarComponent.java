package com.shopx.ui.components.shared;

import com.vaadin.flow.component.orderedlayout.HorizontalLayout;
import com.vaadin.flow.router.RouterLink;

public class NavbarComponent extends HorizontalLayout {
  public NavbarComponent() {
    add(
      new RouterLink("Home", com.shopx.ui.views.user.HomeView.class),
      new RouterLink("Products", com.shopx.ui.views.user.ProductsView.class),
      new RouterLink("Cart", com.shopx.ui.views.user.CartView.class),
      new RouterLink("Admin", com.shopx.ui.views.admin.AdminDashboardView.class)
    );
  }
}
