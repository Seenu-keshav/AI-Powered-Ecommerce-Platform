package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.shared.SearchBarComponent;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "search", layout = MainLayout.class)
public class SearchView extends Div {
  public SearchView() {
    add(new SearchBarComponent());
  }
}
