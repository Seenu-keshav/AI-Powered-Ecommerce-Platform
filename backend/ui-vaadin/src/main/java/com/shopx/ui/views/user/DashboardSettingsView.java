package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "dashboard/settings", layout = MainLayout.class)
public class DashboardSettingsView extends Div {
  public DashboardSettingsView() {
    setText("Settings");
  }
}
