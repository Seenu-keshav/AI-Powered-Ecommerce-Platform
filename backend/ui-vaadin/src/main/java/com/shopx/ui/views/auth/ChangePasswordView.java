package com.shopx.ui.views.auth;

import com.shopx.ui.layout.MainLayout;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.textfield.PasswordField;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "change-password", layout = MainLayout.class)
public class ChangePasswordView extends VerticalLayout {
  public ChangePasswordView() {
    add(new PasswordField("Current"), new PasswordField("New"), new Button("Update"));
  }
}
