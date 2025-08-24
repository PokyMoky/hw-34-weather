import {useAppSelector} from "../redux/hooks.ts";

const Weather = () => {
    const currWeather = useAppSelector(state => state.weather)

    return (
        <div>
            <h1>Weather in {currWeather.city} ({currWeather.country})</h1>
            <p>Temperature: {Math.round(currWeather.temperature - 273.15)}°C</p>
            <p>Pressure: {Math.round(currWeather.pressure * 0.750061683)} мм рт.ст.</p>
            <p>Local Sunset: {new Date(+currWeather.sunset * 1000).toLocaleTimeString()}</p>
        </div>
    );
};

export default Weather;