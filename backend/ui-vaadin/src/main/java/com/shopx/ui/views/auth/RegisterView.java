package com.shopx.ui.views.auth;

import com.shopx.ui.layout.MainLayout;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.formlayout.FormLayout;
import com.vaadin.flow.component.textfield.EmailField;
import com.vaadin.flow.component.textfield.PasswordField;
import com.vaadin.flow.component.textfield.TextField;
import com.vaadin.flow.router.Route;

@Route(value = "register", layout = MainLayout.class)
public class RegisterView extends FormLayout {
  public RegisterView() {
    add(new TextField("Name"), new EmailField("Email"), new PasswordField("Password"), new Button("Register"));
  }
}
