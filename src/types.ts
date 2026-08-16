export interface LocationResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  country_code?: string;
  admin1?: string;
  timezone?: string;
}

export interface GeocodingResponse {
  results?: LocationResult[];
  generationtime_ms?: number;
}

export interface CurrentWeatherRaw {
  time: string;
  interval?: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  weather_code: number;
  wind_speed_10m: number;
  apparent_temperature?: number;
  precipitation?: number;
  is_day?: number;
}

export interface DailyForecastRaw {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_sum?: number[];
  wind_speed_10m_max?: number[];
  uv_index_max?: number[];
}

export interface OpenMeteoForecastResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current: CurrentWeatherRaw;
  daily: DailyForecastRaw;
}

export interface DayForecast {
  date: string;
  dayName: string;
  formattedDate: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationSum: number;
  windSpeedMax: number;
  uvIndexMax: number;
}

export type SeverityLevel = 'positive' | 'info' | 'warning' | 'alert';

export interface RecommendationItem {
  id: string;
  type: 'gear' | 'safety' | 'comfort' | 'activity';
  severity: SeverityLevel;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface ActivityRating {
  activity: string;
  score: number; // 1-10
  label: 'Ideal' | 'Good' | 'Moderate' | 'Challenging' | 'Avoid';
  reason: string;
  iconName: string;
}

export interface WeatherIntelligence {
  headline: string;
  summary: string;
  recommendations: RecommendationItem[];
  activityRatings: ActivityRating[];
  outfitGuide: {
    layers: string[];
    accessories: string[];
    footwear: string;
  };
  comfortIndex: {
    score: number; // 0 - 100
    label: string;
    description: string;
  };
}

export interface WeatherDataState {
  location: LocationResult;
  current: CurrentWeatherRaw;
  daily: DayForecast[];
  selectedIndex: number; // index of the day selected (0 is today)
  lastUpdated: string;
}

export type TempUnit = 'C' | 'F';
export type WindUnit = 'km/h' | 'mph';
