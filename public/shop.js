"use strict";

(() => {
  const STORAGE_KEY = "809-shopping-bag";
  const PRICE = 28;
  const sizes = ["S", "M", "L", "XL"];
  const readBag = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(value)
        ? value.filter(
            (item) =>
              sizes.includes(item.size) &&
              Number.isInteger(item.quantity) &&
              item.quantity > 0,
          )
        : [];
    } catch {
      return [];
    }
  };
  let bag = readBag();
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
  const count = () => bag.reduce((sum, item) => sum + item.quantity, 0);
  const money = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  const badge = document.querySelector("#bag-count");
  const updateBadge = () => {
    if (badge) badge.textContent = String(count());
  };
  const status = document.querySelector("#bag-status");
  const items = document.querySelector("#bag-items");
  const subtotal = document.querySelector("#bag-subtotal");
  const clear = document.querySelector("#clear-bag");
  const checkout = document.querySelector("#demo-checkout");
  const empty = document.querySelector("#bag-empty");
  const content = document.querySelector("#bag-layout");

  const render = () => {
    updateBadge();
    if (!items) return;
    items.replaceChildren();
    const isEmpty = bag.length === 0;
    if (empty) empty.hidden = !isEmpty;
    if (content) content.hidden = isEmpty;
    if (clear) clear.disabled = isEmpty;
    if (status)
      status.textContent = isEmpty
        ? "Your bag is currently empty."
        : `${count()} ${count() === 1 ? "item" : "items"} in your bag`;
    bag.forEach(({ size, quantity }) => {
      const row = document.createElement("li");
      row.className = "bag-product";
      const image = document.createElement("img");
      image.src = "assets/white-shirt.svg";
      image.alt = "White 809 T-shirt";
      image.width = 112;
      image.height = 124;
      const details = document.createElement("div");
      details.className = "bag-product-details";
      const title = document.createElement("h3");
      title.textContent = "The 809 White Tee";
      const meta = document.createElement("p");
      meta.textContent = `Color: White · Size: ${size}`;
      const controls = document.createElement("div");
      controls.className = "bag-quantity";
      const minus = document.createElement("button");
      minus.type = "button";
      minus.dataset.action = "decrease";
      minus.dataset.size = size;
      minus.setAttribute("aria-label", `Decrease size ${size} quantity`);
      minus.textContent = "−";
      const amount = document.createElement("span");
      amount.textContent = String(quantity);
      const plus = document.createElement("button");
      plus.type = "button";
      plus.dataset.action = "increase";
      plus.dataset.size = size;
      plus.setAttribute("aria-label", `Increase size ${size} quantity`);
      plus.textContent = "+";
      controls.append(minus, amount, plus);
      details.append(title, meta, controls);
      const price = document.createElement("p");
      price.className = "bag-line-price";
      price.textContent = money(PRICE * quantity);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "bag-remove";
      remove.dataset.action = "remove";
      remove.dataset.size = size;
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", `Remove size ${size} from bag`);
      const right = document.createElement("div");
      right.className = "bag-product-right";
      right.append(price, remove);
      row.append(image, details, right);
      items.append(row);
    });
    if (subtotal) subtotal.textContent = money(count() * PRICE);
    const totalNote = document.querySelector("#bag-total-note");
    if (totalNote) totalNote.textContent = money(count() * PRICE);
  };

  const form = document.querySelector("#product-form");
  if (form) {
    const sizeError = document.querySelector("#size-error");
    const requestedSize = new URLSearchParams(window.location.search).get(
      "size",
    );
    if (sizes.includes(requestedSize))
      form.querySelector(
        `input[name="size"][value="${requestedSize}"]`,
      ).checked = true;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const selected = form.querySelector('input[name="size"]:checked');
      if (!selected || !sizes.includes(selected.value)) {
        sizeError.hidden = false;
        form
          .querySelectorAll('input[name="size"]')
          .forEach((input) => input.setAttribute("aria-invalid", "true"));
        form.querySelector('input[name="size"]').focus();
        return;
      }
      sizeError.hidden = true;
      const existing = bag.find((item) => item.size === selected.value);
      if (existing) existing.quantity += 1;
      else bag.push({ size: selected.value, quantity: 1 });
      save();
      render();
      const word = count() === 1 ? "item" : "items";
      const message = `Added size ${selected.value} to your bag. You now have ${count()} ${word}.`;
      const feedback = document.querySelector("#bag-feedback");
      if (feedback) feedback.textContent = message;
      else if (status) status.textContent = message;
    });
    form.addEventListener("change", () => {
      sizeError.hidden = true;
      form
        .querySelectorAll('input[name="size"]')
        .forEach((input) => input.removeAttribute("aria-invalid"));
    });
  }

  if (items)
    items.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const item = bag.find((entry) => entry.size === button.dataset.size);
      if (!item) return;
      if (button.dataset.action === "increase") item.quantity += 1;
      if (button.dataset.action === "decrease") item.quantity -= 1;
      if (button.dataset.action === "remove" || item.quantity <= 0)
        bag = bag.filter((entry) => entry !== item);
      save();
      render();
    });
  if (clear)
    clear.addEventListener("click", () => {
      bag = [];
      save();
      render();
    });
  if (checkout)
    checkout.addEventListener("click", () => {
      const notice = document.querySelector("#checkout-notice");
      if (notice)
        notice.textContent =
          "Checkout is not available in this classroom prototype. No payment or order was created.";
    });
  render();
})();
