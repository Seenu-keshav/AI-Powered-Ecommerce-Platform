package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.shopx.ui.components.admin.ProductFormComponent;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "admin/products/add", layout = AdminLayout.class)
public class AdminProductAddView extends VerticalLayout {
  public AdminProductAddView() {
    add(new ProductFormComponent());
  }
}
