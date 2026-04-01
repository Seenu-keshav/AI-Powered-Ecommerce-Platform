package com.shopx.ui.views.auth;

import com.shopx.ui.layout.MainLayout;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.textfield.EmailField;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "forgot-password", layout = MainLayout.class)
public class ForgotPasswordView extends VerticalLayout {
  public ForgotPasswordView() {
    add(new EmailField("Email"), new Button("Send"));
  }
}
