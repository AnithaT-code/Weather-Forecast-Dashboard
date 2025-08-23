const city = document.getElementById("city");
const converter = document.getElementById("converter");
const cityname = document.querySelector(".cityname");
const icon = document.querySelector(".icon");
const temperature = document.querySelector(".temperature");
const feelslike = document.querySelector(".feelslike");
const description = document.querySelector(".description");
const date = document.querySelector(".date");
const cloudvalue = document.getElementById("cloudvalue");
const windvalue = document.getElementById("windvalue");
const sunrisevalue = document.getElementById("sunrisevalue");
const sunsetvalue = document.getElementById("sunsetvalue");
const humidityvalue = document.getElementById("humidityvalue");
const forecast = document.querySelector(".forecast");

const api = `http://api.openweathermap.org/data/2.5/weather?appid=${api_key}&units=metric&q=`;

//current weather
document.querySelector(".fa-search").addEventListener("click", function () {
  forecast.innerHTML = "";
  fetch(api + city.value)
    .then((res) => {
      if (!res.ok) {
        throw new Error("City not found ");
      }
      return res.json();
    })
    .then((data) => {
      console.log(data);
      cityname.innerHTML = data.name + ", " + data.sys.country;
      const iconCode = data.weather[0].icon;
      icon.style.background = `url(https://openweathermap.org/img/wn/${iconCode}@2x.png)`;

      currentTemp = data.main.temp;
      currentFeelsLike = data.main.feels_like;
      updateTemperatureDisplay();
      console.log(data.main.temp);
      if (data.main.temp > 40) {
        alert("Heat Warning");
      }

      description.innerHTML = data.weather[0].description;
      cloudvalue.innerHTML = data.clouds.all + "<span> %</span>";
      windvalue.innerHTML = data.wind.speed + "<span> m/s</span>";
      const timezoneOffset = data.timezone;
      const sunriseUTC = data.sys.sunrise + timezoneOffset;
      const sunsetUTC = data.sys.sunset + timezoneOffset;
      function formatTime(ts) {
        return new Date(ts * 1000).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "UTC",
        });
      }
      const nowUTC = Math.floor(Date.now() / 1000);
      const localTimeStamp = nowUTC + timezoneOffset;
      date.innerHTML = formatTime(localTimeStamp);
      sunrisevalue.innerHTML = formatTime(sunriseUTC);
      sunsetvalue.innerHTML = formatTime(sunsetUTC);
      humidityvalue.innerHTML = data.main.humidity + "<span> %</span>";
      const lati = data.coord.lat;
      const long = data.coord.lon;
      console.log(lati);
      console.log(long);

      //Five days Forecast
      const forecastapi = `https://api.openweathermap.org/data/2.5/forecast?lat=${lati}&lon=${long}&appid=${api_key}&units=metric`;
      fetch(forecastapi)
        .then((res) => {
          if (!res.ok) {
            throw new Error("Failed to get forecast");
          }
          return res.json();
        })
        .then((data2) => {
          console.log(data2);

          let fiveDaysForecast = data2.list.filter((Forecast) => {
            return Forecast.dt_txt.includes("15:00:00");
          });
          console.log(fiveDaysForecast);
          fiveDaysForecast.forEach((weather) => {
            let newdiv = document.createElement("div");
            const iconCodenew = weather.weather[0].icon;
            const dateObj = new Date(weather.dt_txt);

            const dayName = dateObj.toLocaleDateString(undefined, {
              weekday: "long",
              month: "long",
              day: "numeric",
            });

            newdiv.innerHTML += `<p class="day">${dayName}</p>`;
            newdiv.innerHTML += `<img src="https://openweathermap.org/img/wn/${iconCodenew}@2x.png"/>`;
            newdiv.innerHTML += `<p class="description">${weather.weather[0].description}`;
            newdiv.innerHTML += `<p class = "humidity">Humidity: ${weather.main.humidity}<span> %</span></p>`;
            forecast.appendChild(newdiv);
          });
        });
      city.value = "";
    })
    .catch((error) => {
      alert(error.message);
    });
});

//Weather by current location
function getWeatherByCoords(lat, lon) {
  forecast.innerHTML = "";
  const currentapi = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${api_key}&units=metric`;
  fetch(currentapi)
    .then((res) => {
      if (!res.ok) {
        throw new Error("Forecast fetch failed");
      }
      return res.json();
    })
    .then((data) => {
      console.log(data);
      cityname.innerHTML = data.name + ", " + data.sys.country;
      const iconCode = data.weather[0].icon;
      icon.style.background = `url(https://openweathermap.org/img/wn/${iconCode}@2x.png)`;

      currentTemp = data.main.temp;
      currentFeelsLike = data.main.feels_like;
      updateTemperatureDisplay();
      console.log(data.main.temp);
      if (data.main.temp > 40) {
        alert("Heat Warning");
      }

      description.innerHTML = data.weather[0].description;
      cloudvalue.innerHTML = data.clouds.all + "<span> %</span>";
      windvalue.innerHTML = data.wind.speed + "<span> m/s</span>";
      const timezoneOffset = data.timezone;
      const sunriseUTC = data.sys.sunrise + timezoneOffset;
      const sunsetUTC = data.sys.sunset + timezoneOffset;
      function formatTime(ts) {
        return new Date(ts * 1000).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "UTC",
        });
      }
      const nowUTC = Math.floor(Date.now() / 1000);
      const localTimeStamp = nowUTC + timezoneOffset;
      date.innerHTML = formatTime(localTimeStamp);
      sunrisevalue.innerHTML = formatTime(sunriseUTC);
      sunsetvalue.innerHTML = formatTime(sunsetUTC);
      humidityvalue.innerHTML = data.main.humidity + "<span> %</span>";
      const lati = data.coord.lat;
      const long = data.coord.lon;
      console.log(lati);
      console.log(long);
      const forecastapi = `https://api.openweathermap.org/data/2.5/forecast?lat=${lati}&lon=${long}&appid=${api_key}&units=metric`;
      fetch(forecastapi).then((res) =>
        res.json().then((data2) => {
          console.log(data2);

          let fiveDaysForecast = data2.list.filter((Forecast) => {
            return Forecast.dt_txt.includes("15:00:00");
          });
          console.log(fiveDaysForecast);
          fiveDaysForecast.forEach((weather) => {
            let newdiv = document.createElement("div");
            const iconCodenew = weather.weather[0].icon;
            const dateObj = new Date(weather.dt_txt);

            const dayName = dateObj.toLocaleDateString(undefined, {
              weekday: "long",
              month: "long",
              day: "numeric",
            });

            newdiv.innerHTML += `<p class="day">${dayName}</p>`;
            newdiv.innerHTML += `<img src="https://openweathermap.org/img/wn/${iconCodenew}@2x.png"/>`;
            newdiv.innerHTML += `<p class="description">${weather.weather[0].description}`;
            newdiv.innerHTML += `<p class = "humidity">Humidity: ${weather.main.humidity}<span> %</span></p>`;

            forecast.appendChild(newdiv);
          });
        })
      );
    })
    .catch((error) => {
      alert(error.message);
    });
}

document.querySelector(".btn").addEventListener("click", function () {
  recentCitiesDropdown.selectedIndex = 0;
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeatherByCoords(lat, lon);
      },
      () => {}
    );
  }
});

let currentTemp = null;
let currentFeelsLike = null;

//temperature conversion
function tempconverter(temp) {
  let tempvalue = Math.round(temp);
  if (converter.value === "°C") {
    return tempvalue + "<span>°C</span>";
  } else {
    let tofarenheight = Math.round((tempvalue * 9) / 5 + 32);
    return tofarenheight + "<span>°F</span>";
  }
}

function updateTemperatureDisplay() {
  if (currentTemp !== null && currentFeelsLike !== null) {
    temperature.innerHTML = tempconverter(currentTemp);
    feelslike.innerHTML = "Feels like " + tempconverter(currentFeelsLike);
  }
}
converter.addEventListener("change", () => {
  updateTemperatureDisplay();
});

//Recent searched cities dropdown
const recentCitiesDropdown = document.getElementById("recentCities");
let recentCities = JSON.parse(localStorage.getItem("recentCities") || "[]");
function Dropdown() {
  if (recentCities.length > 0) {
    recentCitiesDropdown.style.display = "block";
    recentCitiesDropdown.innerHTML = '<option value="">Select a City</option>';
    recentCities.forEach((city) => {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      recentCitiesDropdown.appendChild(option);
    });
  } else {
    recentCitiesDropdown.style.display = "none";
  }
}
Dropdown();

function addCity(cityName) {
  if (!recentCities.includes(cityName)) {
    recentCities.unshift(cityName);
    if (recentCities.length > 5) recentCities.pop();
    localStorage.setItem("recentCities", JSON.stringify(recentCities));
    Dropdown();
  }
}

document.querySelector(".fa-search").addEventListener("click", () => {
  const searchCity = city.value.trim();
  if (searchCity) {
    addCity(searchCity);
  }
});

recentCitiesDropdown.addEventListener("change", function () {
  if (this.value) {
    city.value = this.value;
    document.querySelector(".fa-search").click();
  }
});
