import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2, X, Compass, History } from 'lucide-react';
import { LocationResult } from '../types';

interface SearchBarProps {
  onSelectLocation: (loc: LocationResult) => void;
  onSearchQuery: (query: string) => void;
  onUseGeolocation: () => void;
  isLoading: boolean;
  isGeoLoading: boolean;
  recentSearches: LocationResult[];
  onClearRecent: () => void;
}

const POPULAR_CITIES: Array<{ name: string; country: string; lat: number; lon: number; admin1?: string }> = [
  { name: 'London', country: 'United Kingdom', lat: 51.5085, lon: -0.1257 },
  { name: 'Tokyo', country: 'Japan', lat: 35.6895, lon: 139.6917 },
  { name: 'New York', country: 'United States', lat: 40.7143, lon: -74.006, admin1: 'New York' },
  { name: 'Paris', country: 'France', lat: 48.8534, lon: 2.3488 },
  { name: 'Singapore', country: 'Singapore', lat: 1.2897, lon: 103.8501 },
  { name: 'Sydney', country: 'Australia', lat: -33.8678, lon: 151.2073, admin1: 'New South Wales' },
  { name: 'San Francisco', country: 'United States', lat: 37.7749, lon: -122.4194, admin1: 'California' },
];

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectLocation,
  onSearchQuery,
  onUseGeolocation,
  isLoading,
  isGeoLoading,
  recentSearches,
  onClearRecent,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<LocationResult[]>([]);
  const [isSearchingSuggestions, setIsSearchingSuggestions] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounced auto-complete query to Open-Meteo Geocoding API
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setSuggestions([]);
      setIsSearchingSuggestions(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearchingSuggestions(true);
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            query.trim()
          )}&count=5&language=en&format=json`
        );
        if (response.ok) {
          const data = await response.json();
          if (data.results && Array.isArray(data.results)) {
            setSuggestions(data.results);
            setShowDropdown(true);
          } else {
            setSuggestions([]);
          }
        }
      } catch (err) {
        console.error('Error fetching suggestions:', err);
      } finally {
        setIsSearchingSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setShowDropdown(false);
    onSearchQuery(query.trim());
  };

  const handleSelect = (loc: LocationResult) => {
    setQuery(`${loc.name}${loc.country ? `, ${loc.country}` : ''}`);
    setShowDropdown(false);
    onSelectLocation(loc);
  };

  return (
    <div className="w-full relative z-30" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="relative flex-1 group">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-400 transition-colors">
            <Search className="w-5 h-5" />
          </div>
          <input
            ref={inputRef}
            type="text"
            id="city-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              if (suggestions.length > 0 || recentSearches.length > 0) {
                setShowDropdown(true);
              }
            }}
            placeholder="Search any global city (e.g. Tokyo, London, Seattle, Berlin)..."
            aria-label="City search input"
            className="w-full pl-11 pr-10 py-3.5 bg-slate-900/90 hover:bg-slate-900 focus:bg-slate-900 border border-slate-700/70 focus:border-blue-500 rounded-xl text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm md:text-base font-medium shadow-inner transition-all duration-200"
          />
          {query && (
            <button
              type="button"
              id="clear-search-btn"
              onClick={() => {
                setQuery('');
                setSuggestions([]);
                setShowDropdown(false);
                inputRef.current?.focus();
              }}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors"
              aria-label="Clear input"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search Button */}
        <button
          type="submit"
          id="search-submit-btn"
          disabled={isLoading || !query.trim()}
          className="px-5 py-3.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-sm md:text-base shadow-md hover:shadow-blue-500/20 flex items-center gap-2 transition-all shrink-0 cursor-pointer"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">Search</span>
        </button>

        {/* Geolocation Button */}
        <button
          type="button"
          id="use-my-location-btn"
          onClick={onUseGeolocation}
          disabled={isGeoLoading || isLoading}
          title="Use My Current Location"
          className="p-3.5 bg-slate-800/90 hover:bg-slate-700 active:bg-slate-800 border border-slate-700/70 text-slate-200 hover:text-blue-400 rounded-xl shadow-sm transition-all shrink-0 cursor-pointer disabled:opacity-50"
          aria-label="Use current location"
        >
          {isGeoLoading ? (
            <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
          ) : (
            <Compass className="w-5 h-5" />
          )}
        </button>
      </form>

      {/* Autocomplete & Suggestions Dropdown */}
      {showDropdown && (suggestions.length > 0 || (query.length === 0 && recentSearches.length > 0)) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/98 backdrop-blur-md border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50 divide-y divide-slate-800/80">
          {/* Autocomplete results */}
          {suggestions.length > 0 && (
            <div className="py-2">
              <div className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>Matching Locations</span>
                {isSearchingSuggestions && <Loader2 className="w-3 h-3 animate-spin text-blue-400" />}
              </div>
              {suggestions.map((item) => (
                <button
                  key={`${item.id}-${item.latitude}-${item.longitude}`}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="w-full px-4 py-2.5 flex items-center gap-3 text-left hover:bg-slate-800/80 transition-colors text-slate-200 hover:text-white group cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="truncate">
                    <span className="font-medium text-slate-100">{item.name}</span>
                    <span className="text-xs text-slate-400 ml-2">
                      {[item.admin1, item.country].filter(Boolean).join(', ')}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Recent searches */}
          {query.length === 0 && recentSearches.length > 0 && (
            <div className="py-2">
              <div className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <History className="w-3 h-3" /> Recent Searches
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClearRecent();
                  }}
                  className="text-[11px] text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
                >
                  Clear
                </button>
              </div>
              {recentSearches.slice(0, 4).map((item) => (
                <button
                  key={`recent-${item.name}-${item.latitude}`}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="w-full px-4 py-2 flex items-center gap-3 text-left hover:bg-slate-800/70 transition-colors text-slate-200 hover:text-white cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="text-sm font-normal text-slate-200">
                    {item.name}
                    {item.country ? `, ${item.country}` : ''}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Quick City Presets */}
      <div className="flex items-center gap-1.5 mt-3 overflow-x-auto pb-1 no-scrollbar text-xs">
        <span className="text-slate-400 font-medium whitespace-nowrap pl-1 pr-1 flex items-center gap-1">
          Popular:
        </span>
        {POPULAR_CITIES.map((city) => (
          <button
            key={city.name}
            type="button"
            onClick={() =>
              onSelectLocation({
                id: Math.random(),
                name: city.name,
                country: city.country,
                latitude: city.lat,
                longitude: city.lon,
                admin1: city.admin1,
              })
            }
            className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700/60 hover:border-slate-600 text-slate-300 hover:text-white whitespace-nowrap transition-colors cursor-pointer"
          >
            {city.name}
          </button>
        ))}
      </div>
    </div>
  );
};
