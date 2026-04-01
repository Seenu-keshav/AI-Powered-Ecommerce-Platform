package com.shopx.ui.layout;

import com.vaadin.flow.component.applayout.AppLayout;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.html.Anchor;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.html.H3;
import com.vaadin.flow.component.orderedlayout.FlexComponent;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;
import com.vaadin.flow.router.RouterLink;

public class MainLayout extends AppLayout {
  public MainLayout() {
    HorizontalLayout header = new HorizontalLayout();
    header.setWidthFull();
    header.setAlignItems(FlexComponent.Alignment.CENTER);
    H3 brand = new H3("ShopX");
    HorizontalLayout nav = new HorizontalLayout(
      new RouterLink("Home", com.shopx.ui.views.user.HomeView.class),
      new RouterLink("Products", com.shopx.ui.views.user.ProductsView.class),
      new RouterLink("Cart", com.shopx.ui.views.user.CartView.class),
      new RouterLink("Dashboard", com.shopx.ui.views.user.DashboardView.class),
      new RouterLink("Assistant", com.shopx.ui.views.ai.AssistantView.class)
    );
    nav.setSpacing(true);
    Div right = new Div(new Anchor("/login", "Login"));
    header.add(brand, nav, right);
    header.expand(nav);
    setPrimarySection(Section.NAVBAR);
    addToNavbar(header);
    Button footer = new Button("© " + java.time.Year.now());
    addToFooter(footer);
  }
}
