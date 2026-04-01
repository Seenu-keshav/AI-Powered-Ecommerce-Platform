package com.shopx.ai.vision;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/ai/vision")
public class VisionController {
  private final ImageTagger tagger = new ImageTagger();
  private final DuplicateDetector detector = new DuplicateDetector();
  private final com.shopx.ai.embeddings.ProductVectorStore store = new com.shopx.ai.embeddings.ProductVectorStore();
  private final com.shopx.ai.embeddings.EmbeddingGenerator embed = new com.shopx.ai.embeddings.EmbeddingGenerator();
  private final com.shopx.ai.embeddings.SimilaritySearch search = new com.shopx.ai.embeddings.SimilaritySearch();

  @PostMapping("/tag")
  public List<String> tag(@RequestParam String imageUrl) { return tagger.tag(imageUrl); }

  @PostMapping("/similar")
  public List<String> similar(@RequestParam String productId, @RequestParam(defaultValue = "5") int k) {
    float[] v = embed.embed(productId);
    store.put(productId, v);
    return search.nearest(v, store.all(), k);
  }
}
