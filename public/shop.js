"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  const sizeError = document.querySelector("#size-error");
  const bagStatus = document.querySelector("#bag-status");
  const bagStatusText = document.querySelector("#bag-status-text");
  const sizes = ["S", "M", "L", "XL"];

  const requestedSize = new URLSearchParams(window.location.search).get("size");
  if (sizes.includes(requestedSize)) {
    form.querySelector('input[name="size"][value="' + requestedSize + '"]').checked =
      true;
  }

  window.BagStore.updateIndicators();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    if (!selected || !sizes.includes(selected.value)) {
      sizeError.hidden = false;
      form.querySelectorAll('input[name="size"]').forEach((input) => {
        input.setAttribute("aria-invalid", "true");
      });
      form.querySelector('input[name="size"]').focus();
      return;
    }

    sizeError.hidden = true;
    const items = window.BagStore.read();
    const existing = items.find((item) => item.size === selected.value);
    if (existing && existing.quantity >= 99) {
      bagStatusText.textContent =
        "The demo bag already has the maximum quantity for size " + selected.value + ".";
    } else {
      if (existing) {
        existing.quantity += 1;
      } else {
        items.push({ size: selected.value, quantity: 1 });
      }
      window.BagStore.write(items);
      bagStatusText.textContent =
        "Added size " + selected.value + ". Your bag has " +
        window.BagStore.count() + " " +
        (window.BagStore.count() === 1 ? "item." : "items.");
    }
    bagStatus.hidden = false;
  });

  form.addEventListener("change", () => {
    sizeError.hidden = true;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });
})();
