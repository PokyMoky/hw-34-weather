export type WeatherData = {
    temperature: number;
    pressure: number;
    sunset: number;
    country: string;
    city: string;
}

export type WeatherDataRecord = Record<string, string | number>