package com.shopx.product.service;

import com.shopx.product.model.Product;
import com.shopx.product.repository.ProductRepository;
import com.shopx.product.search.ElasticsearchIndexService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.util.*;
import java.util.UUID;

@Service
public class ProductService {
  private final ProductRepository repo;
  private final ElasticsearchIndexService index;
  private final S3StorageService storage;
  private final AiTaggingClient ai;

  @Autowired
  public ProductService(ProductRepository repo, ElasticsearchIndexService index, S3StorageService storage, AiTaggingClient ai) {
    this.repo = repo;
    this.index = index;
    this.storage = storage;
    this.ai = ai;
  }

  public List<Product> list(int page, int limit) {
    List<Product> all = repo.findAll();
    int start = Math.max(0, (page - 1) * limit);
    int end = Math.min(all.size(), start + limit);
    if (start >= all.size()) return List.of();
    return all.subList(start, end);
  }

  public Product get(String id) { return repo.findById(id); }

  public List<Product> search(String q) { return index.search(q); }

  public List<Product> byIds(List<String> ids) {
    List<Product> out = new ArrayList<>();
    for (String id : ids) {
      Product p = repo.findById(id);
      if (p != null) out.add(p);
    }
    return out;
  }

  public List<String> categories() {
    Set<String> set = new LinkedHashSet<>();
    for (Product p : repo.findAll()) {
      for (String t : Optional.ofNullable(p.getTags()).orElse(List.of())) set.add(t);
    }
    return new ArrayList<>(set);
  }

  public List<Product> byTag(String tag, int page, int limit) {
    List<Product> found = new ArrayList<>();
    for (Product p : repo.findAll()) {
      List<String> tags = Optional.ofNullable(p.getTags()).orElse(List.of());
      for (String t : tags) {
        if (t.equalsIgnoreCase(tag)) { found.add(p); break; }
      }
    }
    int start = Math.max(0, (page - 1) * limit);
    int end = Math.min(found.size(), start + limit);
    if (start >= found.size()) return List.of();
    return found.subList(start, end);
  }

  public int count() { return repo.findAll().size(); }

  public Product create(String name, String description, double price, MultipartFile image) {
    Product p = new Product();
    p.setId(UUID.randomUUID().toString());
    p.setName(name);
    p.setDescription(description);
    p.setPrice(price);
    String url = storage.upload(image);
    p.setImageUrl(url);
    List<String> tags = url != null ? ai.tag(url) : List.of();
    p.setTags(tags);
    repo.save(p);
    index.index(p);
    return p;
  }

  public Product update(String id, String name, String description, Double price, MultipartFile image) {
    Product p = repo.findById(id);
    if (p == null) return null;
    if (name != null) p.setName(name);
    if (description != null) p.setDescription(description);
    if (price != null) p.setPrice(price);
    if (image != null && !image.isEmpty()) {
      String url = storage.upload(image);
      p.setImageUrl(url);
      List<String> tags = url != null ? ai.tag(url) : List.of();
      p.setTags(tags);
    }
    repo.save(p);
    index.index(p);
    return p;
  }

  public void delete(String id) {
    repo.delete(id);
    index.remove(id);
  }
}
