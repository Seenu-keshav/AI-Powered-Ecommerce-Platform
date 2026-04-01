package com.shopx.ui.components.user;

import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.formlayout.FormLayout;
import com.vaadin.flow.component.textfield.TextField;

public class AddressFormComponent extends FormLayout {
  public AddressFormComponent() {
    add(new TextField("Street"), new TextField("City"), new TextField("Zip"), new Button("Save"));
  }
}
