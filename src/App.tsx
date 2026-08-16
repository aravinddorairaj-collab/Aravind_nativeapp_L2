/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { 
  CloudSun, 
  Sparkles, 
  MapPin, 
  RefreshCw, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { 
  LocationResult, 
  OpenMeteoForecastResponse, 
  DayForecast, 
  WeatherDataState, 
  TempUnit 
} from './types';
import { formatDayDate, generateWeatherIntelligence } from './utils/weatherCodes';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ForecastSection } from './components/ForecastSection';
import { PlanningEngine } from './components/PlanningEngine';
import { MetricToggle } from './components/MetricToggle';
import { ErrorBanner } from './components/ErrorBanner';
import { LoadingSkeleton } from './components/LoadingSkeleton';

const DEFAULT_LOCATION: LocationResult = {
  id: 2643743,
  name: 'London',
  country: 'United Kingdom',
  latitude: 51.5085,
  longitude: -0.1257,
  admin1: 'England',
  timezone: 'Europe/London',
};

const RECENT_SEARCHES_STORAGE_KEY = 'weather_intel_recent_searches';
const TEMP_UNIT_STORAGE_KEY = 'weather_intel_temp_unit';

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherDataState | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isGeoLoading, setIsGeoLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [tempUnit, setTempUnit] = useState<TempUnit>(() => {
    try {
      const saved = localStorage.getItem(TEMP_UNIT_STORAGE_KEY);
      if (saved === 'C' || saved === 'F') return saved;
    } catch {
      // Ignore
    }
    return 'C';
  });

  const [recentSearches, setRecentSearches] = useState<LocationResult[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_SEARCHES_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
    return [
      DEFAULT_LOCATION,
      { id: 1850147, name: 'Tokyo', country: 'Japan', latitude: 35.6895, longitude: 139.6917 },
      { id: 5128581, name: 'New York', country: 'United States', latitude: 40.7143, longitude: -74.006, admin1: 'New York' },
    ];
  });

  const saveRecentSearch = (location: LocationResult) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (item) => item.name.toLowerCase() !== location.name.toLowerCase()
      );
      const updated = [location, ...filtered].slice(0, 6);
      try {
        localStorage.setItem(RECENT_SEARCHES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  };

  const handleClearRecent = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem(RECENT_SEARCHES_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleToggleUnit = (unit: TempUnit) => {
    setTempUnit(unit);
    try {
      localStorage.setItem(TEMP_UNIT_STORAGE_KEY, unit);
    } catch {
      // Ignore
    }
  };

  // Fetch forecast data from Open-Meteo
  const fetchWeatherForLocation = useCallback(async (location: LocationResult) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature,precipitation,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,uv_index_max&timezone=auto`;

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Open-Meteo service returned error: ${res.statusText} (${res.status})`);
      }

      const data: OpenMeteoForecastResponse = await res.json();

      if (!data.daily || !data.daily.time || data.daily.time.length === 0) {
        throw new Error('Forecast data format received from meteorological API was empty.');
      }

      // Map daily forecast array
      const daily: DayForecast[] = data.daily.time.map((dateStr, idx) => {
        const { dayName, formattedDate } = formatDayDate(dateStr);
        return {
          date: dateStr,
          dayName,
          formattedDate,
          weatherCode: data.daily.weather_code[idx] ?? 0,
          tempMax: data.daily.temperature_2m_max[idx] ?? 20,
          tempMin: data.daily.temperature_2m_min[idx] ?? 10,
          precipitationSum: data.daily.precipitation_sum?.[idx] ?? 0,
          windSpeedMax: data.daily.wind_speed_10m_max?.[idx] ?? 10,
          uvIndexMax: data.daily.uv_index_max?.[idx] ?? 5,
        };
      });

      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setWeatherData({
        location,
        current: data.current,
        daily,
        selectedIndex: 0,
        lastUpdated: nowStr,
      });

      saveRecentSearch(location);
    } catch (err: unknown) {
      console.error('Error fetching weather data:', err);
      const msg = err instanceof Error ? err.message : 'Unable to connect to meteorological forecast service.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Search by city name using Geocoding API
  const handleSearchQuery = async (query: string) => {
    if (!query.trim()) return;
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        query.trim()
      )}&count=1&language=en&format=json`;

      const geoRes = await fetch(geoUrl);
      if (!geoRes.ok) {
        throw new Error(`Geocoding server error: ${geoRes.statusText}`);
      }

      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setErrorMessage(`No geographic coordinates found for "${query}". Please check the spelling or try another city.`);
        setIsLoading(false);
        return;
      }

      const matchedLoc: LocationResult = geoData.results[0];
      await fetchWeatherForLocation(matchedLoc);
    } catch (err: unknown) {
      console.error('Error during geocoding search:', err);
      const msg = err instanceof Error ? err.message : 'Failed to lookup geographic coordinates.';
      setErrorMessage(msg);
      setIsLoading(false);
    }
  };

  // Browser Geolocation
  const handleUseGeolocation = () => {
    if (!navigator.geolocation) {
      setErrorMessage('Geolocation is not supported by your current browser.');
      return;
    }

    setIsGeoLoading(true);
    setErrorMessage(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          // Attempt reverse geocoding via bigdatacloud free or open-meteo nearest
          const loc: LocationResult = {
            id: Math.random(),
            name: 'Current Location',
            latitude,
            longitude,
          };
          await fetchWeatherForLocation(loc);
        } catch (err) {
          console.error(err);
          setErrorMessage('Could not fetch weather for your exact coordinates.');
        } finally {
          setIsGeoLoading(false);
        }
      },
      (err) => {
        setIsGeoLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMessage('Location permission was denied. You can search any city by name using the search bar.');
        } else {
          setErrorMessage('Unable to retrieve your current location. Please enter a city name.');
        }
      },
      { timeout: 10000 }
    );
  };

  // Initialize with default location on first mount
  useEffect(() => {
    fetchWeatherForLocation(DEFAULT_LOCATION);
  }, [fetchWeatherForLocation]);

  // Compute Weather Intelligence recommendations based on selected day
  const selectedIndex = weatherData?.selectedIndex ?? 0;
  const selectedDay = weatherData?.daily[selectedIndex] || weatherData?.daily[0];
  const isSelectedToday = selectedIndex === 0;

  const intelligence =
    weatherData && selectedDay
      ? generateWeatherIntelligence(
          weatherData.current,
          selectedDay,
          isSelectedToday,
          tempUnit
        )
      : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white flex flex-col justify-between">
      {/* Top Atmospheric Header */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400">
              <CloudSun className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-white tracking-tight leading-tight">
                  Weather Intelligence
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase tracking-wider">
                  Live
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Precision meteorological metrics & automated activity planning
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MetricToggle unit={tempUnit} onToggle={handleToggleUnit} />
          </div>
        </div>
      </header>

      {/* Main App Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-8 flex-1 w-full">
        {/* Search Bar Section */}
        <section aria-label="Location search">
          <SearchBar
            onSelectLocation={fetchWeatherForLocation}
            onSearchQuery={handleSearchQuery}
            onUseGeolocation={handleUseGeolocation}
            isLoading={isLoading}
            isGeoLoading={isGeoLoading}
            recentSearches={recentSearches}
            onClearRecent={handleClearRecent}
          />
        </section>

        {/* Error Alert Display */}
        {errorMessage && (
          <section aria-label="Error alerts">
            <ErrorBanner
              message={errorMessage}
              onRetry={() => {
                if (weatherData?.location) {
                  fetchWeatherForLocation(weatherData.location);
                } else {
                  fetchWeatherForLocation(DEFAULT_LOCATION);
                }
              }}
            />
          </section>
        )}

        {/* Loading Skeleton */}
        {isLoading && !weatherData && (
          <section aria-label="Loading meteorological metrics">
            <LoadingSkeleton />
          </section>
        )}

        {/* Main Dashboard Views */}
        {weatherData && (
          <div className="space-y-8">
            {/* 1. Current Weather Showcase */}
            <section aria-label="Current weather conditions">
              <CurrentWeatherCard
                location={weatherData.location}
                current={weatherData.current}
                todayForecast={weatherData.daily[0]}
                tempUnit={tempUnit}
                lastUpdated={weatherData.lastUpdated}
                onRefresh={() => fetchWeatherForLocation(weatherData.location)}
                isLoading={isLoading}
              />
            </section>

            {/* 2. 7-Day Forecast Grid */}
            <section aria-label="7-day weather forecast">
              <ForecastSection
                forecast={weatherData.daily}
                selectedIndex={weatherData.selectedIndex}
                onSelectDay={(idx) =>
                  setWeatherData((prev) => (prev ? { ...prev, selectedIndex: idx } : null))
                }
                tempUnit={tempUnit}
              />
            </section>

            {/* 3. Planning Recommendations Engine */}
            {intelligence && selectedDay && (
              <section aria-label="Weather intelligence & recommendations">
                <PlanningEngine
                  intelligence={intelligence}
                  selectedDay={selectedDay}
                  isToday={isSelectedToday}
                  tempUnit={tempUnit}
                />
              </section>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 mt-12 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Open-Meteo High-Resolution Numerical Weather Modeling</span>
          </div>
          <div className="text-slate-400">
            Real-time conditions • 7-day outlook • Automated planning recommendations
          </div>
        </div>
      </footer>
    </div>
  );
}
