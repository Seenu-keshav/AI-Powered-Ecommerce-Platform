package com.shopx.ai.chatbot;

public class IntentClassifier {
  public String classify(String message) {
    String m = message.toLowerCase();
    if (m.contains("buy") || m.contains("price")) return "purchase";
    if (m.contains("search") || m.contains("find")) return "search";
    return "general";
  }
}
