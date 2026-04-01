package com.shopx.ui.components.admin;

import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.html.H4;

public class AnalyticsCard extends Div {
  public AnalyticsCard(String title, String value) {
    add(new H4(title));
    add(new Div(value));
    addClassName("analytics-card");
  }
}
