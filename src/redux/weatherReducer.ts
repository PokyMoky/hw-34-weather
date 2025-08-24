import type {WeatherData} from "../typesWeather";

export type WeatherAction =
    { type: "LOADING"; payload: { isLoading: boolean } } |
    { type: "ERROR"; payload: { hasError: boolean; errorMessage: string } } |
    { type: "WEATHER"; payload: WeatherData };

const initialState = {
    isLoading: false,
    hasError: false,
    errorMessage: "",
    weather: {
        temperature: 0,
        pressure: 0,
        sunset: 0,
        country: "",
        city: ""
    }
}

export const weatherReducer = (state = initialState, action: WeatherAction) => {
    switch (action.type) {
        case "LOADING":
            return {...state, isLoading: action.payload.isLoading};
        case "ERROR":
            return {...state, hasError: action.payload.hasError, errorMsg: action.payload.errorMessage};
        case "WEATHER":
            return {...state, weather: action.payload};
        default:
            return state;
    }
}