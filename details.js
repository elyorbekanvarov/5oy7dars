import countries from "./data.js";

let detailEl = document.querySelector(".detail-content");

let id = Number(new URLSearchParams(window.location.search).get("id"));

let country = countries.find((item) => item.id === id);

const safe = (val) => val || "No data";
const body = document.body;
const darkBtn = document.querySelector(".dark__mode");
const lightBtn = document.querySelector(".light__mode");
const listToString = (arr) => {
  if (!arr) return "No data";
  if (Array.isArray(arr)) return arr.join(", ");
  if (typeof arr === "object") return Object.values(arr).join(", ");
  return arr;
};

detailEl.innerHTML = `
  <div class="detail-wrapper">
    <img class="detail-flag" src="${country.flag}" alt="${country.name}">
    <div class="detail-info">
      <h2>${safe(country.name)}</h2>
      <div class="info-grid">
        <div>
          <p><strong>Native Name:</strong> ${safe(country.nativeName)}</p>
          <p><strong>Population:</strong> ${safe(country.population)}</p>
          <p><strong>Region:</strong> ${safe(country.region)}</p>
          <p><strong>Sub Region:</strong> ${safe(country.subregion)}</p>
          <p><strong>Capital:</strong> ${safe(country.capital)}</p>
        </div>
        <div>
          <p><strong>Top Level Domain:</strong> ${listToString(
            country.topLevelDomain
          )}</p>
          <p><strong>Currencies:</strong> ${listToString(
            country.currencies
          )}</p>
          <p><strong>Languages:</strong> ${listToString(country.languages)}</p>
        </div>
      </div>
      <div class="border-box">
        <strong>Border Countries:</strong>
        <div class="borders">
          ${(country.borders || [])
            .map((b) => `<span class="border-tag">${b}</span>`)
            .join("")}
        </div>
      </div>
    </div>
  </div>
`;

if (localStorage.getItem("mode") === "dark") {
  body.classList.add("dark-mode");
  darkBtn.classList.add("hidden");
  lightBtn.classList.remove("hidden");
} else {
  body.classList.remove("dark-mode");
  lightBtn.classList.add("hidden");
  darkBtn.classList.remove("hidden");
}

darkBtn.addEventListener("click", () => {
  body.classList.add("dark-mode");
  darkBtn.classList.add("hidden");
  lightBtn.classList.remove("hidden");
  localStorage.setItem("mode", "dark");
});

lightBtn.addEventListener("click", () => {
  body.classList.remove("dark-mode");
  lightBtn.classList.add("hidden");
  darkBtn.classList.remove("hidden");
  localStorage.setItem("mode", "light");
});
