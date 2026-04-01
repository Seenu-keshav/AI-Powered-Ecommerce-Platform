package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "admin/ai/recommendation-engine", layout = AdminLayout.class)
public class AdminRecommendationEngineView extends VerticalLayout {
  public AdminRecommendationEngineView() {
    add(new Button("Rebuild Model"));
  }
}
