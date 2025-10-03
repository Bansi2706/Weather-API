let getWeather = () =>{
    let city = document.getElementById("city").value;
    let apiKey = "5f4cb0e71059d65f4f5fe974ef709630";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

    fetch(url)
        .then(res => res.json())
        .then((data)=>{
            console.log(data);
           let weather =  document.getElementById("weather")

           weather.innerHTML = `
            <h3>Name: <i>${city}, ${data.sys.country}</i> </h3>
             <h3>Temperature: <i>${data.main.temp} °C</i> </h3>
             <h3>Weather: <i>${data.weather[0].description} °C</i> </h3>
             <h3>Humidity: <i>${data.main.humidity} °C</i> </h3>
             <h3>Speed: <i>${data.wind.speed} °C</i> </h3>
             <h3>Timezone: <i>${data.timezone} °C</i> </h3>
           `
        })
        .catch((err)=>{
            console.log(err);
            return;
        })
}