package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "categories", layout = MainLayout.class)
public class CategoriesView extends Div {
  public CategoriesView() {
    setText("Categories");
  }
}
