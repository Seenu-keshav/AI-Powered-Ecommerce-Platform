package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "admin/inventory", layout = AdminLayout.class)
public class AdminInventoryView extends Div {
  public AdminInventoryView() {
    setText("Inventory");
  }
}
