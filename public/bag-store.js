"use strict";

(() => {
  const storageKey = "809-demo-bag-v1";
  const allowedSizes = new Set(["S", "M", "L", "XL"]);

  const normalize = (value) => {
    if (!Array.isArray(value)) return [];
    const items = [];

    value.forEach((entry) => {
      if (
        !entry ||
        !allowedSizes.has(entry.size) ||
        !Number.isInteger(entry.quantity) ||
        entry.quantity < 1
      ) {
        return;
      }

      const quantity = Math.min(entry.quantity, 99);
      const existing = items.find((item) => item.size === entry.size);
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, 99);
      } else {
        items.push({ size: entry.size, quantity });
      }
    });

    return items;
  };

  const read = () => {
    try {
      return normalize(JSON.parse(window.sessionStorage.getItem(storageKey) || "[]"));
    } catch {
      return [];
    }
  };

  const updateIndicators = () => {
    const total = read().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll("[data-bag-count]").forEach((indicator) => {
      indicator.textContent = String(total);
    });
  };

  const write = (items) => {
    const normalized = normalize(items);
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(normalized));
    } catch {
      // Keep the current page usable when browser storage is unavailable.
    }
    updateIndicators();
    return normalized;
  };

  window.BagStore = Object.freeze({
    read,
    write,
    updateIndicators,
    count: () => read().reduce((sum, item) => sum + item.quantity, 0),
  });

  updateIndicators();
})();
