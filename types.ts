
export interface WeatherData {
  name: string;
  temperature: number;
  apparent_temperature: number;
  humidity: number;
  visibility: number;
  wind_speed: number;
  weather: {
    main: string;
    description: string;
  };
  sunrise: string;
  sunset: string;
  isDay: boolean;
}

export interface HourlyData {
  time: string;
  temperature: number;
  weather: string;
  isDay: boolean;
}

export interface DailyData {
  day: string;
  temp_min: number;
  temp_max: number;
  weather: string;
}