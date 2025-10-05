
import React from 'react';
import { HourlyData } from '../types';
import { WeatherIcon } from './WeatherIcon';
import { getWeatherEmoji } from '../utils/weatherUtils';

interface HourlyForecastCardProps {
    hourly: HourlyData[];
}

export const HourlyForecastCard: React.FC<HourlyForecastCardProps> = ({ hourly }) => {
    return (
        <div className="bg-black/20 backdrop-blur-lg p-6 rounded-2xl border border-zinc-800/50 glow-card">
            <h2 className="text-xl font-bold mb-4">Hourly Forecast</h2>
            <div className="flex space-x-4 overflow-x-auto pb-2">
                {hourly.map((hour, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2 p-3 bg-white/5 rounded-lg flex-shrink-0 text-center">
                        <p className="text-sm text-brand-muted">{hour.time}</p>
                        <WeatherIcon weather={hour.weather} isDay={hour.isDay} className="w-10 h-10" />
                        <p className="font-bold text-lg">{Math.round(hour.temperature)}°</p>
                    </div>
                ))}
            </div>
        </div>
    );
};