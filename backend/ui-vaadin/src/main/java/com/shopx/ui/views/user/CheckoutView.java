package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.integration.ApiClient;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;
import org.springframework.beans.factory.annotation.Autowired;

@Route(value = "checkout", layout = MainLayout.class)
public class CheckoutView extends Div {
  @Autowired
  public CheckoutView(ApiClient api) {
    Button b = new Button("Checkout", e -> {
      Map<String, Object> o = api.checkout("demo-user");
      setText(String.valueOf(o.getOrDefault("id", "")));
    });
    add(b);
  }
}
