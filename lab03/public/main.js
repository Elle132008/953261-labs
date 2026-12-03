
// 953261 Lab 3 — the page.
// This file runs in the BROWSER only.

import { getPageData, getWeather } from "/src/api.js";
import { menuList, filterMenu } from "/src/render.js";

// Find the elements once.
const shopName = document.querySelector("#shop-name");
const shopInfo = document.querySelector("#shop-info");
const status = document.querySelector("#status");
const list = document.querySelector("#menu");
const buttons = document.querySelectorAll(".filters button");
const weather = document.querySelector("#weather");

let menu = [];

// Draw the cards for one category.
function showMenu(category) {
  list.innerHTML = menuList(filterMenu(menu, category));
}

// Load the shop and menu.
async function start() {
  // TODO 1 — show loading message.
  status.textContent = "Loading menu…";

  try {
    // TODO 2 — get shop and menu data.
    const { shop, menu: menuItems } = await getPageData();

    shopName.textContent = shop.name;

    shopInfo.textContent =
      `Nimman, Chiang Mai · open 08:00–18:00 · ${shop.message}`;

    menu = menuItems;

    showMenu("all");

    status.textContent = "";

  } catch (err) {
    // TODO 3 — show error message.
    status.textContent =
      "Sorry, the menu could not be loaded (HTTP 500). Please try again later.";

    status.classList.add("error");
  }
}

// TODO 4 — category filter buttons.
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    showMenu(button.dataset.category);

    buttons.forEach((otherButton) => {
      otherButton.classList.toggle("active", otherButton === button);
    });
  });
});

// TODO 5 — load Chiang Mai weather separately.
async function loadWeather() {
  try {
    const { temperature, humidity, time } = await getWeather();

    const updatedTime = time.slice(11, 16);

    weather.textContent =
      `Chiang Mai now: ${temperature} °C · humidity ${humidity}% · updated ${updatedTime}`;

  } catch (err) {
    weather.textContent = "Weather is not available right now.";
  }
}

// Start the menu and weather independently.
start();
loadWeather();
