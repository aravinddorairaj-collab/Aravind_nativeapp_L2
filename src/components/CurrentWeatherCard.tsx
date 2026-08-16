import React from 'react';
import { 
  MapPin, 
  Droplets, 
  Wind, 
  Thermometer, 
  CloudRain, 
  SunMedium, 
  Clock, 
  ArrowUp, 
  ArrowDown, 
  RefreshCw 
} from 'lucide-react';
import { LocationResult, CurrentWeatherRaw, DayForecast, TempUnit } from '../types';
import { getWeatherInfo, convertTemp, convertWind } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherCardProps {
  location: LocationResult;
  current: CurrentWeatherRaw;
  todayForecast?: DayForecast;
  tempUnit: TempUnit;
  lastUpdated: string;
  onRefresh: () => void;
  isLoading: boolean;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  location,
  current,
  todayForecast,
  tempUnit,
  lastUpdated,
  onRefresh,
  isLoading,
}) => {
  const codeInfo = getWeatherInfo(current.weather_code);
  const isDay = current.is_day !== 0;
  const windInfo = convertWind(current.wind_speed_10m, tempUnit);
  const currentTemp = convertTemp(current.temperature_2m, tempUnit);
  const feelsLike = current.apparent_temperature !== undefined 
    ? convertTemp(current.apparent_temperature, tempUnit) 
    : currentTemp;
  const maxTemp = todayForecast ? convertTemp(todayForecast.tempMax, tempUnit) : currentTemp;
  const minTemp = todayForecast ? convertTemp(todayForecast.tempMin, tempUnit) : currentTemp;

  // Format local time display
  const formattedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = new Date().toLocaleDateString([], { 
    weekday: 'long', 
    month: 'short', 
    day: 'numeric' 
  });

  return (
    <div 
      id="current-weather-card"
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800/90 border border-slate-700/80 p-6 md:p-8 shadow-xl"
    >
      {/* Background subtle atmospheric gradient blur */}
      <div 
        className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none ${
          codeInfo.category === 'clear' 
            ? 'bg-amber-400' 
            : codeInfo.category === 'rain' 
            ? 'bg-blue-500' 
            : codeInfo.category === 'snow'
            ? 'bg-cyan-300'
            : 'bg-indigo-500'
        }`} 
      />

      {/* Header with City Name, Country and Refresh */}
      <div className="flex flex-wrap items-start justify-between gap-4 relative z-10">
        <div>
          <div className="flex items-center gap-2 text-blue-400 font-semibold text-sm tracking-wide uppercase">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span>Target Location</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-white tracking-tight mt-1 flex items-baseline gap-2">
            {location.name}
            {location.country && (
              <span className="text-lg md:text-xl font-medium text-slate-400">
                {location.country}
              </span>
            )}
          </h1>
          {location.admin1 && location.admin1 !== location.name && (
            <p className="text-xs text-slate-400 mt-0.5">{location.admin1}</p>
          )}
          <div className="flex items-center gap-3 text-xs text-slate-400 mt-2">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {formattedDate} • {formattedTime}
            </span>
            <span className="inline-block w-1 h-1 rounded-full bg-slate-600" />
            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
              {isDay ? 'Daytime' : 'Nighttime'}
            </span>
          </div>
        </div>

        <button
          type="button"
          id="refresh-weather-btn"
          onClick={onRefresh}
          disabled={isLoading}
          title="Refresh live data"
          className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 active:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-all shadow-sm flex items-center gap-1.5 text-xs font-medium cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin text-blue-400' : ''}`} />
          <span className="hidden sm:inline">Updated {lastUpdated}</span>
        </button>
      </div>

      {/* Main Temperature & Weather Status Showcase */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
        <div className="md:col-span-6 flex items-center gap-6">
          <div className="p-4 md:p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60 shadow-inner flex items-center justify-center shrink-0">
            <WeatherIcon code={current.weather_code} isDay={isDay} className="w-16 h-16 md:w-20 md:h-20" />
          </div>

          <div>
            <div className="flex items-baseline">
              <span className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter">
                {currentTemp}
              </span>
              <span className="text-2xl md:text-4xl font-bold text-blue-400 ml-1">
                °{tempUnit}
              </span>
            </div>
            <div className="mt-1">
              <h2 className="text-lg md:text-xl font-bold text-slate-100 flex items-center gap-2">
                {codeInfo.label}
              </h2>
              <p className="text-xs md:text-sm text-slate-300 mt-0.5 line-clamp-1">
                {codeInfo.description}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Range Bounds and Feels-Like */}
        <div className="md:col-span-6 flex flex-wrap sm:flex-nowrap items-center justify-start md:justify-end gap-3">
          <div className="px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700/50 min-w-[130px]">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Feels Like
            </div>
            <div className="text-lg font-bold text-slate-200 mt-0.5">
              {feelsLike}°{tempUnit}
            </div>
          </div>

          <div className="px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700/50 min-w-[130px]">
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Today's Range
            </div>
            <div className="text-lg font-bold text-slate-200 mt-0.5 flex items-center gap-2">
              <span className="flex items-center text-red-400">
                <ArrowUp className="w-3.5 h-3.5" />
                {maxTemp}°
              </span>
              <span className="text-slate-500">/</span>
              <span className="flex items-center text-blue-400">
                <ArrowDown className="w-3.5 h-3.5" />
                {minTemp}°
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Meteorological Key Metrics Bar */}
      <div className="mt-8 pt-6 border-t border-slate-800/90 grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
        {/* Humidity */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Humidity</div>
            <div className="text-base font-bold text-slate-100 mt-0.5">
              {Math.round(current.relative_humidity_2m)}%
            </div>
          </div>
        </div>

        {/* Wind Speed */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Wind Speed</div>
            <div className="text-base font-bold text-slate-100 mt-0.5">
              {windInfo.value} <span className="text-xs font-normal text-slate-400">{windInfo.unit}</span>
            </div>
          </div>
        </div>

        {/* Precipitation */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <CloudRain className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Precipitation</div>
            <div className="text-base font-bold text-slate-100 mt-0.5">
              {(current.precipitation ?? (todayForecast?.precipitationSum ?? 0)).toFixed(1)} <span className="text-xs font-normal text-slate-400">mm</span>
            </div>
          </div>
        </div>

        {/* UV Index / Solar Status */}
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <SunMedium className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Max UV Index</div>
            <div className="text-base font-bold text-slate-100 mt-0.5">
              {todayForecast?.uvIndexMax !== undefined 
                ? todayForecast.uvIndexMax.toFixed(0) 
                : (codeInfo.category === 'clear' ? '6' : '3')}
              <span className="text-xs font-normal text-slate-400 ml-1">
                {(todayForecast?.uvIndexMax ?? 5) >= 6 ? 'Moderate' : 'Low'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
