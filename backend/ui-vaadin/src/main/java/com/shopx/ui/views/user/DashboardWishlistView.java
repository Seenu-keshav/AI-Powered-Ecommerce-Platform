package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.user.WishlistItemComponent;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "dashboard/wishlist", layout = MainLayout.class)
public class DashboardWishlistView extends Div {
  public DashboardWishlistView() {
    add(new WishlistItemComponent("Item"));
  }
}
