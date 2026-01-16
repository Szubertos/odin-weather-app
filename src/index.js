console.log("Hello World!");
const temp = document.getElementById("temp");
const conditions = document.getElementById("conditions");
const humidity = document.getElementById("humidity");
const cloud = document.getElementById("coverage");

async function getWeather(location) {
    let weather = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + location + "?unitGroup=us&key=NAH5WFL9T44QLZM7TQ88EL6N7&contentType=flatjson")
    weather.json().then(function(response) {
        temp.textContent = response.currentConditions.temp;
        conditions.textContent = response.currentConditions.conditions;
        humidity.textContent = response.currentConditions.humidity;
        cloud.textContent = response.currentConditions.cloudcover;
    })
}
getWeather("warsaw");
import "./styles.css";
