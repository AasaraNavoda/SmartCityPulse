const API_KEY = "4b6397f7c20d5ef4ac8c2e6a7366cb99";

async function searchWeather() {

  const city = document.getElementById("city").value;
  if (!city) return alert("Enter City");

  // ---------------- WEATHER ----------------
  const weatherRes = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  const weather = await weatherRes.json();

  // ---------------- AIR QUALITY ----------------
  const airRes = await fetch(
    `https://api.openaq.org/v2/latest?city=${city}`
  );
  const air = await airRes.json();

  // ---------------- DISPLAY WEATHER ----------------
  document.getElementById("weather").innerHTML = `
    City: ${weather.name}<br>
    Temperature: ${weather.main.temp} °C<br>
    Feels Like: ${weather.main.feels_like} °C<br>
    Weather: ${weather.weather[0].description}<br>
    Humidity: ${weather.main.humidity}%
  `;

  // ---------------- DISPLAY AIR QUALITY ----------------
  let airText = "Data not available";

  if (air.results.length > 0) {
    const m = air.results[0].measurements[0];

    airText = `
      Location: ${air.results[0].location}<br>
      Pollutant: ${m.parameter}<br>
      Value: ${m.value} ${m.unit}
    `;
  }

  document.getElementById("air").innerHTML = airText;


  // ---------------- COMBINE DATA ----------------
  const combinedData = {
    city: city,
    weather: weather,
    airQuality: air
  }

  console.log("Combined Data:", combinedData);

}
