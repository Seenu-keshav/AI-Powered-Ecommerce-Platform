package com.shopx.ui.components.admin;

import com.vaadin.flow.component.combobox.ComboBox;

public class UserRoleSelect extends ComboBox<String> {
  public UserRoleSelect() {
    setItems("USER", "ADMIN");
  }
}
