async function getWeather() {
    const city = document.getElementById("CityInput").value; 
    const apikey = "132cf19570a592bee176608d82b773e0"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`;
    const response = await fetch(url)
    const data = await response.json();
    const resultDiv = document.getElementById("WeatherResult");
    if(data.cod === 200){
        resultDiv.innerHTML = `
        <h3>${data.name}</h3>
        <p>Temperature:${data.main.temp}<p/>
        <p>weather:${data.weather[0].description}<p/>
        <p>Humidity:${data.main.humidity}</p>`
    }
    else{
        resultDiv.innerHTML="City not found"
     }

}