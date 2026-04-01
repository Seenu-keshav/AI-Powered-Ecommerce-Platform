package com.shopx.ui.components.user;

import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.formlayout.FormLayout;
import com.vaadin.flow.component.textfield.EmailField;
import com.vaadin.flow.component.textfield.TextField;

public class ProfileFormComponent extends FormLayout {
  public ProfileFormComponent() {
    add(new TextField("Name"), new EmailField("Email"), new Button("Update"));
  }
}
