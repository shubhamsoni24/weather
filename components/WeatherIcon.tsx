
import React from 'react';

interface WeatherIconProps {
  weather: string;
  className?: string;
  isDay?: boolean;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ weather, className = 'w-16 h-16', isDay = true }) => {
  const iconMap: { [key: string]: { day: React.ReactNode; night: React.ReactNode } } = {
    'Clear': {
      day: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M41.5 32A9.5 9.5 0 1132 22.5 9.5 9.5 0 0141.5 32z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path><path d="M32 15.7V9.5m0 45v-6.2m11.53-27.73l4.38-4.38M16.09 47.91l4.38-4.38m0-23.06l-4.38-4.38m27.73 27.73l-4.38-4.38M15.7 32H9.5m45 0h-6.2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
      night: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M44.2 45.3a20.2 20.2 0 1111-26.7 20.5 20.5 0 00-24 24.3 20.4 20.4 0 0013 2.4z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
    },
    'Clouds': {
      day: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
      night: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
    },
    'Rain': {
      day: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8zM32.6 50.5v3m-6-3v3m12-3v3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
      night: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8zM32.6 50.5v3m-6-3v3m12-3v3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
    },
    'Drizzle': {
       day: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8zM32.6 50.5v3m-6-3v3m12-3v3m-9-6v3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
       night: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8zM32.6 50.5v3m-6-3v3m12-3v3m-9-6v3" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
    },
    'Thunderstorm': {
       day: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M51.6 33.3A15.4 15.4 0 0037.7 22h-1.6a12.6 12.6 0 00-12-10.4A12.8 12.8 0 0011.4 24a10.6 10.6 0 0010.5 10.6h26.2v.1a10.5 10.5 0 009.5-11.4z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path><path d="M33.8 40.1l-6.4 8.7h8.1l-4.1 8.8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
       night: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M51.6 33.3A15.4 15.4 0 0037.7 22h-1.6a12.6 12.6 0 00-12-10.4A12.8 12.8 0 0011.4 24a10.6 10.6 0 0010.5 10.6h26.2v.1a10.5 10.5 0 009.5-11.4z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path><path d="M33.8 40.1l-6.4 8.7h8.1l-4.1 8.8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
    },
    'Snow': {
      day: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path><path d="M32.5 50.5l-1.1 1.1m-3.4-6.6l1.1-1.1m6.8 6.6l1.1-1.1m-3.4 6.6l-1.1-1.1m-1.2-1.2l-1.1 1.1m6.8-1.1l-1.1-1.1m-2.3 3.3l1.1 1.1" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>,
      night: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path><path d="M32.5 50.5l-1.1 1.1m-3.4-6.6l1.1-1.1m6.8 6.6l1.1-1.1m-3.4 6.6l-1.1-1.1m-1.2-1.2l-1.1 1.1m6.8-1.1l-1.1-1.1m-2.3 3.3l1.1 1.1" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>,
    },
    'Mist': {
        day: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8zM17 52h30m-30 5h30" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
        night: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8zM17 52h30m-30 5h30" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>
    },
     'Fog': {
        day: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8zM17 52h30m-30 5h30" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>,
        night: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className={className}><path d="M47.7 44.4a15.4 15.4 0 00-14-11.2h-1.6a12.6 12.6 0 00-12-10.4 12.8 12.8 0 00-12.7 12.8 10.6 10.6 0 0010.5 10.6h29.8a10.5 10.5 0 0010-11.8zM17 52h30m-30 5h30" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path></svg>
    }
  };
  
  const icons = iconMap[weather] || iconMap['Clouds'];
  return isDay ? icons.day : icons.night;
};