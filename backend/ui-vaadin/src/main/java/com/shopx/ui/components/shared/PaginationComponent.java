package com.shopx.ui.components.shared;

import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;

public class PaginationComponent extends HorizontalLayout {
  public PaginationComponent() {
    add(new Button("Prev"), new Button("Next"));
  }
}
