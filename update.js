import countriesData from "./data.js";
const countriesList = document.querySelector(".countries");
export function updateUI(arr) {
  countriesList.innerHTML = "";
  arr.forEach((item) => {
    countriesList.innerHTML += `
      <li class="country" data-id="${item.id}">
        <img src="${item.flag}" alt="${item.name}">
        <div class="country__intro">
          <h4 class="name">${item.name}</h4>
          <p>Population: <span>${item.population}</span></p>
          <p>Region: <span class="region">${item.region}</span></p>
          <p>Capital: <span>${item.capital}</span></p>
        </div>
      </li>
    `;
  });
}
updateUI(countriesData);

countriesList.addEventListener("click", (e) => {
  let li = e.target.closest(".country");
  let id = li.dataset.id;
  window.location.href = `details.html?id=${id}`;
});
