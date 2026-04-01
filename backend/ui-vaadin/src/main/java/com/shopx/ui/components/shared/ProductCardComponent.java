package com.shopx.ui.components.shared;

import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.html.H4;

public class ProductCardComponent extends Div {
  public ProductCardComponent(String title, String price) {
    add(new H4(title));
    add(new Div(new PriceTagComponent(price)));
    add(new Button("Add to Cart"));
    addClassName("product-card");
  }
}
