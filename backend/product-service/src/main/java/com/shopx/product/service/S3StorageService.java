package com.shopx.product.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.*;

@Service
public class S3StorageService {
  public String upload(MultipartFile file) {
    if (file == null || file.isEmpty()) return null;
    try {
      Path dir = Paths.get("backend/product-service/uploads");
      Files.createDirectories(dir);
      Path path = dir.resolve(System.currentTimeMillis() + "_" + file.getOriginalFilename());
      Files.write(path, file.getBytes());
      return "/uploads/" + path.getFileName().toString();
    } catch (IOException e) {
      return null;
    }
  }
}
