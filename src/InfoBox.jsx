import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './infoBox.css'

function InfoBox({ info }) {
    let img_link = "https://tse2.mm.bing.net/th/id/OIP.qt6Bf3ViW3M1IMYt2O5T4gHaE8?pid=Api&P=0&h=180";

    return(
        <div className='infoBox'>
            <h2>Whether data</h2>
            <Card className='card' sx={{ maxWidth: 345 }}>
            <CardMedia
                sx={{ height: 140 }}
                image= {img_link}
                title="green iguana"
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div" style={{textAlign: "center"}}>
                    {info.city}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                    <p>Temperature is {info.temp}&deg;C</p>
                    <p>Maximim temperature is {info.tempMax}&deg;C</p>
                    <p>Minimum temperature is {info.tempMin}&deg;C</p>
                    <p>Humidity is {info.humidity}%</p>
                    <p>Visibility is {info.visibility}m</p>
                    <p>Weather is <i>{info.weather}</i> and it feels like {info.feelsLike}&deg;C</p>
                </Typography>
            </CardContent>
            </Card>
        </div>
    )
}

export default InfoBox