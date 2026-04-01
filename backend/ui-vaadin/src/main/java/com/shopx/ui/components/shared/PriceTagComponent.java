package com.shopx.ui.components.shared;

import com.vaadin.flow.component.html.Span;

public class PriceTagComponent extends Span {
  public PriceTagComponent(String price) {
    setText(price);
  }
}
