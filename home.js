const nav = document.getElementById("nav");
const burger = document.getElementById("burger");
const dropdowns = document.querySelectorAll(".has-sub");

burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});

dropdowns.forEach((item) => {
  const btn = item.querySelector("button");
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = !item.classList.contains("open");
    dropdowns.forEach((d) => {
      d.classList.remove("open");
      d.querySelector("button").setAttribute("aria-expanded", false);
    });
    item.classList.toggle("open", willOpen);
    btn.setAttribute("aria-expanded", willOpen);
  });
});

document.addEventListener("click", () =>
  dropdowns.forEach((d) => d.classList.remove("open")),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") dropdowns.forEach((d) => d.classList.remove("open"));
});

// WhatsApp number: country code + number, digits only (no + or spaces).
const WHATSAPP_NUMBER = "2347049392495";

// Message sent to WhatsApp. {name} and {price} are filled in automatically.
const MESSAGE =
  "Good day, I need you to give information about the {name} ({price}).";

// Currency symbol shown before every price.
const CURRENCY = "₦";

// One object per phone. To add a phone, copy a line and change it.
//   name     - shown on the card and sent in the WhatsApp message
//   price    - number only, no commas (200000 shows as ₦200,000)
//   image    - path to the photo (put photos in the images/ folder)
//   fit      - "contain" = show the whole photo (use for product shots on white)
//              "cover"   = fill the box and crop (use for lifestyle photos)
//   position - which part of the photo to keep when fit is "cover" (optional)
const PHONES = [
  {
    name: "iPhone 11 64GB (UK used)",
    price: 255000,
    image: "Images/Iphones 11.jpg",
    fit: "contain",
  },
  {
    name: "iPhone 13 128GB (UK used)",
    price: 400000,
    image: "Images/iphone 13.jpg",
    fit: "contain",
  },
  {
    name: "iPhone 14 Pro 128GB (UK used, physical + eSIM)",
    price: 700000,
    image: "Images/iphone 14pro.jpg",
    fit: "cover",
    position: "50% 62%",
  },
  {
    name: "Samsung Galaxy S23 128GB",
    price: 480000,
    image: "Images/Samsung S23 Ultra.jpg",
    fit: "cover",
    position: "50% 45%",
  },
  {
    name: "Samsung Galaxy A54 128GB",
    price: 260000,
    image: "Images/Samsung A54.jpg",
    fit: "cover",
    position: "50% 40%",
  },
  {
    name: "Google Pixel 10 Pro 256GB eSIM",
    price: 865000,
    image: "Images/Google Pixel 10 pro.jpg",
    fit: "cover",
    position: "50% 40%",
  },
];

const PRODUCT_CATALOGS = [
  {
    path: "iphone.html",
    category: "iPhone",
    keywords: "phone",
    products: [
      "iPhone SE 2 64GB (2020, UK used)",
      "iPhone SE 2 128GB (2020, UK used)",
      "iPhone SE 3 64GB (2022, UK used)",
      "iPhone XR 64GB (UK used)",
      "iPhone XR 128GB (UK used)",
      "iPhone XR 256GB (UK used)",
      "iPhone 11 64GB (UK used)",
      "iPhone 11 128GB (UK used)",
      "iPhone 12 64GB (UK used)",
      "iPhone 12 128GB (UK used)",
      "iPhone 12 Pro 128GB (UK used)",
      "iPhone 12 Pro 256GB (UK used)",
      "iPhone 13 128GB (UK used)",
      "iPhone 13 256GB (UK used)",
      "iPhone 14 128GB (UK used, physical + eSIM)",
      "iPhone 14 Pro 128GB (UK used, physical + eSIM)",
      "iPhone 14 Pro 256GB (UK used, physical + eSIM)",
      "iPhone 14 Pro Max 256GB (UK used, physical + eSIM)",
      "iPhone 15 128GB (UK used, physical + eSIM)",
      "iPhone 15 256GB (UK used, physical + eSIM)",
      "iPhone 15 Plus 128GB (UK used, physical + eSIM)",
      "iPhone 15 Pro 128GB (UK used, physical + eSIM)",
      "iPhone 15 Pro 256GB (UK used, physical + eSIM)",
      "iPhone 15 Pro Max 256GB (UK used, physical + eSIM)",
      "iPhone 15 Pro Max 512GB (UK used, physical + eSIM)",
      "iPhone 16 128GB Black (UK used, physical + eSIM)",
      "iPhone 16 128GB Other Colors (UK used, physical + eSIM)",
      "iPhone 16 256GB (UK used, physical + eSIM)",
      "iPhone 16 Plus 128GB (UK used, physical + eSIM)",
      "iPhone 16 Plus 256GB (UK used, physical + eSIM)",
      "iPhone 16 Pro 128GB (UK used, physical + eSIM)",
      "iPhone 16 Pro 256GB (UK used, physical + eSIM)",
      "iPhone 16 Pro Max 256GB (UK used, physical + eSIM)",
      "iPhone 16 Pro Max 512GB (UK used, physical + eSIM)",
      "iPhone 17 Pro 256GB Blue/Orange (UK used, physical + eSIM)",
      "iPhone 17 Pro 512GB (UK used, physical + eSIM)",
      "iPhone 14 Pro 128GB (eSIM unlocked)",
      "iPhone 14 Pro 256GB (eSIM unlocked)",
      "iPhone 15 Pro 128GB (eSIM unlocked)",
      "iPhone 15 Pro 256GB (eSIM unlocked)",
      "iPhone 15 Pro Max 256GB (eSIM unlocked)",
      "iPhone 16 128GB Black (eSIM unlocked)",
      "iPhone 16 128GB Other Colors (eSIM unlocked)",
      "iPhone 16 Plus 128GB (eSIM unlocked)",
      "iPhone 16 Pro Max 256GB (eSIM unlocked)",
      "iPhone Air 256GB Black (eSIM unlocked)",
      "iPhone Air 256GB Other Colors (eSIM unlocked)",
      "iPhone 17 Pro 256GB Blue/Orange (eSIM unlocked)",
      "iPhone 17 Pro 256GB Silver (eSIM unlocked)",
      "iPhone 17 Pro Max 256GB Orange/Blue (eSIM unlocked)",
      "iPhone 17 Pro Max 256GB Silver (eSIM unlocked)",
      "iPhone 17 Pro Max 512GB (eSIM unlocked)",
      "iPhone 18 Pro 256GB Glacier (brand new, non-active, eSIM unlocked)",
      "iPhone 18 Pro Max 256GB Glacier (brand new, non-active, eSIM unlocked)",
      "iPhone 18 Pro Max 512GB Glacier (brand new, non-active, eSIM unlocked)",
      "iPhone 17 Pro 256GB Orange (brand new, non-active, eSIM unlocked)",
      "iPhone 17 Pro Max 512GB Silver (brand new, non-active, eSIM unlocked)",
      "iPhone 17 Pro Max 512GB Orange (brand new, non-active, eSIM unlocked)",
    ],
  },
  {
    path: "Android.html",
    category: "Android",
    keywords: "phone samsung galaxy google pixel",
    products: [
      "Samsung Galaxy S7 32GB",
      "Samsung Galaxy S8 64GB",
      "Samsung Galaxy S9 64GB",
      "Samsung Galaxy S9+ 64GB",
      "Samsung Galaxy S10e 128GB",
      "Samsung Galaxy S10 128GB",
      "Samsung Galaxy S20 128GB",
      "Samsung Galaxy S20 Ultra 128GB",
      "Samsung Galaxy S20 FE 128GB",
      "Samsung Galaxy S21+ 128GB",
      "Samsung Galaxy S21 Ultra 256GB",
      "Samsung Galaxy S22 256GB",
      "Samsung Galaxy S22 Ultra 256GB",
      "Samsung Galaxy S23 256GB",
      "Samsung Galaxy S23 Ultra 256GB",
      "Samsung Galaxy S24 Ultra 256GB",
      "Samsung Galaxy S25 Ultra 256GB",
      "Samsung Galaxy S26 Ultra 256GB",
      "Google Pixel 7 128GB",
      "Google Pixel 7 256GB",
      "Google Pixel 7 Pro 128GB",
      "Google Pixel 8 128GB",
      "Google Pixel 8 Pro 128GB",
      "Google Pixel 9 128GB",
      "Google Pixel 9 Pro 128GB",
      "Google Pixel 9 Pro 256GB",
      "Google Pixel 9 Pro XL 128GB",
      "Google Pixel 9 Pro XL 256GB",
      "Google Pixel 10 128GB eSIM",
      "Google Pixel 10 Pro 256GB eSIM",
      "Google Pixel 10 Pro XL 256GB eSIM",
    ],
  },
  {
    path: "laptops.html",
    category: "Laptop",
    keywords: "laptops computer",
    products: [
      "HP EliteBook 840 G8",
      "HP ProBook 450 G9",
      "HP Pavilion 15",
      "HP Spectre x360 14",
      "Dell Latitude 7420",
      "Dell Latitude 5420",
      "Dell XPS 13 9310",
      "Dell Inspiron 15 3520",
      "Lenovo ThinkPad T14 Gen 3",
      "Lenovo ThinkPad X1 Carbon Gen 9",
      "Lenovo ThinkPad L14 Gen 3",
      "Lenovo ThinkPad E14 Gen 4",
      "Laptop Lenovo ThinkPad T480 8GB",
      "Apple MacBook Air 13-inch (M1)",
      "Apple MacBook Air 13-inch (M2)",
      "Apple MacBook Air 13-inch (M5)",
      "Apple MacBook Pro 14-inch (M5)",
    ],
  },
];

/* ===================== end of editable block ===================== */

const WA_ICON =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.9-.4-4.1-1.1l-.3-.18-3.1.82.83-3.03-.2-.31a8.1 8.1 0 1 1 6.87 3.8Zm4.45-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/></svg>';

const formatPrice = (n) => CURRENCY + n.toLocaleString("en-NG");

function whatsappLink(p) {
  const text = MESSAGE.replace("{name}", p.name).replace(
    "{price}",
    formatPrice(p.price),
  );
  return (
    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text)
  );
}

document.getElementById("grid").innerHTML = PHONES.map(
  (p) => `
    <li class="card">
      <div class="photo">
        <img src="${p.image}" alt="${p.name}" loading="lazy"
             style="object-fit:${p.fit || "cover"};object-position:${p.position || "50% 50%"}">
      </div>
      <h3 class="name">${p.name}</h3>
      <p class="price">${formatPrice(p.price)}</p>
      <a class="get" href="${whatsappLink(p)}" target="_blank" rel="noopener noreferrer" aria-label="Get ${p.name} on WhatsApp">
        ${WA_ICON} Get Now
      </a>
    </li>`,
).join("");

const searchForm = document.getElementById("product-search");
const searchInput = document.getElementById("product-search-input");
const searchResults = document.getElementById("search-results");
const searchClear = document.createElement("button");
searchClear.type = "button";
searchClear.className = "search-clear";
searchClear.setAttribute("aria-label", "Clear search");
searchClear.innerHTML =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
searchInput.insertAdjacentElement("afterend", searchClear);
searchClear.hidden = true;
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchClear.hidden = true;
  renderProductSearch();
  searchInput.focus();
});
const searchProducts = PRODUCT_CATALOGS.flatMap((catalog) =>
  catalog.products.map((name) => ({
    name,
    category: catalog.category,
    keywords: catalog.keywords,
    href: `${catalog.path}?product=${encodeURIComponent(name.trim())}`,
  })),
).filter(
  (product, index, products) =>
    products.findIndex(
      (candidate) =>
        candidate.href.toLowerCase() === product.href.toLowerCase(),
    ) === index,
);
const normalizeSearch = (value) =>
  value
    .toLowerCase()
    .replace(/\+/g, " plus ")
    .replace(/[^a-z0-9]/g, "");
const escapeSearchHtml = (value) =>
  value.replace(
    /[&<>"]/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[character],
  );
let activeSearchResult = -1;
let visibleSearchProducts = [];

function renderProductSearch() {
  const query = searchInput.value.trim();
  const queryWords = query.split(/\s+/).map(normalizeSearch).filter(Boolean);
  activeSearchResult = -1;

  if (!queryWords.length) {
    visibleSearchProducts = [];
    searchResults.hidden = true;
    searchResults.innerHTML = "";
    searchInput.setAttribute("aria-expanded", "false");
    searchInput.removeAttribute("aria-activedescendant");
    return;
  }

  visibleSearchProducts = searchProducts
    .filter((product) => {
      const searchableFields = [
        normalizeSearch(product.name),
        normalizeSearch(product.category),
        ...product.keywords.split(/\s+/).map(normalizeSearch),
      ];
      return queryWords.every((word) =>
        searchableFields.some((field) => field.includes(word)),
      );
    })
    .slice(0, 10);

  searchResults.innerHTML = visibleSearchProducts.length
    ? visibleSearchProducts
        .map(
          (product, index) => `
            <button type="button" class="search-result" role="option"
              id="search-option-${index}" aria-selected="false"
              data-href="${escapeSearchHtml(product.href)}">
              <span class="search-result-thumb" aria-hidden="true">${escapeSearchHtml(product.category.slice(0, 2).toUpperCase())}</span>
              <span class="search-result-text">
                <span class="search-result-name">${escapeSearchHtml(product.name)}</span>
                <span class="search-result-category">${escapeSearchHtml(product.category)}</span>
              </span>
            </button>`,
        )
        .join("")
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
searchInput.addEventListener("input", () => {
  searchClear.hidden = !searchInput.value;
  renderProductSearch();
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" && !searchResults.hidden) {
    event.preventDefault();
    setActiveSearchResult(activeSearchResult + 1);
  } else if (event.key === "ArrowUp" && !searchResults.hidden) {
    event.preventDefault();
    setActiveSearchResult(
      activeSearchResult < 0
        ? searchResults.querySelectorAll(".search-result").length - 1
        : activeSearchResult - 1,
    );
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
  const product =
    visibleSearchProducts[activeSearchResult] || visibleSearchProducts[0];
  if (product) window.location.href = product.href;
});
document.addEventListener("click", (event) => {
  if (!searchForm.contains(event.target)) {
    searchResults.hidden = true;
    searchInput.setAttribute("aria-expanded", "false");
    searchInput.removeAttribute("aria-activedescendant");
  }
});

const STORE_NAME = "Nevin";

// Left column
const WHY_TITLE = "Why Make Us Your Gadget Plug Today?";
const WHY_TEXT =
  "At Nevin Tech Store you get original iPhones and Samsung phones at fair prices. " +
  "Message us on WhatsApp, tell us what you need, and we will guide you to the right phone " +
  "and stay available to help after you buy.";

// Middle column
const CTA_SUB = "Your trusted mobile store.";
const CTA_BUTTON = "Start Shopping Now";
const CTA_LINK = "#all-phones"; // where the button goes

// Right column
const PHONE_DISPLAY = "+234 704 939 2495"; // what visitors see
const PHONE_DIGITS = "2347049392495"; // country code + number, digits only
const ADDRESS = ""; // type your shop address here; leave "" to hide it
const INSTAGRAM_HANDLE = "nevintechstore"; // no @
const TIKTOK_HANDLE = "nevintechstore"; // no @
const TIKTOK_URL =
  "https://www.tiktok.com/@nevintechstore?_r=1&_t=ZS-9C3Wc6VbhBs";

/* ===================== end of editable block ===================== */

const FOOTER_ICONS = {
  phone:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
  tiktok:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z"/></svg>',
  snapchat:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8c-3.4 0-5.6 2.4-5.6 5.8v2.2c0 .9-.6 1.6-1.6 2.1-.6.3-.5.9.1 1.1.8.3 1.6.4 2 .6.5.4.6 1.5 1.3 2.1.6.5 1.2.1 1.9.1.6 0 1.3.6 1.9 1.4.5.7 1.4.7 1.9 0 .6-.8 1.3-1.4 1.9-1.4.7 0 1.3.4 1.9-.1.7-.6.8-1.7 1.3-2.1.4-.2 1.2-.3 2-.6.6-.2.7-.8.1-1.1-1-.5-1.6-1.2-1.6-2.1V8.6c0-3.4-2.2-5.8-5.6-5.8Z" transform="translate(-.2 .4) scale(.98)"/></svg>',
};

// Fill the text
document.getElementById("why-title").textContent = WHY_TITLE;
document.getElementById("why-text").textContent = WHY_TEXT;
document.getElementById("cta-title").textContent =
  "Shop Smart. Shop " + STORE_NAME + ".";
document.getElementById("cta-sub").textContent = CTA_SUB;
document.getElementById("cta-btn-text").textContent = CTA_BUTTON;
document.getElementById("cta-btn").href = CTA_LINK;

// Build the contact list
const external = 'target="_blank" rel="noopener noreferrer"';
const rows = [
  `<a href="https://wa.me/${PHONE_DIGITS}" ${external}>${FOOTER_ICONS.phone}<span>${PHONE_DISPLAY}</span></a>`,
  ADDRESS ? `<div>${FOOTER_ICONS.pin}<span>${ADDRESS}</span></div>` : "",
  `<a href="https://www.instagram.com/${INSTAGRAM_HANDLE}" ${external}>${FOOTER_ICONS.instagram}<span>@${INSTAGRAM_HANDLE}</span></a>`,
  `<a href="${TIKTOK_URL}" ${external}>${FOOTER_ICONS.tiktok}<span>@${TIKTOK_HANDLE}</span></a>`,
  `<a href="https://snapchat.com/t/9VrySavf" ${external}>${FOOTER_ICONS.snapchat}<span>Nevin Tech Store</span></a>`,
];
document.getElementById("contact-list").innerHTML = rows
  .filter(Boolean)
  .map((r) => `<li>${r}</li>`)
  .join("");

      // The round buttons, top to bottom.
      //   label - text shown on hover
      //   icon  - one of: instagram, snapchat, tiktok, mail, message, phone, whatsapp
      //   href  - the link (use "message" as the icon to open the message form instead)
      const CONTACTS = [
        {
          label: "Instagram",
          icon: "instagram",
          href: "https://www.instagram.com/nevintechstore",
        },
        {
          label: "Snapchat",
          icon: "snapchat",
          href: "https://snapchat.com/t/9VrySavf",
        },
        {
          label: "TikTok",
          icon: "tiktok",
          href: "https://www.tiktok.com/@nevintechstore?_r=1&_t=ZS-9C3Wc6VbhBs",
        },
        { label: "Email", icon: "mail", href: "mailto:Nevintechstore@gmail.com" },
        { label: "Message us", icon: "message" }, // opens the message form
        { label: "Call us", icon: "phone", href: "tel:+2347049392495" },
        {
          label: "WhatsApp",
          icon: "whatsapp",
          href: "https://wa.me/2347049392495",
        },
      ];

      /* ===================== end of editable block ===================== */

      const ICONS = {
        instagram:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
        snapchat:
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8c-3.4 0-5.6 2.4-5.6 5.8v2.2c0 .9-.6 1.6-1.6 2.1-.6.3-.5.9.1 1.1.8.3 1.6.4 2 .6.5.4.6 1.5 1.3 2.1.6.5 1.2.1 1.9.1.6 0 1.3.6 1.9 1.4.5.7 1.4.7 1.9 0 .6-.8 1.3-1.4 1.9-1.4.7 0 1.3.4 1.9-.1.7-.6.8-1.7 1.3-2.1.4-.2 1.2-.3 2-.6.6-.2.7-.8.1-1.1-1-.5-1.6-1.2-1.6-2.1V8.6c0-3.4-2.2-5.8-5.6-5.8Z" transform="translate(-.2 .4) scale(.98)"/></svg>',
        tiktok:
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z"/></svg>',
        mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/></svg>',
        message:
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/></svg>',
        phone:
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z"/></svg>',
        whatsapp:
          '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.9-.4-4.1-1.1l-.3-.18-3.1.82.83-3.03-.2-.31a8.1 8.1 0 1 1 6.87 3.8Zm4.45-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.1.16 1.52.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/></svg>',
      };
      const X_ICON =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

      const fab = document.getElementById("fab");
      const openBtn = document.getElementById("open");
      const stack = document.getElementById("stack");
      const dlg = document.getElementById("msg");

      // ----- Build the round buttons -----
      stack.innerHTML =
        CONTACTS.map((c, i) => {
          const attrs = `class="item" style="--i:${i}" data-label="${c.label}" aria-label="${c.label}"`;
          return c.icon === "message"
            ? `<button type="button" ${attrs} data-action="message">${ICONS.message}</button>`
            : `<a ${attrs} href="${c.href}"${/^https?:/.test(c.href) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${ICONS[c.icon]}</a>`; // phone and email links open the phone/mail app directly, so no new tab
        }).join("") +
        `<button type="button" class="close" style="--i:${CONTACTS.length}" id="close" aria-label="Close contact menu">${X_ICON}</button>`;

      // ----- Open / close the menu -----
      function setOpen(open) {
        fab.classList.toggle("open", open);
        openBtn.setAttribute("aria-expanded", open);
        (open ? stack.querySelector(".item") : openBtn).focus();
      }
      openBtn.addEventListener("click", () => setOpen(true));
      document
        .getElementById("close")
        .addEventListener("click", () => setOpen(false));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && fab.classList.contains("open") && !dlg.open)
          setOpen(false);
      });

      // ----- Message dialog -----
      const form = document.getElementById("form");
      const statusEl = document.getElementById("status");
      const submitBtn = document.getElementById("submit");

      const panelForm = document.getElementById("panel-form");
      const panelWhatsapp = document.getElementById("panel-whatsapp");
      const whatsappSend = document.getElementById("whatsapp-send");

      function showPanel(panel) {
        panelForm.hidden = panel !== panelForm;
        panelWhatsapp.hidden = panel !== panelWhatsapp;
      }

      stack
        .querySelector('[data-action="message"]')
        .addEventListener("click", () => {
          statusEl.textContent = "";
          statusEl.className = "status";
          showPanel(panelForm);
          dlg.showModal();
          document.getElementById("f-message").focus();
        });
      document
        .getElementById("msg-close")
        .addEventListener("click", () => dlg.close());
      document
        .getElementById("whatsapp-done")
        .addEventListener("click", () => dlg.close());
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg) dlg.close();
      }); // click outside to close

      function setStatus(html, kind) {
        statusEl.innerHTML = html;
        statusEl.className = "status " + (kind || "");
      }

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form));
        if (!data.message.trim()) {
          setStatus("Please write your message first.", "err");
          return;
        }
        if (data.email && !form.elements.email.validity.valid) {
          setStatus("Please enter a valid email address.", "err");
          form.elements.email.focus();
          return;
        }
        if (data.hp_check) return;

        const plainText = [
          data.message.trim(),
          "",
          `Name: ${data.name.trim() || "Not provided"}`,
          `Email: ${data.email.trim() || "Not provided"}`,
          `Phone: ${data.phone.trim() || "Not provided"}`,
        ].join("\n");
        whatsappSend.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(plainText)}`;
        showPanel(panelWhatsapp);
        whatsappSend.focus();
      });

