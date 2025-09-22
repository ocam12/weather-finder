const getWeather = async () => {
    const apiKey = '3ce3fef3f81861a271e8075a8d9287ae'
    const location = document.getElementById('searchInput').value;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const results = document.getElementById('results');
            results.innerHTML = '';

            results.innerHTML = `<p id = "typedText"></p>
                                 <p>It is <span id = "temp">${data.main.temp}°c</span> in <span class = "bold-span">${data.name}</span> today</p>
                                 <p>The weather is described as <span class = "bold-span">${data.weather[0].description}<span></p>
                                 <p class = "more-info" onclick = "openMoreInfo()">More information <span>Wind: ${data.wind.speed} m/s</span><span>Pressure: ${data.main.pressure} hPa</span><span>Lat/Long: ${data.coord.lat} / ${data.coord.lon}</span></p>`;

            const background = document.getElementById('mainContent');
            background.classList.remove('cold', 'medium', 'warm', 'hot');
            if (data.main.temp < 15){
                background.classList.add('cold');
            }else if (data.main.temp >= 15 && data.main.temp < 25){
                background.classList.add('medium');
            }else if (data.main.temp >= 25 && data.main.temp < 32){
                background.classList.add('warm');
            }else if (data.main.temp >= 32){
                background.classList.add('hot');
            }
        })
        .catch(error => {
            console.error('Error fetching weather: ', error);
            document.getElementById('results').innerText = 'Are you sure that place exists??';
        });
}

const openMoreInfo = () => {
    document.querySelector('.more-info').classList.toggle('visible');
}

document.addEventListener('keydown', function(event){
    if (event.key === 'Enter') {
        getWeather();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.getElementById('searchInput').focus();
    }, 100);
});