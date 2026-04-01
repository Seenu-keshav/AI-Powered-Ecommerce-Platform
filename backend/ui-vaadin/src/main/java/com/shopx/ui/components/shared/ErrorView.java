package com.shopx.ui.components.shared;

import com.vaadin.flow.component.html.Div;

public class ErrorView extends Div {
  public ErrorView(String message) {
    setText(message);
  }
}
