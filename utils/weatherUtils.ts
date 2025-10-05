
export const getWeatherEmoji = (weather: string): string => {
  const emojiMap: { [key: string]: string } = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '💧',
    'Thunderstorm': '⚡️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Fog': '🌫️',
  };
  return emojiMap[weather] || '🌡️';
};
