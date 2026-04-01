package com.shopx.ui.views.ai;

import com.shopx.ui.layout.MainLayout;
import com.shopx.ui.integration.ApiClient;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.textfield.TextArea;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;
import org.springframework.beans.factory.annotation.Autowired;

@Route(value = "assistant", layout = MainLayout.class)
public class AssistantView extends VerticalLayout {
  @Autowired
  public AssistantView(ApiClient api) {
    TextArea t = new TextArea("Chat");
    Button send = new Button("Send", e -> {
      var r = api.aiChat(String.valueOf(t.getValue()));
      t.setValue(String.valueOf(r.getOrDefault("reply", "")));
    });
    add(t, send);
  }
}
