package com.shopx.product.search;

import com.shopx.product.model.Product;
import org.springframework.stereotype.Service;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class ElasticsearchIndexService {
  private final Map<String, Product> index = new ConcurrentHashMap<>();

  public void index(Product p) { index.put(p.getId(), p); }
  public void remove(String id) { index.remove(id); }
  public List<Product> search(String q) {
    List<Product> out = new ArrayList<>();
    for (Product p : index.values()) {
      String t = (p.getName() + " " + p.getDescription()).toLowerCase();
      if (t.contains(q.toLowerCase())) out.add(p);
    }
    return out;
  }
}
