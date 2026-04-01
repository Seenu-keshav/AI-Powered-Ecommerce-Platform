package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "admin/users/:userId", layout = AdminLayout.class)
public class AdminUserDetailView extends Div {
  public AdminUserDetailView() {
    setText("User Detail");
  }
}
