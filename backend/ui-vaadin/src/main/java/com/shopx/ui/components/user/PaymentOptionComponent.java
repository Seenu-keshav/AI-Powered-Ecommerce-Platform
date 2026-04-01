package com.shopx.ui.components.user;

import com.vaadin.flow.component.combobox.ComboBox;

public class PaymentOptionComponent extends ComboBox<String> {
  public PaymentOptionComponent() {
    setItems("Card", "UPI", "COD");
  }
}
