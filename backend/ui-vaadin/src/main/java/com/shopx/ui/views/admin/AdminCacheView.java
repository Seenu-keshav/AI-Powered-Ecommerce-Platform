package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "admin/cache", layout = AdminLayout.class)
public class AdminCacheView extends VerticalLayout {
  public AdminCacheView() {
    add(new Button("Clear Cache"));
  }
}
