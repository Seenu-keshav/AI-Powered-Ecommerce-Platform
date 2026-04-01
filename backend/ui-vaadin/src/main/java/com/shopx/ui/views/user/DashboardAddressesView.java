package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.user.AddressFormComponent;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "dashboard/addresses", layout = MainLayout.class)
public class DashboardAddressesView extends Div {
  public DashboardAddressesView() {
    add(new AddressFormComponent());
  }
}
