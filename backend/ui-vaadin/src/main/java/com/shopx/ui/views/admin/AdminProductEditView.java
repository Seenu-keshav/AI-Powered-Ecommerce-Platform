package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.shopx.ui.components.admin.ProductFormComponent;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "admin/products/edit/:id", layout = AdminLayout.class)
public class AdminProductEditView extends VerticalLayout {
  public AdminProductEditView() {
    add(new ProductFormComponent());
  }
}
