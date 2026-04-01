package com.shopx.ui.views.auth;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.components.user.ProfileFormComponent;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "profile", layout = MainLayout.class)
public class ProfileView extends VerticalLayout {
  public ProfileView() {
    add(new ProfileFormComponent());
  }
}
