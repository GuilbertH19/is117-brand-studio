"use strict";

(() => {
  const form = document.querySelector("#size-finder-form");
  if (!form) return;

  const usualSize = document.querySelector("#usual-size");
  const fitPreference = document.querySelector("#fit-preference");
  const error = document.querySelector("#size-finder-error");
  const result = document.querySelector("#size-finder-result");
  const recommendationSize = document.querySelector("#recommendation-size");
  const recommendationNote = document.querySelector("#recommendation-note");
  const productLink = document.querySelector("#suggested-product-link");
  const availableSizes = ["S", "M", "L", "XL"];

  const getSuggestion = (size, fit) => {
    const currentIndex = availableSizes.indexOf(size);
    if (currentIndex < 0) return null;

    const adjustment = fit === "closer" ? -1 : fit === "relaxed" ? 1 : 0;
    const suggestedIndex = Math.max(
      0,
      Math.min(availableSizes.length - 1, currentIndex + adjustment),
    );
    const suggestedSize = availableSizes[suggestedIndex];

    let note =
      "This is a general starting point based on your usual size and fit preference. It is not verified against 809 garment measurements.";
    if (adjustment !== 0 && suggestedIndex === currentIndex) {
      note +=
        fit === "closer"
          ? " The suggested adjustment is outside the sizes currently offered, so the helper keeps your usual size."
          : " The suggested adjustment is outside the sizes currently offered, so the helper keeps your usual size.";
    } else if (adjustment > 0) {
      note =
        "For a more relaxed feel, this helper moves one step up from your usual size. This is a general starting point, not an official 809 fit guarantee.";
    } else if (adjustment < 0) {
      note =
        "For a closer feel, this helper moves one step down from your usual size. This is a general starting point, not an official 809 fit guarantee.";
    }

    return { size: suggestedSize, note };
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedSize = usualSize.value;
    const selectedFit = fitPreference.value;
    const suggestion = getSuggestion(selectedSize, selectedFit);

    if (!suggestion) {
      error.hidden = false;
      result.hidden = true;
      if (!availableSizes.includes(selectedSize)) {
        usualSize.focus();
      } else {
        fitPreference.focus();
      }
      return;
    }

    error.hidden = true;
    recommendationSize.textContent = suggestion.size;
    recommendationNote.textContent = suggestion.note;
    productLink.href = `index.html?size=${encodeURIComponent(suggestion.size)}#product-form`;
    result.hidden = false;
  });

  form.addEventListener("change", () => {
    error.hidden = true;
    result.hidden = true;
  });
})();
