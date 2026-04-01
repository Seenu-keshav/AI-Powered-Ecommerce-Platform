package com.shopx.ui.components.shared;

import com.vaadin.flow.component.html.Div;

public class FooterComponent extends Div {
  public FooterComponent() {
    setText("© " + java.time.Year.now());
  }
}
