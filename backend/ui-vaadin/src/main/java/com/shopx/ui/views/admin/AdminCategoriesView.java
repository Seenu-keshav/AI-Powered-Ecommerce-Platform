package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.shopx.ui.components.admin.CategoryFormComponent;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "admin/categories", layout = AdminLayout.class)
public class AdminCategoriesView extends VerticalLayout {
  public AdminCategoriesView() {
    add(new CategoryFormComponent());
  }
}
