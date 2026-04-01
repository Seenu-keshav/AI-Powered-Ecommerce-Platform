package com.shopx.ui.components.shared;

import com.vaadin.flow.component.progressbar.ProgressBar;

public class LoadingSpinner extends ProgressBar {
  public LoadingSpinner() {
    setIndeterminate(true);
  }
}
