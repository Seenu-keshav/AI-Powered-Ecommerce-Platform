package com.shopx.ai.chatbot;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/ai/assistant")
public class ShoppingAssistantController {
  private final IntentClassifier classifier = new IntentClassifier();
  private final LLMClient llm = new LLMClient();

  @PostMapping("/message")
  public Map<String, String> message(@RequestParam String text) {
    String intent = classifier.classify(text);
    String reply = llm.respond(text);
    return Map.of("intent", intent, "reply", reply);
  }
}
