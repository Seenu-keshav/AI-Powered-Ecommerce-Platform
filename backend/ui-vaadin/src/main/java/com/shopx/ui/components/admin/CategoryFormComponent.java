package com.shopx.ui.components.admin;

import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.formlayout.FormLayout;
import com.vaadin.flow.component.textfield.TextField;

public class CategoryFormComponent extends FormLayout {
  public CategoryFormComponent() {
    add(new TextField("Name"), new Button("Save"));
  }
}
