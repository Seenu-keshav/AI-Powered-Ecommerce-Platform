package com.shopx.product.repository;

import com.shopx.product.model.Product;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Repository
public class ProductRepository {
  private final Map<String, Product> store = new ConcurrentHashMap<>();
  private final JdbcTemplate jdbc;
  private final boolean useJdbc;

  private final RowMapper<Product> mapper = (rs, i) -> {
    Product p = new Product();
    p.setId(rs.getString("id"));
    p.setName(rs.getString("name"));
    p.setDescription(rs.getString("description"));
    p.setPrice(rs.getDouble("price"));
    p.setImageUrl(rs.getString("image_url"));
    String tags = rs.getString("tags");
    if (tags != null && !tags.isBlank()) p.setTags(Arrays.stream(tags.split(",")).map(String::trim).collect(Collectors.toList()));
    return p;
  };

  @Autowired
  public ProductRepository(Optional<JdbcTemplate> jdbcOpt) {
    this.jdbc = jdbcOpt.orElse(null);
    this.useJdbc = this.jdbc != null;
  }

  public List<Product> findAll() {
    if (useJdbc) {
      return jdbc.query("SELECT id,name,description,price,image_url,tags FROM products", mapper);
    }
    return new ArrayList<>(store.values());
  }

  public Product findById(String id) {
    if (useJdbc) {
      List<Product> list = jdbc.query("SELECT id,name,description,price,image_url,tags FROM products WHERE id=?", mapper, id);
      return list.isEmpty() ? null : list.get(0);
    }
    return store.get(id);
  }

  public void save(Product p) {
    if (useJdbc) {
      String tags = p.getTags() == null ? null : String.join(",", p.getTags());
      int updated = jdbc.update("UPDATE products SET name=?, description=?, price=?, image_url=?, tags=? WHERE id=?",
        p.getName(), p.getDescription(), p.getPrice(), p.getImageUrl(), tags, p.getId());
      if (updated == 0) {
        jdbc.update("INSERT INTO products(id,name,description,price,image_url,tags) VALUES(?,?,?,?,?,?)",
          p.getId(), p.getName(), p.getDescription(), p.getPrice(), p.getImageUrl(), tags);
      }
      return;
    }
    store.put(p.getId(), p);
  }

  public void delete(String id) {
    if (useJdbc) {
      jdbc.update("DELETE FROM products WHERE id=?", id);
      return;
    }
    store.remove(id);
  }
}
