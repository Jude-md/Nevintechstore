const PRODUCT_CATALOGS = [
  {
    path: "/iphone.html",
    category: "iPhone",
    keywords: "phone",
    products: [
      "iPhone X 64GB","iPhone XR 64GB","iPhone XS Max 64GB","iPhone 11 64GB",
      "iPhone 11 Pro Max 64GB","iPhone 12 128GB","iPhone 12 Pro 128GB",
      "iPhone 12 Pro Max 128GB","iPhone 13 128GB","iPhone 13 Pro 128GB",
      "iPhone 13 Pro Max 128GB","iPhone 14 128GB","iPhone 14 Plus 128GB",
      "iPhone 14 Pro 128GB","iPhone 14 Pro Max 128GB","iPhone 15 128GB",
      "iPhone 15 Pro 128GB","iPhone 15 Pro Max 256GB","iPhone 16 128GB",
      "iPhone 16 Pro 128GB","iPhone 16 Pro Max 256GB","iPhone 17 Air 256GB",
      "iPhone 17 Pro 256GB","iPhone 17 Pro Max 256GB","iPhone 18 Pro 256GB"
    ]
  },
  {
    path: "/Android.html",
    category: "Android",
    keywords: "phone samsung galaxy google pixel",
    products: [
      "Samsung Galaxy S7 32GB","Samsung Galaxy S8 64GB","Samsung Galaxy S9 64GB",
      "Samsung Galaxy S9+ 64GB","Samsung Galaxy S10e 128GB","Samsung Galaxy S10 128GB",
      "Samsung Galaxy S20 128GB","Samsung Galaxy S20 Ultra 128GB","Samsung Galaxy S20 FE 128GB",
      "Samsung Galaxy S21+ 128GB","Samsung Galaxy S21 Ultra 256GB","Samsung Galaxy S22 256GB",
      "Samsung Galaxy S22 Ultra 256GB","Samsung Galaxy S23 256GB","Samsung Galaxy S23 Ultra 256GB",
      "Samsung Galaxy S24 Ultra 256GB","Samsung Galaxy S25 Ultra 256GB","Samsung Galaxy S26 Ultra 256GB",
      "Google Pixel 7 Pro 128GB","Google Pixel 8 128GB","Google Pixel 9 Pro 128GB",
      "Google Pixel 9a 128GB","Google Pixel 10 Pro 128GB","Google Pixel 11 Pro XL 256GB"
    ]
  },
  {
    path: "/laptops.html",
    category: "Laptop",
    keywords: "laptops computer",
    products: [
      "HP EliteBook 840 G8","HP ProBook 450 G9","HP Pavilion 15","HP Spectre x360 14",
      "Dell Latitude 7420","Dell Latitude 5420","Dell XPS 13 9310","Dell Inspiron 15 3520",
      "Lenovo ThinkPad T14 Gen 3","Lenovo ThinkPad X1 Carbon Gen 9","Lenovo ThinkPad L14 Gen 3",
      "Lenovo ThinkPad E14 Gen 4","Laptop Lenovo ThinkPad T480 8GB",
      "Apple MacBook Air 13-inch (M1)","Apple MacBook Air 13-inch (M2)",
      "Apple MacBook Air 13-inch (M5)","Apple MacBook Pro 14-inch (M5)"
    ]
  }
];

const searchForm = document.getElementById("product-search");
const searchInput = document.getElementById("product-search-input");
const searchResults = document.getElementById("search-results");
if (searchForm && searchInput && searchResults) {
  const searchClear = document.createElement("button");
  searchClear.type = "button";
  searchClear.className = "search-clear";
  searchClear.setAttribute("aria-label", "Clear search");
  searchClear.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  searchInput.insertAdjacentElement("afterend", searchClear);
  searchClear.hidden = true;
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    searchClear.hidden = true;
    renderProductSearch();
    searchInput.focus();
  });
  searchInput.addEventListener("input", () => {
    searchClear.hidden = !searchInput.value;
  });
  const searchProducts = PRODUCT_CATALOGS.flatMap((catalog) =>
    catalog.products.map((name) => ({
      name,
      category: catalog.category,
      keywords: catalog.keywords,
      href: `${catalog.path}?product=${encodeURIComponent(name.trim())}`
    }))
  ).filter((product, index, products) =>
    products.findIndex((candidate) => candidate.href.toLowerCase() === product.href.toLowerCase()) === index
  );
  const normalizeSearch = (value) =>
    value.toLowerCase().replace(/\+/g, " plus ").replace(/[^a-z0-9]/g, "");
  const escapeSearchHtml = (value) =>
    value.replace(/[&<>"]/g, (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character]);
  let activeSearchResult = -1;
  let visibleSearchProducts = [];

  function renderProductSearch() {
    const queryWords = searchInput.value.trim().split(/\s+/).map(normalizeSearch).filter(Boolean);
    activeSearchResult = -1;
    if (!queryWords.length) {
      visibleSearchProducts = [];
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      searchInput.setAttribute("aria-expanded", "false");
      searchInput.removeAttribute("aria-activedescendant");
      return;
    }
    visibleSearchProducts = searchProducts.filter((product) => {
      const fields = [
        normalizeSearch(product.name),
        normalizeSearch(product.category),
        ...product.keywords.split(/\s+/).map(normalizeSearch)
      ];
      return queryWords.every((word) => fields.some((field) => field.includes(word)));
    }).slice(0, 10);
    searchResults.innerHTML = visibleSearchProducts.length
      ? visibleSearchProducts.map((product, index) => `
          <button type="button" class="search-result" role="option"
            id="search-option-${index}" aria-selected="false"
            data-href="${escapeSearchHtml(product.href)}">
            <span class="search-result-thumb" aria-hidden="true">${escapeSearchHtml(product.category.slice(0, 2).toUpperCase())}</span>
            <span class="search-result-text">
              <span class="search-result-name">${escapeSearchHtml(product.name)}</span>
              <span class="search-result-category">${escapeSearchHtml(product.category)}</span>
            </span>
          </button>`).join("")
      : '<div class="search-empty" role="option" aria-selected="false">No products found</div>';
    searchResults.hidden = false;
    searchInput.setAttribute("aria-expanded", "true");
    searchInput.removeAttribute("aria-activedescendant");
  }
  function setActiveSearchResult(index) {
    const options = searchResults.querySelectorAll(".search-result");
    if (!options.length) return;
    activeSearchResult = (index + options.length) % options.length;
    options.forEach((option, optionIndex) => {
      const active = optionIndex === activeSearchResult;
      option.setAttribute("aria-selected", String(active));
      if (active) {
        searchInput.setAttribute("aria-activedescendant", option.id);
        option.scrollIntoView({ block: "nearest" });
      }
    });
  }
  searchInput.addEventListener("focus", renderProductSearch);
  searchInput.addEventListener("input", renderProductSearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" && !searchResults.hidden) {
      event.preventDefault();
      setActiveSearchResult(activeSearchResult + 1);
    } else if (event.key === "ArrowUp" && !searchResults.hidden) {
      event.preventDefault();
      setActiveSearchResult(activeSearchResult < 0
        ? searchResults.querySelectorAll(".search-result").length - 1
        : activeSearchResult - 1);
    } else if (event.key === "Escape") {
      searchResults.hidden = true;
      searchInput.setAttribute("aria-expanded", "false");
      searchInput.removeAttribute("aria-activedescendant");
    }
  });
  searchResults.addEventListener("click", (event) => {
    const option = event.target.closest("[data-href]");
    if (option) window.location.href = option.dataset.href;
  });
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const product = visibleSearchProducts[activeSearchResult] || visibleSearchProducts[0];
    if (product) window.location.href = product.href;
  });
  document.addEventListener("click", (event) => {
    if (!searchForm.contains(event.target)) {
      searchResults.hidden = true;
      searchInput.setAttribute("aria-expanded", "false");
      searchInput.removeAttribute("aria-activedescendant");
    }
  });
}
