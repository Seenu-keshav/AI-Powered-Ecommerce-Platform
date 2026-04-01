package com.shopx.ui.views.user;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.user.PaymentOptionComponent;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.router.Route;

@Route(value = "checkout/payment", layout = MainLayout.class)
public class CheckoutPaymentView extends Div {
  public CheckoutPaymentView() {
    add(new PaymentOptionComponent());
  }
}
