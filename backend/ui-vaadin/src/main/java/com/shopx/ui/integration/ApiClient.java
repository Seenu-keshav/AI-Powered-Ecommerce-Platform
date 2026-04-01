package com.shopx.ui.integration;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import java.util.*;

@Component
public class ApiClient {
  private final RestTemplate http = new RestTemplate();

  public List<Map<String, Object>> listProducts() {
    ResponseEntity<List> res = http.getForEntity("http://localhost:8081/products", List.class);
    return res.getBody() == null ? List.of() : res.getBody();
  }

  public Map<String, Object> getCart(String userId) {
    return http.getForObject("http://localhost:8083/cart?userId=" + userId, Map.class);
  }

  public Map<String, Object> checkout(String userId) {
    return http.postForObject("http://localhost:8083/checkout?userId=" + userId, null, Map.class);
  }

  public Map<String, String> login(String email, String password) {
    return http.postForObject("http://localhost:8082/auth/login?email=" + email + "&password=" + password, null, Map.class);
  }

  public Map<String, Object> register(String name, String email, String password) {
    return http.postForObject("http://localhost:8082/auth/register?name=" + name + "&email=" + email + "&password=" + password, null, Map.class);
  }

  public Map<String, String> aiChat(String text) {
    return http.postForObject("http://localhost:8085/ai/chat?text=" + text, null, Map.class);
  }

  public List<String> aiRecommendations(String userId) {
    ResponseEntity<List> res = http.postForEntity("http://localhost:8085/ai/recommendations?userId=" + userId, null, List.class);
    return res.getBody() == null ? List.of() : res.getBody();
  }
}
