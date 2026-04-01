package com.shopx.ui.components.shared;

import com.vaadin.flow.component.html.Nav;
import com.vaadin.flow.component.html.Span;

public class BreadcrumbComponent extends Nav {
  public BreadcrumbComponent(String text) {
    add(new Span(text));
  }
}
