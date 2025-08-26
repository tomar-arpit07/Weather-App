import SrchBox from "./srchBox";
import InfoBox from "./infoBox";
import { useState } from "react";

function App() {
  let[weatherInfo, setWeatherInfo] = useState({
        city: "Meerut",
        temp: 24,
        tempMax: 28,
        tempMin: 22,
        feelsLike: 26,
        humidity: 80,
        visibility: 10000,
        weather: "cloudy"
  });

  let updateInfo = (info) => {
    setWeatherInfo(info);
  }
  return (
    <>
      <h2 style={{textAlign: "center"}}>Weather App by Arpit</h2>
      <SrchBox updateInfo = { updateInfo }></SrchBox>
      <InfoBox info = {weatherInfo}></InfoBox>
    </>
  )
}

export default App
