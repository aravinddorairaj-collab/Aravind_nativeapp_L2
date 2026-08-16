import { 
  CurrentWeatherRaw, 
  DayForecast, 
  WeatherIntelligence, 
  RecommendationItem, 
  ActivityRating, 
  TempUnit 
} from '../types';

export interface WeatherCodeInfo {
  code: number;
  label: string;
  description: string;
  iconName: 'Sun' | 'CloudSun' | 'Cloud' | 'CloudFog' | 'CloudDrizzle' | 'CloudRain' | 'CloudSnow' | 'CloudLightning' | 'Snowflake' | 'Wind';
  category: 'clear' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'thunderstorm';
  isPrecipitation: boolean;
  isSevere: boolean;
}

export const WEATHER_CODES: Record<number, WeatherCodeInfo> = {
  0: {
    code: 0,
    label: 'Clear Sky',
    description: 'Clear blue skies with maximum sunshine',
    iconName: 'Sun',
    category: 'clear',
    isPrecipitation: false,
    isSevere: false,
  },
  1: {
    code: 1,
    label: 'Mainly Clear',
    description: 'Mostly clear with occasional thin clouds',
    iconName: 'CloudSun',
    category: 'clear',
    isPrecipitation: false,
    isSevere: false,
  },
  2: {
    code: 2,
    label: 'Partly Cloudy',
    description: 'Scattered cloud cover with sunny intervals',
    iconName: 'CloudSun',
    category: 'cloudy',
    isPrecipitation: false,
    isSevere: false,
  },
  3: {
    code: 3,
    label: 'Overcast',
    description: 'Dense, continuous cloud cover',
    iconName: 'Cloud',
    category: 'cloudy',
    isPrecipitation: false,
    isSevere: false,
  },
  45: {
    code: 45,
    label: 'Foggy',
    description: 'Low visibility due to ground-level fog',
    iconName: 'CloudFog',
    category: 'fog',
    isPrecipitation: false,
    isSevere: false,
  },
  48: {
    code: 48,
    label: 'Rime Fog',
    description: 'Freezing fog forming frost on surfaces',
    iconName: 'CloudFog',
    category: 'fog',
    isPrecipitation: false,
    isSevere: false,
  },
  51: {
    code: 51,
    label: 'Light Drizzle',
    description: 'Fine, sporadic light water drops',
    iconName: 'CloudDrizzle',
    category: 'drizzle',
    isPrecipitation: true,
    isSevere: false,
  },
  53: {
    code: 53,
    label: 'Moderate Drizzle',
    description: 'Continuous misty drizzle',
    iconName: 'CloudDrizzle',
    category: 'drizzle',
    isPrecipitation: true,
    isSevere: false,
  },
  55: {
    code: 55,
    label: 'Dense Drizzle',
    description: 'Heavy drizzle reducing visibility',
    iconName: 'CloudDrizzle',
    category: 'drizzle',
    isPrecipitation: true,
    isSevere: false,
  },
  56: {
    code: 56,
    label: 'Light Freezing Drizzle',
    description: 'Freezing drizzle causing slippery paths',
    iconName: 'Snowflake',
    category: 'drizzle',
    isPrecipitation: true,
    isSevere: true,
  },
  57: {
    code: 57,
    label: 'Dense Freezing Drizzle',
    description: 'Heavy freezing drizzle causing icy glaze',
    iconName: 'Snowflake',
    category: 'drizzle',
    isPrecipitation: true,
    isSevere: true,
  },
  61: {
    code: 61,
    label: 'Slight Rain',
    description: 'Gentle, intermittent rain showers',
    iconName: 'CloudRain',
    category: 'rain',
    isPrecipitation: true,
    isSevere: false,
  },
  63: {
    code: 63,
    label: 'Moderate Rain',
    description: 'Steady, continuous rainfall',
    iconName: 'CloudRain',
    category: 'rain',
    isPrecipitation: true,
    isSevere: false,
  },
  65: {
    code: 65,
    label: 'Heavy Rain',
    description: 'Intense, heavy downpour with puddling',
    iconName: 'CloudRain',
    category: 'rain',
    isPrecipitation: true,
    isSevere: true,
  },
  66: {
    code: 66,
    label: 'Freezing Rain',
    description: 'Sub-zero rain forming immediate black ice',
    iconName: 'Snowflake',
    category: 'rain',
    isPrecipitation: true,
    isSevere: true,
  },
  67: {
    code: 67,
    label: 'Heavy Freezing Rain',
    description: 'Hazardous freezing rain forming thick ice',
    iconName: 'Snowflake',
    category: 'rain',
    isPrecipitation: true,
    isSevere: true,
  },
  71: {
    code: 71,
    label: 'Slight Snow',
    description: 'Light flurries of falling snowflakes',
    iconName: 'CloudSnow',
    category: 'snow',
    isPrecipitation: true,
    isSevere: false,
  },
  73: {
    code: 73,
    label: 'Moderate Snow',
    description: 'Steady snowfall accumulating on roads',
    iconName: 'CloudSnow',
    category: 'snow',
    isPrecipitation: true,
    isSevere: false,
  },
  75: {
    code: 75,
    label: 'Heavy Snow',
    description: 'Heavy snowfall with reduced visibility',
    iconName: 'CloudSnow',
    category: 'snow',
    isPrecipitation: true,
    isSevere: true,
  },
  77: {
    code: 77,
    label: 'Snow Grains',
    description: 'Frozen tiny white opaque grains',
    iconName: 'Snowflake',
    category: 'snow',
    isPrecipitation: true,
    isSevere: false,
  },
  80: {
    code: 80,
    label: 'Passing Showers',
    description: 'Brief, passing rain showers with sunny breaks',
    iconName: 'CloudRain',
    category: 'rain',
    isPrecipitation: true,
    isSevere: false,
  },
  81: {
    code: 81,
    label: 'Moderate Showers',
    description: 'Frequent bursts of rain showers',
    iconName: 'CloudRain',
    category: 'rain',
    isPrecipitation: true,
    isSevere: false,
  },
  82: {
    code: 82,
    label: 'Violent Showers',
    description: 'Torrential downpours and localized flooding risks',
    iconName: 'CloudRain',
    category: 'rain',
    isPrecipitation: true,
    isSevere: true,
  },
  85: {
    code: 85,
    label: 'Light Snow Showers',
    description: 'Intermittent snow showers with gusty wind',
    iconName: 'CloudSnow',
    category: 'snow',
    isPrecipitation: true,
    isSevere: false,
  },
  86: {
    code: 86,
    label: 'Heavy Snow Showers',
    description: 'Blizzard-like sudden bursts of snow',
    iconName: 'CloudSnow',
    category: 'snow',
    isPrecipitation: true,
    isSevere: true,
  },
  95: {
    code: 95,
    label: 'Thunderstorm',
    description: 'Active lightning, thunder and convective rain',
    iconName: 'CloudLightning',
    category: 'thunderstorm',
    isPrecipitation: true,
    isSevere: true,
  },
  96: {
    code: 96,
    label: 'Thunderstorm with Hail',
    description: 'Thunderstorm accompanied by small ice pellets',
    iconName: 'CloudLightning',
    category: 'thunderstorm',
    isPrecipitation: true,
    isSevere: true,
  },
  99: {
    code: 99,
    label: 'Severe Thunderstorm',
    description: 'Violent thunderstorm with damaging wind & heavy hail',
    iconName: 'CloudLightning',
    category: 'thunderstorm',
    isPrecipitation: true,
    isSevere: true,
  },
};

export function getWeatherInfo(code: number): WeatherCodeInfo {
  return (
    WEATHER_CODES[code] || {
      code,
      label: 'Variable Conditions',
      description: 'Scattered meteorological conditions',
      iconName: 'Cloud',
      category: 'cloudy',
      isPrecipitation: false,
      isSevere: false,
    }
  );
}

export function convertTemp(celsius: number, unit: TempUnit): number {
  if (unit === 'F') {
    return Math.round((celsius * 9) / 5 + 32);
  }
  return Math.round(celsius);
}

export function convertWind(kmh: number, unit: TempUnit): { value: number; unit: string } {
  if (unit === 'F') {
    return {
      value: Math.round(kmh * 0.621371),
      unit: 'mph',
    };
  }
  return {
    value: Math.round(kmh),
    unit: 'km/h',
  };
}

export function formatDayDate(dateStr: string): { dayName: string; formattedDate: string } {
  try {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const d = new Date(year, month, day);
      
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      const formattedDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      return { dayName, formattedDate };
    }
  } catch {
    // fallback
  }
  return { dayName: dateStr, formattedDate: dateStr };
}

/**
 * Intelligent Weather & Planning Recommendations Engine
 * Computes actionable advice, activity scores, outfit advice and safety alerts
 */
export function generateWeatherIntelligence(
  current: CurrentWeatherRaw,
  selectedDay: DayForecast,
  isToday: boolean,
  tempUnit: TempUnit
): WeatherIntelligence {
  const codeInfo = getWeatherInfo(selectedDay.weatherCode);
  const maxTemp = selectedDay.tempMax;
  const minTemp = selectedDay.tempMin;
  const avgTemp = (maxTemp + minTemp) / 2;
  const wind = isToday ? current.wind_speed_10m : selectedDay.windSpeedMax;
  const humidity = isToday ? current.relative_humidity_2m : 60;
  const precip = selectedDay.precipitationSum;
  const uv = selectedDay.uvIndexMax || (codeInfo.category === 'clear' ? 7 : 3);

  const recommendations: RecommendationItem[] = [];

  // 1. Precipitation & Umbrella Intelligence
  if (codeInfo.isPrecipitation || precip > 1.0) {
    if (codeInfo.category === 'snow' || minTemp <= 0) {
      recommendations.push({
        id: 'snow-gear',
        type: 'gear',
        severity: codeInfo.isSevere ? 'alert' : 'warning',
        title: 'Snow Boots & Thermal Gear',
        description: 'Snowfall expected. Wear insulated waterproof footwear with traction and warm gloves.',
        iconName: 'Snowflake',
        badge: 'Winter Advisory',
      });
    } else if (codeInfo.category === 'thunderstorm') {
      recommendations.push({
        id: 'storm-safety',
        type: 'safety',
        severity: 'alert',
        title: 'Lightning & Storm Warning',
        description: 'Active thunderstorms predicted. Seek indoor shelter during lightning bursts and avoid open fields.',
        iconName: 'CloudLightning',
        badge: 'Storm Alert',
      });
    } else {
      recommendations.push({
        id: 'umbrella',
        type: 'gear',
        severity: precip > 10 || codeInfo.code >= 63 ? 'warning' : 'info',
        title: 'Carry a Sturdy Umbrella',
        description: `Rain likely (${precip > 0 ? `${precip.toFixed(1)}mm` : 'showers'}). A windproof umbrella and water-resistant outer shell are recommended.`,
        iconName: 'CloudRain',
        badge: 'Rain Guard',
      });
    }
  } else {
    recommendations.push({
      id: 'dry-clear',
      type: 'gear',
      severity: 'positive',
      title: 'No Umbrella Required',
      description: 'Zero significant rainfall expected throughout the day. Optimal dry conditions.',
      iconName: 'Sun',
      badge: 'Dry Day',
    });
  }

  // 2. Solar & UV / Hydration Intelligence
  if (uv >= 6 || (codeInfo.category === 'clear' && maxTemp >= 24)) {
    recommendations.push({
      id: 'uv-sun',
      type: 'safety',
      severity: uv >= 8 ? 'alert' : 'warning',
      title: uv >= 8 ? 'High UV Alert (SPF 50+)' : 'Sun Protection Recommended',
      description: `UV index peak is ${uv.toFixed(1)}. Apply broad-spectrum sunscreen, wear UV400 sunglasses, and stay hydrated with electrolytes.`,
      iconName: 'Sun',
      badge: `UV Index: ${uv.toFixed(0)}`,
    });
  } else if (maxTemp >= 28) {
    recommendations.push({
      id: 'heat-hydration',
      type: 'comfort',
      severity: 'warning',
      title: 'Elevated Heat & Hydration',
      description: `Peak temperature reaching ${convertTemp(maxTemp, tempUnit)}°${tempUnit}. Drink water frequently and schedule strenuous tasks before midday.`,
      iconName: 'Sun',
      badge: 'Heat Watch',
    });
  }

  // 3. Temperature & Layering Intelligence
  if (maxTemp < 5) {
    recommendations.push({
      id: 'cold-layering',
      type: 'comfort',
      severity: 'warning',
      title: 'Heavy Winter Insulation',
      description: `Chilly conditions (low of ${convertTemp(minTemp, tempUnit)}°${tempUnit}). Wear a heavy down parka, thermal base layers, and a beanie.`,
      iconName: 'Snowflake',
      badge: 'Cold Climate',
    });
  } else if (maxTemp < 15) {
    recommendations.push({
      id: 'mild-layering',
      type: 'comfort',
      severity: 'info',
      title: 'Medium Layering Needed',
      description: 'Crisp air throughout the day. A mid-weight jacket, fleece sweater, or windbreaker is ideal.',
      iconName: 'Cloud',
      badge: 'Layer Up',
    });
  } else if (maxTemp >= 15 && maxTemp <= 25 && !codeInfo.isPrecipitation) {
    recommendations.push({
      id: 'ideal-climate',
      type: 'comfort',
      severity: 'positive',
      title: 'Pleasant & Mild Weather',
      description: 'Comfortable ambient temperature. Breathable single-layer clothing or light cardigan is optimal.',
      iconName: 'Sun',
      badge: 'Prime Comfort',
    });
  }

  // 4. Wind Intelligence
  if (wind >= 35) {
    recommendations.push({
      id: 'wind-gale',
      type: 'safety',
      severity: wind >= 50 ? 'alert' : 'warning',
      title: 'High Wind Advisory',
      description: `Gusts up to ${convertWind(wind, tempUnit).value} ${convertWind(wind, tempUnit).unit}. Secure loose outdoor objects and exercise caution on cycling routes.`,
      iconName: 'Wind',
      badge: 'Gusty',
    });
  }

  // Activity Suitability Matrix Calculation
  // 1. Running & Jogging
  let runScore = 8;
  let runReason = 'Great ambient conditions for a run.';
  if (codeInfo.isPrecipitation) {
    runScore -= 3;
    runReason = 'Slippery paths and wet surfaces.';
  }
  if (maxTemp > 28) {
    runScore -= 3;
    runReason = 'Warm temperatures; run in early morning.';
  } else if (maxTemp < 2) {
    runScore -= 2;
    runReason = 'Cold air; wear thermal compression.';
  }
  if (wind > 30) {
    runScore -= 2;
    runReason = 'Strong headwinds expected.';
  }
  runScore = Math.max(1, Math.min(10, runScore));

  // 2. Cycling & Commuting
  let cycleScore = 9;
  let cycleReason = 'Clear visibility and manageable road friction.';
  if (codeInfo.isSevere || codeInfo.category === 'thunderstorm') {
    cycleScore = 2;
    cycleReason = 'Severe weather hazard on two wheels.';
  } else if (codeInfo.isPrecipitation) {
    cycleScore -= 4;
    cycleReason = 'Reduced traction and braking distance.';
  }
  if (wind > 35) {
    cycleScore -= 3;
    cycleReason = 'Strong crosswinds risk instability.';
  }
  cycleScore = Math.max(1, Math.min(10, cycleScore));

  // 3. Outdoor Dining & Patio
  let patioScore = 8;
  let patioReason = 'Comfortable setting for open-air seating.';
  if (codeInfo.isPrecipitation || precip > 0.5) {
    patioScore = 1;
    patioReason = 'Precipitation will disrupt open seating.';
  } else if (maxTemp < 14) {
    patioScore -= 4;
    patioReason = 'Chilly outdoors; seek heated patios.';
  } else if (maxTemp > 32) {
    patioScore -= 3;
    patioReason = 'Intense heat; opt for shaded spots.';
  }
  if (wind > 25) {
    patioScore -= 2;
    patioReason = 'Breezy winds may disrupt dining.';
  }
  patioScore = Math.max(1, Math.min(10, patioScore));

  // 4. Sightseeing & Walking
  let walkScore = 9;
  let walkReason = 'Excellent conditions for strolling & exploring.';
  if (codeInfo.isPrecipitation) {
    walkScore -= 3;
    walkReason = 'Take an umbrella and water-resistant shoes.';
  }
  if (maxTemp > 30) {
    walkScore -= 2;
    walkReason = 'Stay hydrated and seek shade periodically.';
  }
  walkScore = Math.max(1, Math.min(10, walkScore));

  const getScoreLabel = (score: number): ActivityRating['label'] => {
    if (score >= 8) return 'Ideal';
    if (score >= 6) return 'Good';
    if (score >= 4) return 'Moderate';
    if (score >= 2) return 'Challenging';
    return 'Avoid';
  };

  const activityRatings: ActivityRating[] = [
    {
      activity: 'Running & Cardio',
      score: runScore,
      label: getScoreLabel(runScore),
      reason: runReason,
      iconName: 'Footprints',
    },
    {
      activity: 'Cycling & Scooting',
      score: cycleScore,
      label: getScoreLabel(cycleScore),
      reason: cycleReason,
      iconName: 'Bike',
    },
    {
      activity: 'Outdoor Dining',
      score: patioScore,
      label: getScoreLabel(patioScore),
      reason: patioReason,
      iconName: 'Utensils',
    },
    {
      activity: 'Walking & Commuting',
      score: walkScore,
      label: getScoreLabel(walkScore),
      reason: walkReason,
      iconName: 'Compass',
    },
  ];

  // Outfit Guide Generation
  const layers: string[] = [];
  const accessories: string[] = [];
  let footwear = 'Casual sneakers or comfortable walking shoes';

  if (maxTemp < 5) {
    layers.push('Thermal base layer (merino/synthetic)');
    layers.push('Fleece or insulated mid-layer');
    layers.push('Wind & water-resistant heavy winter coat');
    accessories.push('Thermal gloves', 'Wool beanie', 'Insulated scarf');
    footwear = 'Insulated waterproof winter boots with grip';
  } else if (maxTemp < 15) {
    layers.push('Breathable t-shirt or long-sleeve shirt');
    layers.push('Mid-weight bomber, trench, or utility jacket');
    if (minTemp < 8) accessories.push('Light scarf or neck warmer');
    if (codeInfo.isPrecipitation) accessories.push('Waterproof umbrella');
  } else if (maxTemp <= 25) {
    layers.push('Comfortable cotton / linen t-shirt or button-down');
    layers.push('Light cardigan or denim jacket for evening');
    if (uv >= 5) accessories.push('UV sunglasses', 'Sun hat');
    if (codeInfo.isPrecipitation) accessories.push('Compact umbrella');
  } else {
    layers.push('Lightweight, loose-fitting, breathable fabrics');
    layers.push('Moisture-wicking garments');
    accessories.push('Polarized sunglasses', 'Wide-brim sun hat', 'High-SPF Sunscreen');
    footwear = 'Breathable lightweight sneakers or sandals';
  }

  if (codeInfo.isPrecipitation && maxTemp >= 5) {
    footwear = 'Water-resistant sneakers or treated leather footwear';
  }

  // Comfort Index (0-100)
  let comfortScore = 85;
  if (Math.abs(avgTemp - 21) > 5) comfortScore -= Math.abs(avgTemp - 21) * 2;
  if (humidity > 70) comfortScore -= (humidity - 70) * 0.5;
  if (codeInfo.isPrecipitation) comfortScore -= 15;
  if (wind > 30) comfortScore -= 10;
  comfortScore = Math.max(15, Math.min(98, Math.round(comfortScore)));

  let comfortLabel = 'Optimal Ambient Balance';
  let comfortDesc = 'High thermodynamic comfort with pleasant airflow.';
  if (comfortScore < 40) {
    comfortLabel = 'Harsh Conditions';
    comfortDesc = 'Significant weather factors requiring proper preparation.';
  } else if (comfortScore < 65) {
    comfortLabel = 'Moderate Comfort';
    comfortDesc = 'Noticeable weather factors like chill, heat, or moisture.';
  }

  // Smart Headline & Summary
  const headline = codeInfo.isSevere
    ? `Caution: ${codeInfo.label} Expected`
    : codeInfo.isPrecipitation
    ? `Wet Conditions Ahead: Keep Rain Gear Ready`
    : maxTemp >= 26
    ? `Warm & Sunny: High Solar Exposure`
    : maxTemp <= 5
    ? `Freezing Temperatures: Bundle Up Warmly`
    : `Favorable Weather: Great for Outdoor Activities`;

  const summary = isToday
    ? `Current conditions in this area are ${codeInfo.label.toLowerCase()} at ${convertTemp(current.temperature_2m, tempUnit)}°${tempUnit} with ${Math.round(current.relative_humidity_2m)}% humidity and winds around ${convertWind(current.wind_speed_10m, tempUnit).value} ${convertWind(current.wind_speed_10m, tempUnit).unit}. Today's range spans ${convertTemp(minTemp, tempUnit)}° to ${convertTemp(maxTemp, tempUnit)}°.`
    : `Forecast for ${selectedDay.dayName} (${selectedDay.formattedDate}) shows ${codeInfo.label.toLowerCase()} conditions with temperatures peaking at ${convertTemp(maxTemp, tempUnit)}°${tempUnit} and dipping to ${convertTemp(minTemp, tempUnit)}°${tempUnit}. Expected precipitation sum is ${selectedDay.precipitationSum.toFixed(1)}mm.`;

  return {
    headline,
    summary,
    recommendations,
    activityRatings,
    outfitGuide: {
      layers,
      accessories,
      footwear,
    },
    comfortIndex: {
      score: comfortScore,
      label: comfortLabel,
      description: comfortDesc,
    },
  };
}
