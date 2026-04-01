package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.user.AddressFormComponent;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "checkout/address", layout = MainLayout.class)
public class CheckoutAddressView extends Div {
  public CheckoutAddressView() {
    add(new AddressFormComponent());
  }
}
