package com.shopx.ai.pipeline;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class NightlyReindexJob {
  @Scheduled(cron = "0 0 2 * * *")
  public void run() {
  }
}
