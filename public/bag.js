"use strict";

(() => {
  const itemList = document.querySelector("#bag-items");
  if (!itemList) return;

  const emptyState = document.querySelector("#bag-empty");
  const filledState = document.querySelector("#bag-filled");
  const summary = document.querySelector("#bag-summary");
  const itemCount = document.querySelector("#bag-item-count");
  const subtotal = document.querySelector("#bag-subtotal");
  const total = document.querySelector("#bag-total");
  const status = document.querySelector("#bag-status");
  const unitPrice = 28;
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  const createElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const createBagItem = (entry) => {
    const item = createElement("li", "bag-item-row");
    item.dataset.bagSize = entry.size;

    const imageFrame = createElement("div", "bag-item-image");
    const image = createElement("img");
    image.src = "assets/white-shirt.svg";
    image.alt = "";
    image.width = 180;
    image.height = 198;
    imageFrame.append(image);

    const details = createElement("div", "bag-item-details");
    details.append(createElement("p", "retail-kicker", "809 / 001"));
    details.append(createElement("h2", "bag-item-title", "The White T-shirt"));
    details.append(createElement("p", "bag-item-size", "Color: White"));
    details.append(createElement("p", "bag-item-size", "Size: " + entry.size));
    details.append(createElement("p", "bag-item-price", money.format(unitPrice) + " USD"));

    const controls = createElement("div", "bag-item-controls");
    const quantityLabel = createElement("span", "bag-control-label", "Quantity");
    const quantityControl = createElement("div", "bag-quantity-control");
    quantityControl.setAttribute("aria-label", "Quantity for size " + entry.size);

    const decrease = createElement("button", "bag-quantity-button", "−");
    decrease.type = "button";
    decrease.dataset.action = "decrease";
    decrease.dataset.size = entry.size;
    decrease.setAttribute("aria-label", "Decrease quantity for size " + entry.size);
    decrease.disabled = entry.quantity <= 1;

    const quantity = createElement("output", "bag-quantity-value", String(entry.quantity));
    quantity.setAttribute("aria-label", "Quantity");

    const increase = createElement("button", "bag-quantity-button", "+");
    increase.type = "button";
    increase.dataset.action = "increase";
    increase.dataset.size = entry.size;
    increase.setAttribute("aria-label", "Increase quantity for size " + entry.size);
    increase.disabled = entry.quantity >= 99;

    quantityControl.append(decrease, quantity, increase);
    const remove = createElement("button", "bag-remove-button", "Remove");
    remove.type = "button";
    remove.dataset.action = "remove";
    remove.dataset.size = entry.size;
    remove.setAttribute("aria-label", "Remove white T-shirt, size " + entry.size);
    controls.append(quantityLabel, quantityControl, remove);

    const lineTotal = createElement(
      "p",
      "bag-item-line-total",
      money.format(unitPrice * entry.quantity),
    );

    item.append(imageFrame, details, controls, lineTotal);
    return item;
  };

  const render = () => {
    const items = window.BagStore.read();
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const amount = items.reduce(
      (sum, item) => sum + unitPrice * item.quantity,
      0,
    );

    itemCount.textContent = count + (count === 1 ? " item" : " items");
    emptyState.hidden = items.length !== 0;
    filledState.hidden = items.length === 0;
    summary.hidden = items.length === 0;
    itemList.replaceChildren(...items.map(createBagItem));
    subtotal.textContent = money.format(amount);
    total.textContent = money.format(amount);
    window.BagStore.updateIndicators();
  };

  itemList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const items = window.BagStore.read();
    const index = items.findIndex((item) => item.size === button.dataset.size);
    if (index < 0) return;

    const action = button.dataset.action;
    if (action === "increase") {
      items[index].quantity = Math.min(items[index].quantity + 1, 99);
      status.textContent = "Quantity updated.";
    } else if (action === "decrease" && items[index].quantity > 1) {
      items[index].quantity -= 1;
      status.textContent = "Quantity updated.";
    } else if (action === "remove") {
      const removedSize = items[index].size;
      items.splice(index, 1);
      status.textContent = "Removed the white T-shirt in size " + removedSize + ".";
    } else {
      return;
    }

    window.BagStore.write(items);
    render();
  });

  render();
})();
