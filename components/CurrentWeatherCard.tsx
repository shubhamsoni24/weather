
import React from 'react';
import { WeatherData } from '../types';
import { WeatherIcon } from './WeatherIcon';
import { getWeatherEmoji } from '../utils/weatherUtils';

interface CurrentWeatherCardProps {
    weather: WeatherData;
}

const DetailItem: React.FC<{ label: string; value: string | number; unit?: string; icon: React.ReactNode }> = ({ label, value, unit, icon }) => (
    <div className="flex items-center space-x-3">
        <div className="text-brand-muted">{icon}</div>
        <div>
            <p className="text-sm text-brand-muted">{label}</p>
            <p className="font-bold text-base text-brand-light">{value} <span className="text-brand-muted">{unit}</span></p>
        </div>
    </div>
);

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ weather }) => {
    return (
        <div className="bg-black/20 backdrop-blur-lg p-6 rounded-2xl border border-zinc-800/50 flex flex-col space-y-6 md:col-span-2 xl:col-span-1 glow-card">
            <div>
                <h2 className="text-3xl font-bold tracking-wide">{weather.name}</h2>
                <p className="text-brand-muted capitalize">{getWeatherEmoji(weather.weather.main)} {weather.weather.description}</p>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <WeatherIcon weather={weather.weather.main} isDay={weather.isDay} className="w-24 h-24 text-brand-light" />
                    <p className="text-7xl font-black ml-2">{Math.round(weather.temperature)}<span className="text-4xl text-brand-muted align-top">°C</span></p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-y-5 gap-x-4 pt-4 border-t border-zinc-800/50">
                <DetailItem label="Feels Like" value={`${Math.round(weather.apparent_temperature)}°C`} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 16v-4a4 4 0 00-4-4H6a4 4 0 00-4 4v4m16 0h-2m-4 0H4m12 0v4m-4-4v4m-4-4v4" /></svg>} />
                <DetailItem label="Humidity" value={weather.humidity} unit="%" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm-7-8c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm14 0c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z" /></svg>} />
                <DetailItem label="Wind Speed" value={weather.wind_speed.toFixed(1)} unit="m/s" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>} />
                <DetailItem label="Visibility" value={(weather.visibility / 1000).toFixed(1)} unit="km" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>} />
                <DetailItem label="Sunrise" value={weather.sunrise} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2v10m-6-3l-3 3 3 3m12-6l3 3-3 3M4 18h16" /></svg>} />
                <DetailItem label="Sunset" value={weather.sunset} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12v10m-6-7l-3 3 3 3m12-6l3 3-3 3M4 18h16" /></svg>} />
            </div>
        </div>
    );
};