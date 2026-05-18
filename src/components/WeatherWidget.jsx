import React, { useState, useEffect } from 'react';
import { 
  IoSunnyOutline, 
  IoRainyOutline, 
  IoCloudyOutline, 
  IoThunderstormOutline,
  IoLocationOutline
} from 'react-icons/io5';
import './WeatherWidget.css';

const MOCK_WEATHER_DATA = [
  { temp: 72, condition: 'Sunny', icon: <IoSunnyOutline size={26} />, note: 'Perfect day to study by the window! ☀️' },
  { temp: 64, condition: 'Overcast', icon: <IoCloudyOutline size={26} />, note: 'Cool breeze. Great day for deep writing. ☕' },
  { temp: 58, condition: 'Rainy', icon: <IoRainyOutline size={26} />, note: 'Rain outside, ideal for a Pomodoro session! 🌧️' },
  { temp: 68, condition: 'Stormy', icon: <IoThunderstormOutline size={26} />, note: 'Stay cozy indoors and complete your tasks! ⚡' }
];

export default function WeatherWidget() {
  const [weather, setWeather] = useState(MOCK_WEATHER_DATA[0]);
  const [city, setCity] = useState('Boston, MA');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Simulate real-time fetch or coordinate checks
    setLoading(true);
    const timer = setTimeout(() => {
      const randomIdx = Math.floor(Math.random() * MOCK_WEATHER_DATA.length);
      setWeather(MOCK_WEATHER_DATA[randomIdx]);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      const idx = Math.floor(Math.random() * MOCK_WEATHER_DATA.length);
      setWeather(MOCK_WEATHER_DATA[idx]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="weather-widget">
      <div className="weather-header">
        <span className="weather-location">
          <IoLocationOutline size={14} />
          {city}
        </span>
        <button className="weather-refresh" onClick={handleRefresh} disabled={loading}>
          {loading ? '...' : 'Refresh'}
        </button>
      </div>

      <div className="weather-main">
        <div className="weather-icon-box">
          {weather.icon}
        </div>
        <div className="weather-temp-box">
          <span className="weather-temp">{weather.temp}°F</span>
          <span className="weather-cond">{weather.condition}</span>
        </div>
      </div>

      <div className="weather-footer">
        <p className="weather-note">{weather.note}</p>
      </div>
    </div>
  );
}
