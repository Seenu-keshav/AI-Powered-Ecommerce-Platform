package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.shared.ProductCardComponent;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "products/:id", layout = MainLayout.class)
public class ProductDetailView extends Div {
  public ProductDetailView() {
    add(new ProductCardComponent("Product", "$0.00"));
  }
}
