package com.shopx.product.controller;

import com.shopx.product.model.Product;
import com.shopx.product.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@RestController
@RequestMapping("/products")
@Validated
public class ProductController {
  private final ProductService service;

  @Autowired
  public ProductController(ProductService service) {
    this.service = service;
  }

  @GetMapping
  public List<Product> list(@RequestParam(defaultValue = "1") int page,
                            @RequestParam(defaultValue = "12") int limit) {
    return service.list(page, limit);
  }

  @GetMapping("/{id}")
  public Product get(@PathVariable String id) {
    return service.get(id);
  }

  @GetMapping("/search")
  public List<Product> search(@RequestParam String q) {
    return service.search(q);
  }

  @GetMapping("/byIds")
  public List<Product> byIds(@RequestParam List<String> ids) {
    return service.byIds(ids);
  }

  @GetMapping("/categories")
  public List<String> categories() { return service.categories(); }

  @GetMapping("/byTag")
  public List<Product> byTag(@RequestParam String tag,
                             @RequestParam(defaultValue = "1") int page,
                             @RequestParam(defaultValue = "12") int limit) {
    return service.byTag(tag, page, limit);
  }

  @GetMapping("/count")
  public int count() { return service.count(); }

  @PostMapping(consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
  public Product create(@RequestPart("name") String name,
                        @RequestPart(value = "description", required = false) String description,
                        @RequestPart("price") double price,
                        @RequestPart(value = "image", required = false) MultipartFile image) {
    return service.create(name, description, price, image);
  }

  @PutMapping(value = "/{id}", consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
  public Product update(@PathVariable String id,
                        @RequestPart(value = "name", required = false) String name,
                        @RequestPart(value = "description", required = false) String description,
                        @RequestPart(value = "price", required = false) Double price,
                        @RequestPart(value = "image", required = false) MultipartFile image) {
    return service.update(id, name, description, price, image);
  }

  @DeleteMapping("/{id}")
  public void delete(@PathVariable String id) {
    service.delete(id);
  }
}
