package com.shopx.ai.pipeline;

import org.springframework.stereotype.Component;
import java.util.ArrayDeque;
import java.util.Queue;

@Component
public class ImageProcessingQueue {
  private final Queue<String> q = new ArrayDeque<>();

  public void enqueue(String url) {
    q.add(url);
  }

  public String processNext() {
    return q.poll();
  }
}
