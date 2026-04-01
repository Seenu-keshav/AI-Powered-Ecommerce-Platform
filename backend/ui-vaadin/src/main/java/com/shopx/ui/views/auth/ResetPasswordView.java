package com.shopx.ui.views.auth;

import com.shopx.ui.layout.MainLayout;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.textfield.PasswordField;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "reset-password", layout = MainLayout.class)
public class ResetPasswordView extends VerticalLayout {
  public ResetPasswordView() {
    add(new PasswordField("New Password"), new Button("Reset"));
  }
}
