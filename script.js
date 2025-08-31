const apiKey = "448700a1016a4ea5a5b94548253008";
let city = "Baku";

const elements = {
    main: document.querySelector("main"),
    cityName: document.querySelector("h2"),
    temperature: document.querySelector("h3"),
    windSpeed: document.querySelector("main section>div:last-child>div:first-child p span"),
    humidity: document.querySelector("main section>div:last-child>div:nth-child(2) p span"),
    temperature2: document.querySelector("main section>div:last-child>div:last-child p span"),
    searchInput: document.querySelector(".search input"),
    searchButton: document.querySelector(".search button")
};

const weatherBackgrounds = {
    sunny: "url('img/sunny_background.jpg')",
    rain: "url('img/rainy_background.jpg')",
    clear: "url('img/clear_background.jpg')",
    overcast: "url('img/cloudy_background2.jpg')",
    cloudy: "url('img/cloudy_background2.jpg')",
    default: "url('img/default.png')"
};

function getBackgroundForCondition(condition) {
    const lowerCondition = condition.toLowerCase();

    for (const [key, background] of Object.entries(weatherBackgrounds)) {
        if (key !== 'default' && lowerCondition.includes(key)) {
            return background;
        }
    }

    return weatherBackgrounds.default;
}

function updateWeatherDisplay(data) {
    const { location, current } = data;

    elements.main.style.backgroundImage = getBackgroundForCondition(current.condition.text);

    elements.cityName.textContent = location.name;
    elements.temperature.textContent = current.temp_c;
    elements.windSpeed.textContent = current.wind_kph;
    elements.humidity.textContent = current.humidity;
    elements.temperature2.textContent = current.temp_c;

    console.log(current.condition.text);
}

async function getData() {
    try {
        const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        updateWeatherDisplay(data);

    } catch (error) {
        console.error('Xəta baş verdi:', error);
        alert('Hava durumu məlumatları alınarkən xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.');
    }
}

function handleSearch() {
    const inputValue = elements.searchInput.value.trim();

    if (inputValue) {
        city = inputValue;
        getData();
        elements.searchInput.value = '';
    } else {
        alert("Zəhmət olmasa şəhər adı daxil edin");
    }
}

elements.searchButton.addEventListener("click", handleSearch);

elements.searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        handleSearch();
    }
});

getData();