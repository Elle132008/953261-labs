
// 953261 Lab 3 — turning data into HTML.
// Every function here takes data and RETURNS a string.
// No fetch, no document: that is main.js's job.

// Given: makes text safe to put inside HTML.
export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Task 5 — one menu item as a card.
export function menuCard(item) {
  const { id, name, price, available } = item;

  const cardClass = available ? "card" : "card sold-out";
  const soldOutText = available ? "" : " · sold out";

  return `<li class="${cardClass}" data-id="${escapeHtml(id)}">
  <h3>${escapeHtml(name)}</h3>
  <p>${escapeHtml(price)} THB${soldOutText}</p>
</li>`;
}

// Task 6 — all cards as ONE string.
export function menuList(items) {
  if (items.length === 0) {
    return '<li class="empty">No items found</li>';
  }

  return items.map((item) => menuCard(item)).join("");
}

// Task 7 — filter menu by category.
export function filterMenu(menu, category) {
  if (category === "all") {
    return menu;
  }

  return menu.filter((item) => item.category === category);
}
