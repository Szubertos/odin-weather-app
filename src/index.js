console.log("Hello World!");
import "./styles.css";

const temp = document.getElementById("temp");
const conditions = document.getElementById("conditions");
const humidity = document.getElementById("humidity");
const cloud = document.getElementById("coverage");

const city = document.getElementById("city");
const cityBtn = document.getElementById("cityBtn");
const currentCity = document.getElementById("currentCity");
const radioCelsius = document.getElementById("radioCelsius");
const radioFahrenheit = document.getElementById("radioFahrenheit");

const body = document.querySelector('body');
console.log(body);
console.log(body.style);
console.log(body.style.backgroundImage);


async function getWeather(location) {
    let unit = "metric";
    if (radioFahrenheit.checked) {
        unit = "us";
    }
    let weather = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + location + "?unitGroup=" + unit + "&key=NAH5WFL9T44QLZM7TQ88EL6N7&contentType=flatjson")
    weather.json().then(function(response) {
        temp.textContent = response.currentConditions.temp;
        conditions.textContent = response.currentConditions.conditions;
        humidity.textContent = response.currentConditions.humidity;
        cloud.textContent = response.currentConditions.cloudcover;
    })
    changeBackground();
}

cityBtn.addEventListener("click", function() {
    getWeather(city.value);
    currentCity.textContent = "Current City: " + city.value;
    city.value = "";


})

async function changeBackground() {
    const response = await fetch('https://api.giphy.com/v1/gifs/translate?api_key=OXjow2EUEGAtprP48yhlmT1lVoqE3ByC&s=' + "Weather conditions" + conditions.textContent);
    response.json().then(function(response) {
        console.log(response.data);
        console.log(response.data.images);
        console.log(response.data.images.original);
        console.log(response.data.images.original.url);
        console.log(response.data.images.original.url);
        body.style.backgroundImage = "url(" + response.data.images.original.url + ")";
    });
}
