

const inputBox= document.querySelector(".input-box");
const searchBtn = document.getElementById("searchbtn");
const weather_img = document.querySelector(".weather-image");
const temperature = document.querySelector(".temperature");
const description= document.querySelector(".description");
const humidity= document.querySelector("#humidity");
const wind_speed = document.querySelector("#wind-speed");
const location_not_found= document.querySelector(".location-not-found");
const weather_body = document.querySelector(".weather-body");

let text= 'Lakhisarai';
let element= document.querySelector(".hero-section p");

let index = 0; 
function typeEffect(){
    if(index < text.length){
        element.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect,100);
    }
   
}
typeEffect();


async function lakhisarai() {
    const api_key = "1fcdd6a24c3ce22a0a32ed770e212ff8";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=Lakhisarai&appid=${api_key}`;

    const response = await fetch(url);
    const weather_data = await response.json();

    temperature.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C`;
    description.innerHTML = `${weather_data.weather[0].description}`;
    humidity.innerHTML = `${weather_data.main.humidity}%`;
    wind_speed.innerHTML = `${weather_data.wind.speed} Km/H`;

    switch (weather_data.weather[0].main) {
        case 'Clouds': weather_img.src = "assets/cloud.png"; break;
        case 'Clear': weather_img.src = "assets/clear.png"; break;
        case 'Rain': weather_img.src = "assets/rain.png"; break;
        case 'Mist': weather_img.src = "assets/mist.png"; break;
        case 'Snow': weather_img.src = "assets/snow.png"; break;
        default: weather_img.src = "assets/clear.png"; 
    }
}
//My city weather 
lakhisarai();



async function checkWeather(city){
    const api_key = "1fcdd6a24c3ce22a0a32ed770e212ff8";
    const url= `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

    const weather_data = await fetch(`${url}`).then(response => response.json());

    if(weather_data.cod===`404` || inputBox.value==="" ){
        location_not_found.style.display = "flex";
        weather_body.style.display="none";
        return;
    }
    location_not_found.style.display = "none";
    weather_body.style.display="flex";


    temperature.innerHTML = `${Math.round(weather_data.main.temp-273.15)}°C`;
   

    description.innerHTML= `${weather_data.weather[0].description}`;
    
    humidity.innerHTML=`${weather_data.main.humidity}%`;

    wind_speed.innerHTML=`${weather_data.wind.speed}Km/H`;

    switch(weather_data.weather[0].main){
        case 'Clouds': weather_img.src="assets/cloud.png";
        break;

        case 'Clear': weather_img.src="assets/clear.png";
        break;

        case 'Rain': weather_img.src="assets/rain.png";
        break;

        case 'Mist': weather_img.src="assets/mist.png";
        break;

        case 'Snow': weather_img.src="assets/snow.png";
        break;
        

    }
    abc();

     // Typewriter function
     function typeWriter(text) {
      element.innerText = ""; // old text clear
      let index = 0;
      function typing() {
        if (index < text.length) {
          element.innerText += text.charAt(index);
          index++;
          setTimeout(typing, 100); // typing speed
        }
      }
      typing();
     }

     function abc() {
      if(inputBox.value.trim() !== ""){
        typeWriter(inputBox.value); // typewriter effect 
        inputBox.value = ""; // input box empty
      }
     };
    
};


searchBtn.addEventListener('click', ()=>{
    checkWeather(inputBox.value);

});

inputBox.addEventListener('keydown', (e)=>{
    
    if(e.key==="Enter"){
        checkWeather(inputBox.value);
    }

});



