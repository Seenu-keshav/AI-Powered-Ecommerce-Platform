package com.shopx.ai.embeddings;

import java.util.Random;

public class EmbeddingGenerator {
  public float[] embed(String text) {
    Random r = new Random(text.hashCode());
    float[] v = new float[8];
    for (int i = 0; i < v.length; i++) v[i] = r.nextFloat();
    return v;
  }
}
