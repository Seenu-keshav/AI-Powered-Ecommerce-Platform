package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "admin/logs", layout = AdminLayout.class)
public class AdminLogsView extends Div {
  public AdminLogsView() {
    setText("Logs");
  }
}
