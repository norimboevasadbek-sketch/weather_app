async function getWeather() {
    const city = document.getElementById("city").value;

    if(!city){
        alert("Введите город");
        return;
    }

    const url =
    `https://wttr.in/${city}?format=j1`;

    const response = await fetch(url);
    const data = await response.json();

    const current = data.current_condition[0];

    document.getElementById("weather").innerHTML = `
        <h2>${city}</h2>
        <p>Температура: ${current.temp_C} °C</p>
        <p>Ощущается как: ${current.FeelsLikeC} °C</p>
        <p>Влажность: ${current.humidity}%</p>
        <p>Ветер: ${current.windspeedKmph} км/ч</p>
    `;
}