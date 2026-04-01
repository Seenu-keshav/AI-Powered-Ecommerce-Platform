package com.shopx.ui.views.admin;

import com.shopx.ui.layout.AdminLayout;
import com.vaadin.flow.component.upload.Upload;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "admin/ai/image-tagging", layout = AdminLayout.class)
public class AdminImageTaggingView extends VerticalLayout {
  public AdminImageTaggingView() {
    add(new Upload());
  }
}
