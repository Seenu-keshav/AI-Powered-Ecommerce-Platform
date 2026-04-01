package com.shopx.ui.components.admin;

import com.vaadin.flow.component.grid.Grid;

public class AdminTableComponent<T> extends Grid<T> {
  public AdminTableComponent(Class<T> type) {
    super(type);
  }
}
