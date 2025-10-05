
import React, { useState, useEffect, useCallback } from 'react';
import { WeatherData, HourlyData, DailyData } from './types';
import { fetchWeatherData } from './services/weatherService';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { HourlyForecastCard } from './components/HourlyForecastCard';
import { DailyForecastCard } from './components/DailyForecastCard';
import { Header } from './components/Header';

const App: React.FC = () => {
    const [city, setCity] = useState<string>('Tokyo');
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [hourly, setHourly] = useState<HourlyData[]>([]);
    const [daily, setDaily] = useState<DailyData[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadWeatherData = useCallback(async (searchCity: string) => {
        setLoading(true);
        setError(null);
        try {
            const { weather: weatherData, hourly: hourlyData, daily: dailyData } = await fetchWeatherData(searchCity);
            setWeather(weatherData);
            setHourly(hourlyData);
            setDaily(dailyData);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message.charAt(0).toUpperCase() + err.message.slice(1));
            } else {
                setError('An unknown error occurred. Please try again.');
            }
            setWeather(null);
            setHourly([]);
            setDaily([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadWeatherData(city);
    }, [loadWeatherData, city]);
    
    const handleSearch = (searchedCity: string) => {
        if (searchedCity.toLowerCase() !== city.toLowerCase()) {
            setCity(searchedCity);
        }
    }

    return (
        <main className={`min-h-screen w-full bg-brand-dark text-brand-light font-sans p-4 sm:p-6 lg:p-8 gradient-bg`}>
           <div className="max-w-7xl mx-auto flex flex-col space-y-8">
                <Header />
                <SearchBar onSearch={handleSearch} isLoading={loading} />
                
                {loading && (
                    <div className="flex flex-col items-center justify-center text-center p-10 h-96">
                        <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-brand-red" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                           <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                           <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="mt-4 text-lg text-brand-muted">Fetching weather data...</p>
                    </div>
                )}
                
                {error && <p className="text-center text-red-400 bg-red-900/30 p-4 rounded-lg animate-fade-in backdrop-blur-sm">{error}</p>}
                
                {!loading && !error && weather && (
                     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in">
                        <CurrentWeatherCard weather={weather} />
                        <HourlyForecastCard hourly={hourly} />
                        <DailyForecastCard daily={daily} />
                     </div>
                )}
            </div>
            <footer className="text-center text-brand-muted/50 mt-12 text-sm">
                <p>Chroma Weather | Powered by Open-Meteo</p>
            </footer>
        </main>
    );
};

export default App;