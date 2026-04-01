package com.shopx.ai.chatbot;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/ai/chat")
public class ChatController {
  private final IntentClassifier classifier = new IntentClassifier();
  private final LLMClient llm = new LLMClient();

  @PostMapping
  public Map<String, String> chat(@RequestParam String text) {
    String intent = classifier.classify(text);
    String reply = llm.respond(text);
    return Map.of("intent", intent, "reply", reply);
  }
}
