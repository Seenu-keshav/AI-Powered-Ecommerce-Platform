package com.shopx.ui.views.auth;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.integration.ApiClient;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.login.LoginForm;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;
import org.springframework.beans.factory.annotation.Autowired;

@Route(value = "login", layout = MainLayout.class)
public class LoginView extends VerticalLayout {
  @Autowired
  public LoginView(ApiClient api) {
    Div result = new Div();
    LoginForm form = new LoginForm();
    form.addLoginListener(e -> {
      var r = api.login(e.getUsername(), e.getPassword());
      result.setText(String.valueOf(r.getOrDefault("reply", r.getOrDefault("token", ""))));
    });
    add(form, result);
  }
}
