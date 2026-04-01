package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "admin/ai/product-ranking", layout = AdminLayout.class)
public class AdminProductRankingView extends Div {
  public AdminProductRankingView() {
    setText("Product Ranking");
  }
}
