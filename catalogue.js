
(function () {
  const products = window.ssMobilesProducts || [];
  const grid = document.getElementById("ss-product-grid");
  const search = document.getElementById("ss-product-search");
  const brand = document.getElementById("ss-brand-filter");
  const sort = document.getElementById("ss-price-sort");
  const count = document.getElementById("ss-product-count");

  if (!grid || !search || !brand || !sort || !count) return;

  const WHATSAPP_NUMBER = "91XXXXXXXXXX";

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));

  const rupees = value =>
    value == null
      ? "Contact for price"
      : "₹" + Number(value).toLocaleString("en-IN");

  // Use the saved product image first.
  // Otherwise generate a model-wise image search URL.
  function productImageURL(product) {
    if (product.image && String(product.image).trim()) {
      return String(product.image).trim();
    }

    const model = product.model || "mobile phone";
    const category = product.category || "smartphone";

    const query =
      `${model} ${category} official product photo front back`;

    return (
      "https://tse1.mm.bing.net/th?q=" +
      encodeURIComponent(query) +
      "&w=600&h=600&c=7&rs=1&p=0"
    );
  }

  // Populate category filter.
  [...new Set(products.map(p => p.category || "Other"))]
    .sort((a, b) => a.localeCompare(b))
    .forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      brand.appendChild(option);
    });

  function render() {
    const term = search.value.trim().toLowerCase();

    let shown = products.filter(p =>
      `${p.model} ${p.configuration} ${p.category || "Other"}`
        .toLowerCase()
        .includes(term) &&
      (!brand.value || (p.category || "Other") === brand.value)
    );

    if (sort.value === "low") {
      shown.sort((a, b) =>
        (a.price ?? Infinity) - (b.price ?? Infinity)
      );
    }

    if (sort.value === "high") {
      shown.sort((a, b) =>
        (b.price ?? -Infinity) - (a.price ?? -Infinity)
      );
    }

    if (sort.value === "az") {
      shown.sort((a, b) =>
        a.model.localeCompare(b.model)
      );
    }

    count.textContent =
      `Showing ${shown.length} of ${products.length} devices`;

    grid.innerHTML = shown.map(p => {
      const model = escapeHTML(p.model);
      const config = escapeHTML(
        p.configuration || "Configuration not listed"
      );
      const category = escapeHTML(p.category || "Other");

      const imageURL = escapeHTML(productImageURL(p));

      const image = `
        <img
          src="${imageURL}"
          alt="${model}"
          loading="lazy"
          onerror="this.hidden=true;this.nextElementSibling.hidden=false"
        >
        <small hidden>Image unavailable</small>
      `;

      const message = encodeURIComponent(
        `Hello SS Mobiles, I am interested in ${p.model} (${p.configuration || "configuration not listed"}). Listed price: ${rupees(p.price)}. Is it available?`
      );

      const wa = /^\d{10,15}$/.test(WHATSAPP_NUMBER)
        ? `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
        : `https://wa.me/?text=${message}`;

      return `
        <article class="ss-product-card">
          <div class="ss-product-image">${image}</div>

          <div class="ss-product-info">
            <span class="ss-product-brand">${category}</span>
            <h3>${model}</h3>
            <p>${config}</p>
            <strong>${rupees(p.price)}</strong>

            <a
              class="ss-enquire-btn"
              href="${wa}"
              target="_blank"
              rel="noopener"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </article>
      `;
    }).join("");

    if (!shown.length) {
      grid.innerHTML =
        `<p class="ss-no-results">No matching devices found. Try another search.</p>`;
    }
  }

  search.addEventListener("input", render);
  brand.addEventListener("change", render);
  sort.addEventListener("change", render);

  render();
})();
