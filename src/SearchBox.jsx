import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./searchbox.css";
import { useState } from 'react';

export default function SearchBox({updateInfo}){
  let [city, SetCity]=useState("");
  let [error, SetError]=useState(false);
  const API_URL="https://api.openweathermap.org/data/2.5/weather";
  const API_KEY= import.meta.env.VITE_API_KEY;

  let getWeatherInfo=async()=>{

   let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse=await response.json();
    console.log(jsonResponse);

    let result={
      city:city,
      temp:jsonResponse.main.temp,
      tempMin:jsonResponse.main.temp_min,
      tempMax:jsonResponse.main.temp_max,
      humidity:jsonResponse.main.humidity,
      feelsLike:jsonResponse.main.feels_like,
      weather:jsonResponse.weather[0].description,
    }
    console.log(result);
    return result;
 
 };
   
 let handleChange=(evt)=>{
    SetCity(evt.target.value);
     if (error) SetError(false);
  };

  let handleSubmit= async (evt)=>{
    try{
   evt.preventDefault();
    console.log(city);
    SetCity(" ");
   let newinfo= await getWeatherInfo();
   updateInfo(newinfo);
    } catch(error){
      console.error(error);
       SetError(true);
    }
  };

  return(
    <>
    <div className="searchbox">
      <h1>SkyCast - Search for the Weather</h1><br />

    <form onSubmit={handleSubmit}>
      <TextField id="city" label="City" variant="outlined" required value={city} onChange={handleChange}/>
         <br/><br/>
       <Button variant="contained" type="submit">
        Search </Button>
        {error && <p style={{color:"red"}}>No such place exists!</p>}
    </form>

    </div>

</>
)
};