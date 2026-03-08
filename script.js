const countryInput = document.getElementById('countryInput');
const searchBtn = document.getElementById('searchBtn');

const message = document.getElementById('message');
const countryContainer = document.getElementById('countryContainer');
const countryImg = document.getElementById('countryFlag');
const countryName = document.getElementById('countryName');
const countryCapital = document.getElementById('countryCapital');
const population = document.getElementById('population');


const search = async () => {
    const query = countryInput.value.trim();
    if (!query) return;

    message.innerHTML = "Loading...";
    countryContainer.innerHTML = "";

    try {
        const res = await fetch(`https://restcountries.com/v3.1/name/${query}?fields=name,capital,population,flags`);
        const data = await res.json();

        const country = data[0]; // first match

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${country.flags.png}" alt="flag">
            <h2>${country.name.common}</h2>
            <p><b>Capital:</b> ${country.capital?.[0] || "N/A"}</p>
            <p><b>Population:</b> ${country.population.toLocaleString()}</p>
        `;

        countryContainer.appendChild(card);
        message.innerHTML = "";
        countryContainer.classList.remove("hidden");

    } catch (err) {
        message.innerHTML = "No results found.";
    }
};

searchBtn.addEventListener('click', search);

