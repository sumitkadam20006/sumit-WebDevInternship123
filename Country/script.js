const API_KEY = "rc_live_d35a11f9e6b84148957924af1439837a";

async function getCountry() {

    const country = document.getElementById("country").value.trim();

    if (!country) {
        alert("Please enter a country name.");
        return;
    }

    const result = document.getElementById("result");
    result.innerHTML = "<p>Loading...</p>";

    try {

        const response = await fetch(
            `https://api.restcountries.com/v3.1/name/${encodeURIComponent(country)}`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${API_KEY}`,
                    "Accept": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("Country not found.");
        }

        const data = await response.json();
        const countryData = data[0];

        result.innerHTML = `
            <h2>${countryData.name.common}</h2>

            <img src="${countryData.flags.png}" alt="Flag" width="180">

            <p><strong>Capital:</strong> ${countryData.capital ? countryData.capital[0] : "N/A"}</p>

            <p><strong>Region:</strong> ${countryData.region}</p>

            <p><strong>Population:</strong> ${countryData.population.toLocaleString()}</p>

            <p><strong>Currency:</strong>
                ${
                    countryData.currencies
                    ? Object.values(countryData.currencies)[0].name
                    : "N/A"
                }
            </p>

            <p><strong>Languages:</strong>
                ${
                    countryData.languages
                    ? Object.values(countryData.languages).join(", ")
                    : "N/A"
                }
            </p>
        `;

    } catch (error) {
        result.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
}