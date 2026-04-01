package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.shared.ProductCardComponent;
import com.shopx.ui.integration.ApiClient;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;
import org.springframework.beans.factory.annotation.Autowired;

@Route(value = "home", layout = MainLayout.class)
public class HomeView extends Div {
  @Autowired
  public HomeView(ApiClient api) {
    api.listProducts().forEach(p -> {
      String title = String.valueOf(p.getOrDefault("name", "Product"));
      String price = String.valueOf(p.getOrDefault("price", 0));
      add(new ProductCardComponent(title, "$" + price));
    });
  }
}
