import React from 'react';
import { Calendar, Droplets, ChevronRight } from 'lucide-react';
import { DayForecast, TempUnit } from '../types';
import { getWeatherInfo, convertTemp } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

interface ForecastSectionProps {
  forecast: DayForecast[];
  selectedIndex: number;
  onSelectDay: (index: number) => void;
  tempUnit: TempUnit;
}

export const ForecastSection: React.FC<ForecastSectionProps> = ({
  forecast,
  selectedIndex,
  onSelectDay,
  tempUnit,
}) => {
  // Find global min and max temperatures in the 7-day period for normalized visual bars
  const allMax = Math.max(...forecast.map((d) => d.tempMax), 30);
  const allMin = Math.min(...forecast.map((d) => d.tempMin), 0);
  const tempRange = Math.max(allMax - allMin, 1);

  return (
    <div id="forecast-section" className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-blue-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">7-Day Meteorological Outlook</h2>
        </div>
        <span className="text-xs text-slate-400 font-medium hidden sm:inline">
          Click any day to analyze planning intelligence
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {forecast.map((day, index) => {
          const isSelected = selectedIndex === index;
          const isToday = index === 0;
          const codeInfo = getWeatherInfo(day.weatherCode);
          const maxTemp = convertTemp(day.tempMax, tempUnit);
          const minTemp = convertTemp(day.tempMin, tempUnit);

          // Calculate bar offsets for visual thermometer
          const leftPercent = Math.max(0, Math.min(100, ((day.tempMin - allMin) / tempRange) * 100));
          const rightPercent = Math.max(0, Math.min(100, ((allMax - day.tempMax) / tempRange) * 100));

          return (
            <button
              key={day.date}
              type="button"
              id={`forecast-card-${index}`}
              onClick={() => onSelectDay(index)}
              className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between relative group ${
                isSelected
                  ? 'bg-slate-800/95 border-blue-500 ring-2 ring-blue-500/20 shadow-lg shadow-blue-500/10'
                  : 'bg-slate-900/80 hover:bg-slate-800/70 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Day Header */}
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-sm font-bold tracking-tight ${
                      isSelected ? 'text-blue-400' : 'text-slate-200'
                    }`}
                  >
                    {isToday ? 'Today' : day.dayName}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {day.formattedDate}
                  </span>
                </div>

                {/* Weather Icon & Condition */}
                <div className="my-3 flex flex-col items-center justify-center text-center">
                  <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-2 group-hover:scale-105 transition-transform">
                    <WeatherIcon code={day.weatherCode} className="w-8 h-8" />
                  </div>
                  <span className="text-xs font-semibold text-slate-200 truncate w-full">
                    {codeInfo.label}
                  </span>
                </div>
              </div>

              {/* Temperatures & Precipitation */}
              <div className="pt-2 border-t border-slate-800/80 w-full space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-white">{maxTemp}°</span>
                  <span className="font-medium text-slate-400">{minTemp}°</span>
                </div>

                {/* Visual mini temperature scale bar */}
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden relative">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-blue-400 to-amber-400"
                    style={{
                      left: `${leftPercent * 0.7}%`,
                      right: `${rightPercent * 0.7}%`,
                    }}
                  />
                </div>

                {/* Precipitation badge */}
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-0.5">
                  <span className="flex items-center gap-1">
                    <Droplets className="w-3 h-3 text-blue-400" />
                    {day.precipitationSum > 0 ? `${day.precipitationSum.toFixed(1)}mm` : '0 mm'}
                  </span>
                  {isSelected && (
                    <span className="text-[10px] uppercase font-bold text-blue-400 tracking-wider">
                      Active
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
