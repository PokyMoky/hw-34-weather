import type {AppDispatch} from "./store.ts";
import type {WeatherData} from "../typesWeather.d.ts";
const API_key = "";

export const setIsLoading = (isLoading:boolean) => ({
    type: "LOADING",
    payload: isLoading,
});

export const setError = (hasError:boolean, errorMessage:string) => ({
    type: "ERROR",
    payload: {hasError, errorMessage}
});

export const setWeatherData = (weatherData:WeatherData) => ({
    type: "WEATHER",
    payload: weatherData
})

export const fetchWeather = (city:string) => {
    return async (dispatch:AppDispatch) => {
        dispatch(setIsLoading(true));
        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}`);
            if (!response.ok) {
                throw new Error("City not found");
            }
            const json = await response.json();
            const currWeather: WeatherData = {
                city: json.name,
                country: json.sys.country,
                pressure: +json.main.pressure,
                sunset: +json.sys.sunset,
                temperature: +json.main.temp,
            };
            dispatch(setWeatherData(currWeather));
            dispatch(setIsLoading(false));
        } catch (error) {
            const err = error as Error;
            dispatch(setError(true, err.message));
        }
    }
}