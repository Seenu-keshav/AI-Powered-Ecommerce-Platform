package com.shopx.ui.components.shared;

import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;
import com.vaadin.flow.component.textfield.TextField;

public class SearchBarComponent extends HorizontalLayout {
  public SearchBarComponent() {
    TextField q = new TextField();
    q.setPlaceholder("Search");
    Button go = new Button("Go");
    add(q, go);
  }
}
