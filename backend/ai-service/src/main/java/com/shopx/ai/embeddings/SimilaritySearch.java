package com.shopx.ai.embeddings;

import java.util.*;

public class SimilaritySearch {
  public List<String> nearest(float[] query, Map<String, float[]> items, int k) {
    List<Map.Entry<String, float[]>> list = new ArrayList<>(items.entrySet());
    list.sort(Comparator.comparingDouble(e -> -cosine(query, e.getValue())));
    List<String> out = new ArrayList<>();
    for (int i = 0; i < Math.min(k, list.size()); i++) out.add(list.get(i).getKey());
    return out;
  }

  private double cosine(float[] a, float[] b) {
    double dot = 0, na = 0, nb = 0;
    for (int i = 0; i < a.length && i < b.length; i++) {
      dot += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    return dot / (Math.sqrt(na) * Math.sqrt(nb) + 1e-9);
  }
}
