package com.shopx.ui.views.ai;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.shared.ProductCardComponent;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "recommendations", layout = MainLayout.class)
public class RecommendationsView extends HorizontalLayout {
  public RecommendationsView() {
    add(new ProductCardComponent("Recommended A", "$10"));
    add(new ProductCardComponent("Recommended B", "$12"));
  }
}
