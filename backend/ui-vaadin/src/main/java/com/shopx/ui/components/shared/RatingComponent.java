package com.shopx.ui.components.shared;

import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;

public class RatingComponent extends HorizontalLayout {
  public RatingComponent(int stars) {
    for (int i = 0; i < stars; i++) add(new Span("★"));
  }
}
