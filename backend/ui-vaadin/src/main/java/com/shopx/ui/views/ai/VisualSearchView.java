package com.shopx.ui.views.ai;

import com.shopx.ui.layout.MainLayout;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.upload.Upload;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;

@Route(value = "visual-search", layout = MainLayout.class)
public class VisualSearchView extends VerticalLayout {
  public VisualSearchView() {
    add(new Upload(), new Button("Find Similar"));
  }
}
