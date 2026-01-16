console.log("Hello World!");
const p = document.querySelector("p");
async function getWeather(location) {
    let weather = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + location + "?unitGroup=us&key=NAH5WFL9T44QLZM7TQ88EL6N7&contentType=flatjson")
    weather.json().then(function(response) {
        p.textContent = response.currentConditions.datetime;
        console.log(response.currentConditions.datetime);
        console.log(response.currentConditions.conditions);
        console.log(response.currentConditions.cloudcover);
        console.log(response.currentConditions.temp);
        console.log(response.currentConditions.humidity);
        console.log(response.currentConditions);
    })
}
getWeather("warsaw");
import "./styles.css";
