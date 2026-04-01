package com.shopx.ai.recommendation;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

@RestController
@RequestMapping("/ai/recommendations")
public class RecommendationController {
  private final RecommendationService service;

  @Autowired
  public RecommendationController(RecommendationService service) {
    this.service = service;
  }

  @GetMapping("/{userId}")
  public List<String> byUser(@PathVariable String userId) { return service.getRecommendations(userId); }

  @PostMapping
  public List<String> post(@RequestParam String userId) { return service.getRecommendations(userId); }
}
