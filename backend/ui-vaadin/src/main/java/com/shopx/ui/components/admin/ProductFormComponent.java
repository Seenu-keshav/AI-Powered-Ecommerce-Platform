package com.shopx.ui.components.admin;

import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.formlayout.FormLayout;
import com.vaadin.flow.component.textfield.TextField;

public class ProductFormComponent extends FormLayout {
  public ProductFormComponent() {
    add(new TextField("Name"), new TextField("Price"), new Button("Save"));
  }
}
