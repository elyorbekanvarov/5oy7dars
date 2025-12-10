import countries from "./data.js";
import { updateUI } from "./update.js";
let searchInput = document.querySelector(".input");
let filterSelect = document.querySelector(".filter");
function test(query) {
  let davlat = query.trim().toLowerCase();
  return countries.filter(
    (item) =>
      item.name.toLowerCase().includes(davlat) ||
      item.region.toLowerCase().includes(davlat) ||
      item.capital.toLocaleLowerCase().includes(davlat) ||
      String(item.population).toLowerCase().includes(davlat)
  );
}
searchInput.addEventListener("input", (e) => {
  let searchCountries = e.target.value;
  let res = test(searchCountries);
  updateUI(res);
});
filterSelect.addEventListener("change", (e) => {
  let selectValue = e.target.value;
  let result = test(selectValue);
  updateUI(result);
});
