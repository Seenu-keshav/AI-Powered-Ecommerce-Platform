package com.shopx.product.service;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import java.util.List;
import java.util.Arrays;

@Component
public class AiTaggingClient {
  private final RestTemplate http = new RestTemplate();

  public List<String> tag(String imageUrl) {
    try {
      String[] r = http.postForObject("http://localhost:8085/ai/vision/tag?imageUrl=" + imageUrl, null, String[].class);
      return r != null ? Arrays.asList(r) : List.of();
    } catch (Exception e) {
      return List.of();
    }
  }
}
