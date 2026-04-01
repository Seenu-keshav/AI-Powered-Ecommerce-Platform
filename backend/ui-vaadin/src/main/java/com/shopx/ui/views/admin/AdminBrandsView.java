package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "admin/brands", layout = AdminLayout.class)
public class AdminBrandsView extends Div {
  public AdminBrandsView() {
    setText("Brands");
  }
}
