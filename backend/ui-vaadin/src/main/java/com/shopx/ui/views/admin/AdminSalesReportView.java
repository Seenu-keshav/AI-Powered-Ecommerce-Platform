package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "admin/sales-report", layout = AdminLayout.class)
public class AdminSalesReportView extends Div {
  public AdminSalesReportView() {
    setText("Sales Report");
  }
}
