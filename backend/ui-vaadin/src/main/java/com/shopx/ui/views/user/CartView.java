package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.user.CartItemComponent;
import com.shopx.ui.integration.ApiClient;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import java.util.Map;

@Route(value = "cart", layout = MainLayout.class)
public class CartView extends Div {
  @Autowired
  public CartView(ApiClient api) {
    Map<String, Object> cart = api.getCart("demo-user");
    List<Map<String, Object>> items = (List<Map<String, Object>>) cart.getOrDefault("items", List.of());
    items.forEach(i -> add(new CartItemComponent(String.valueOf(i.get("productId")))));
  }
}
