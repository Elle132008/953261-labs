
// 953261 Lab 3 — talking to the API with fetch, async and await.
// These functions run in the browser and in Node.
// Rule: use await, not .then().

// Task 1 — fetch a URL and return the parsed JSON.
export async function getJSON(url) {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const data = await res.json();
  return data;
}

// Task 2 — get all menu items.
export async function getMenu(base = "") {
  return await getJSON(`${base}/api/menu`);
}

// Task 3 — get one menu item using its ID.
export async function getItem(id, base = "") {
  return await getJSON(`${base}/api/menu/${id}`);
}

// Task 4 — get shop information and menu at the same time.
export async function getPageData(base = "") {
  const [shop, menu] = await Promise.all([
    getJSON(`${base}/api/shop`),
    getJSON(`${base}/api/menu`)
  ]);

  return { shop, menu };
}

// Task 8 — current weather in Chiang Mai.
export const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=18.79&longitude=98.98" +
  "&current=temperature_2m,relative_humidity_2m&timezone=Asia%2FBangkok";

export async function getWeather() {
  const data = await getJSON(WEATHER_URL);

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    time: data.current.time
  };
}
