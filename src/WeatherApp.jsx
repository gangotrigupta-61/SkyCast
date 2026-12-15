import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'

export default function WeatherApp(){
  const [weatherInfo, setWeatherInfo]=useState({
       city:"Lucknow",
        feelslike:34,
        temp:33,
        tempMin:43,
        tempMax:32,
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