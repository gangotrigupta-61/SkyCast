import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'


export default function WeatherApp(){
  const [weatherInfo, setWeatherInfo]=useState({
       city:"Wonderland",
        feelsLike:34,
        temp:33,
        tempMin:23,
        tempMax:42,
        humidity:34,
        weather:"haze",
  });

  let updateInfo=(newinfo)=>{
    setWeatherInfo(newinfo);
  };

    return (
        <>
        <SearchBox updateInfo={updateInfo}/>
        <InfoBox info={weatherInfo}/>
        </>
    )
}