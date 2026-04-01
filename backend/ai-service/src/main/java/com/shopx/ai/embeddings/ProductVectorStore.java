package com.shopx.ai.embeddings;

import java.util.concurrent.ConcurrentHashMap;
import java.util.Map;

public class ProductVectorStore {
  private final Map<String, float[]> store = new ConcurrentHashMap<>();

  public void put(String productId, float[] vec) {
    store.put(productId, vec);
  }

  public Map<String, float[]> all() {
    return store;
  }
}
