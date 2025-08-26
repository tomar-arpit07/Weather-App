import { useState } from 'react'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import './srchBox.css';
import { Try } from '@mui/icons-material';

function SrchBox({ updateInfo }) {
  let[city, setCity] = useState("");
  let[error, setError] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

  let apiCall = async() => {
     try {
        let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResonse = await response.json();
        let result = {
            city: city,
            temp: jsonResonse.main.temp,
            tempMax: jsonResonse.main.temp_max,
            tempMin: jsonResonse.main.temp_min,
            feelsLike: jsonResonse.main.feels_like,
            humidity: jsonResonse.main.humidity,
            visibility: jsonResonse.visibility,
            weather: jsonResonse.weather[0].description,
        };
        console.log(result);
        return result;
     } catch (error) {
        throw error;
     }
  }

  let handleCity = (evt) => {
    setCity(evt.target.value);
  }

  let handleSubmit = async (evt) => {
    try {
        evt.preventDefault();
        setCity("");
        let newInfo = await apiCall();
        updateInfo(newInfo);
    } catch (error) {
        setError(error);
    }
  }

  return (
    <>
      <div className='search'>
        <form onSubmit={handleSubmit}>
          <TextField id="city" label="city" variant="outlined" value={city} onChange={handleCity}/>
          <br /><br />
          <Button type='submit' variant="contained">Search</Button>
          {error && <p style={{color: "red"}}>No such place exist in our API!</p>}
        </form>
      </div>
    </>
  )
}

export default SrchBox
