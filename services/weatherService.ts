
import { WeatherData, HourlyData, DailyData } from '../types';

interface GeoCodingResult {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country: string;
}

interface GeoCodingResponse {
    results?: GeoCodingResult[];
}

interface OpenMeteoResponse {
    current: {
        temperature_2m: number;
        relative_humidity_2m: number;
        apparent_temperature: number;
        weather_code: number;
        wind_speed_10m: number;
        visibility: number;
    };
    daily: {
        time: string[];
        weather_code: number[];
        temperature_2m_max: number[];
        temperature_2m_min: number[];
        sunrise: string[];
        sunset: string[];
    };
    hourly: {
        time: string[];
        temperature_2m: number[];
        weather_code: number[];
    };
}

const wmoCodeToString = (code: number): { main: string; description: string } => {
    const weatherMap: { [key: number]: { main: string; description: string } } = {
        0: { main: 'Clear', description: 'Clear sky' },
        1: { main: 'Clouds', description: 'Mainly clear' },
        2: { main: 'Clouds', description: 'Partly cloudy' },
        3: { main: 'Clouds', description: 'Overcast' },
        45: { main: 'Fog', description: 'Fog' },
        48: { main: 'Fog', description: 'Depositing rime fog' },
        51: { main: 'Drizzle', description: 'Light drizzle' },
        53: { main: 'Drizzle', description: 'Moderate drizzle' },
        55: { main: 'Drizzle', description: 'Dense drizzle' },
        56: { main: 'Drizzle', description: 'Light freezing drizzle' },
        57: { main: 'Drizzle', description: 'Dense freezing drizzle' },
        61: { main: 'Rain', description: 'Slight rain' },
        63: { main: 'Rain', description: 'Moderate rain' },
        65: { main: 'Rain', description: 'Heavy rain' },
        66: { main: 'Rain', description: 'Light freezing rain' },
        67: { main: 'Rain', description: 'Heavy freezing rain' },
        71: { main: 'Snow', description: 'Slight snow fall' },
        73: { main: 'Snow', description: 'Moderate snow fall' },
        75: { main: 'Snow', description: 'Heavy snow fall' },
        77: { main: 'Snow', description: 'Snow grains' },
        80: { main: 'Rain', description: 'Slight rain showers' },
        81: { main: 'Rain', description: 'Moderate rain showers' },
        82: { main: 'Rain', description: 'Violent rain showers' },
        85: { main: 'Snow', description: 'Slight snow showers' },
        86: { main: 'Snow', description: 'Heavy snow showers' },
        95: { main: 'Thunderstorm', description: 'Thunderstorm' },
        96: { main: 'Thunderstorm', description: 'Thunderstorm with slight hail' },
        99: { main: 'Thunderstorm', description: 'Thunderstorm with heavy hail' },
    };
    return weatherMap[code] || { main: 'Clear', description: 'Clear' };
};

const getCoordinatesForCity = async (city: string): Promise<GeoCodingResult> => {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const response = await fetch(geoUrl);
    if (!response.ok) throw new Error('Failed to fetch city coordinates.');
    const data: GeoCodingResponse = await response.json();
    if (!data.results || data.results.length === 0) throw new Error(`City "${city}" not found.`);
    return data.results[0];
};

const getDayOfWeek = (dateString: string): string => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const date = new Date(dateString + 'T00:00:00Z');
    return days[date.getUTCDay()];
};

const formatTime = (dateString: string): string => {
    return new Date(dateString).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
}

export const fetchWeatherData = async (city: string): Promise<{ weather: WeatherData; hourly: HourlyData[], daily: DailyData[] }> => {
    try {
        const cityData = await getCoordinatesForCity(city);
        
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,visibility&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto`;

        const weatherResponse = await fetch(weatherUrl);
        if (!weatherResponse.ok) {
            const errorData = await weatherResponse.json();
            throw new Error(errorData.reason || 'Failed to fetch weather data.');
        }
        const data: OpenMeteoResponse = await weatherResponse.json();
        
        const now = new Date();
        const sunrise = new Date(data.daily.sunrise[0]);
        const sunset = new Date(data.daily.sunset[0]);
        const isCurrentlyDay = now > sunrise && now < sunset;

        const currentWeatherInfo = wmoCodeToString(data.current.weather_code);
        const weather: WeatherData = {
            name: cityData.name,
            temperature: data.current.temperature_2m,
            apparent_temperature: data.current.apparent_temperature,
            humidity: data.current.relative_humidity_2m,
            visibility: data.current.visibility,
            wind_speed: data.current.wind_speed_10m,
            weather: {
                main: currentWeatherInfo.main,
                description: currentWeatherInfo.description
            },
            sunrise: formatTime(data.daily.sunrise[0]),
            sunset: formatTime(data.daily.sunset[0]),
            isDay: isCurrentlyDay,
        };

        const hourly: HourlyData[] = data.hourly.time
            .map((time, index) => {
                const itemDate = new Date(time);
                const isDayForHour = itemDate > sunrise && itemDate < sunset;
                return {
                    date: itemDate,
                    time: formatTime(time),
                    temperature: data.hourly.temperature_2m[index],
                    weather: wmoCodeToString(data.hourly.weather_code[index]).main,
                    isDay: isDayForHour,
                }
            })
            .filter(item => item.date > now)
            .slice(0, 24);

        const daily: DailyData[] = [];
        for (let i = 1; i <= 5 && i < data.daily.time.length; i++) {
            daily.push({
                day: getDayOfWeek(data.daily.time[i]),
                temp_min: data.daily.temperature_2m_min[i],
                temp_max: data.daily.temperature_2m_max[i],
                weather: wmoCodeToString(data.daily.weather_code[i]).main,
            });
        }
        
        return { weather, hourly, daily };

    } catch (error) {
        if (error instanceof Error) throw error;
        throw new Error('A network error occurred. Please check your connection.');
    }
};