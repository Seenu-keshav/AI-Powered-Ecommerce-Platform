package com.shopx.product.seed;

import com.shopx.product.model.Product;
import com.shopx.product.repository.ProductRepository;
import com.shopx.product.search.ElasticsearchIndexService;
import org.springframework.stereotype.Component;
import org.springframework.boot.CommandLineRunner;
import java.util.*;

@Component
public class DataSeeder implements CommandLineRunner {
  private final ProductRepository repo;
  private final ElasticsearchIndexService index;

  public DataSeeder(ProductRepository repo, ElasticsearchIndexService index) {
    this.repo = repo;
    this.index = index;
  }

  @Override
  public void run(String... args) {
    if (!repo.findAll().isEmpty()) return;
    Random rnd = new Random(42);
    String[] cats = {"Fashion","Electronics","Home","Beauty","Sports","Books"};
    String[] brands = {"Alpha","Beta","Gamma","Delta","Omega","Nova"};
    for (int i = 1; i <= 1000; i++) {
      Product p = new Product();
      p.setId("prod-" + i);
      String cat = cats[rnd.nextInt(cats.length)];
      String brand = brands[rnd.nextInt(brands.length)];
      p.setName(brand + " " + cat + " Item " + i);
      p.setDescription("High quality " + cat.toLowerCase() + " product by " + brand + ".");
      p.setPrice(Math.round((10 + rnd.nextDouble() * 990) * 100.0) / 100.0);
      p.setTags(List.of(cat.toLowerCase(), brand.toLowerCase()));
      repo.save(p);
      index.index(p);
    }
  }
}
