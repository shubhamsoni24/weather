
import React from 'react';
import { DailyData } from '../types';
import { WeatherIcon } from './WeatherIcon';
import { getWeatherEmoji } from '../utils/weatherUtils';

interface DailyForecastCardProps {
    daily: DailyData[];
}

export const DailyForecastCard: React.FC<DailyForecastCardProps> = ({ daily }) => {
    return (
        <div className="bg-black/20 backdrop-blur-lg p-6 rounded-2xl border border-zinc-800/50 glow-card">
            <h2 className="text-xl font-bold mb-4">5-Day Forecast</h2>
            <div className="space-y-3">
                {daily.map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                        <p className="font-bold w-16">{day.day} {getWeatherEmoji(day.weather)}</p>
                        <WeatherIcon weather={day.weather} className="w-8 h-8" />
                        <div className="flex items-center space-x-2 w-24 justify-end">
                            <p className="font-bold">{Math.round(day.temp_max)}°</p>
                            <p className="text-brand-muted">{Math.round(day.temp_min)}°</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};