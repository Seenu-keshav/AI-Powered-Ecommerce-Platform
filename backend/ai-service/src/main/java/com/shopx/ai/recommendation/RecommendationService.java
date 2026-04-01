package com.shopx.ai.recommendation;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RecommendationService {
  private final CFModel cfModel = new CFModel();

  public List<String> getRecommendations(String userId) {
    return cfModel.predictSimilar(userId);
  }
}
