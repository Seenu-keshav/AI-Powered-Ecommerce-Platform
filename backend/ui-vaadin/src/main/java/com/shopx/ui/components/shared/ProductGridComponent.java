package com.shopx.ui.components.shared;

import com.vaadin.flow.component.grid.Grid;

public class ProductGridComponent extends Grid<String> {
  public ProductGridComponent() {
    addColumn(x -> x).setHeader("Product");
  }
}
