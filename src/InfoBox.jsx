import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SevereColdIcon from '@mui/icons-material/SevereCold';

import "./InfoBox.css";

export default function InfoBox({info}){
    const INIT_URL="https://images.unsplash.com/photo-1764967725392-a444a0a03063?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

    const HOT_URL="https://images.unsplash.com/photo-1789146689761-16d5fd60b9e5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    const COLD_URL="https://plus.unsplash.com/premium_photo-1670493556860-13e006e6faa4?q=80&w=697&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
    const RAIN_URL="https://images.unsplash.com/photo-1558409057-bbe679023136?q=80&w=1637&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
 
    return(
        <>
        <div className='infobox'>
            <h1>WeatherInfo- {info.weather}
            </h1>
          <div className='cardContainer'>
              <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={ 
          info.humidity>80? 
          RAIN_URL : info.temp>20 ? 
          HOT_URL :COLD_URL
          }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{ 
          info.humidity>80? 
          <ThunderstormIcon/> : info.temp>20 ? 
          <SunnyIcon/> : <SevereColdIcon/>
          }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component="span">
          <p>
            Temperature= {info.temp}&deg;C
          </p>
          <p>
            TempMin= {info.tempMin}&deg;C
          </p>
          <p>
            TempMax= {info.tempMax}&deg;C
          </p>
          <p>
            The Weather can be described as <i>{info.weather} </i>and feelsLike {info.
feelsLike
}&deg;C
          </p>
         
          <p>
            Humdity= {info.humidity}
          </p>
        </Typography>
      </CardContent>
      {/* <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions> */}
    </Card>
    </div>
  </div>
        </>
    )
}