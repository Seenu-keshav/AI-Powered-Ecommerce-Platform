package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.shared.ProductCardComponent;
import com.shopx.ui.integration.ApiClient;
import com.vaadin.flow.component.orderedlayout.FlexLayout;
import com.vaadin.flow.router.Route;
import org.springframework.beans.factory.annotation.Autowired;

@Route(value = "products", layout = MainLayout.class)
public class ProductsView extends FlexLayout {
  @Autowired
  public ProductsView(ApiClient api) {
    setWrapMode(FlexWrap.WRAP);
    api.listProducts().forEach(p -> {
      String title = String.valueOf(p.getOrDefault("name", "Product"));
      String price = String.valueOf(p.getOrDefault("price", 0));
      add(new ProductCardComponent(title, "$" + price));
    });
  }
}
