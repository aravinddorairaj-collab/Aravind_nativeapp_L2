import React from 'react';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Snowflake,
  Wind,
  Footprints,
  Bike,
  Utensils,
  Compass,
  Thermometer,
  Droplets,
  ShieldCheck,
  AlertTriangle,
  Info,
  CheckCircle2,
  Sparkles,
  LucideProps,
} from 'lucide-react';
import { getWeatherInfo } from '../utils/weatherCodes';

interface WeatherIconProps extends LucideProps {
  name?: string;
  code?: number;
  isDay?: boolean;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({
  name,
  code,
  isDay = true,
  className = 'w-6 h-6',
  ...props
}) => {
  let iconToUse = name;

  if (code !== undefined) {
    const info = getWeatherInfo(code);
    iconToUse = info.iconName;
  }

  // Adjust for nighttime if clear
  if (!isDay && (iconToUse === 'Sun' || iconToUse === 'CloudSun')) {
    iconToUse = iconToUse === 'Sun' ? 'Sun' : 'Cloud';
  }

  switch (iconToUse) {
    case 'Sun':
      return <Sun className={`${className} text-amber-400`} {...props} />;
    case 'CloudSun':
      return <CloudSun className={`${className} text-amber-300`} {...props} />;
    case 'Cloud':
      return <Cloud className={`${className} text-slate-300`} {...props} />;
    case 'CloudFog':
      return <CloudFog className={`${className} text-slate-400`} {...props} />;
    case 'CloudDrizzle':
      return <CloudDrizzle className={`${className} text-cyan-400`} {...props} />;
    case 'CloudRain':
      return <CloudRain className={`${className} text-blue-400`} {...props} />;
    case 'CloudSnow':
      return <CloudSnow className={`${className} text-sky-200`} {...props} />;
    case 'Snowflake':
      return <Snowflake className={`${className} text-cyan-200`} {...props} />;
    case 'CloudLightning':
      return <CloudLightning className={`${className} text-yellow-400`} {...props} />;
    case 'Wind':
      return <Wind className={`${className} text-teal-300`} {...props} />;
    case 'Footprints':
      return <Footprints className={className} {...props} />;
    case 'Bike':
      return <Bike className={className} {...props} />;
    case 'Utensils':
      return <Utensils className={className} {...props} />;
    case 'Compass':
      return <Compass className={className} {...props} />;
    case 'Thermometer':
      return <Thermometer className={className} {...props} />;
    case 'Droplets':
      return <Droplets className={className} {...props} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} {...props} />;
    case 'AlertTriangle':
      return <AlertTriangle className={className} {...props} />;
    case 'Info':
      return <Info className={className} {...props} />;
    case 'CheckCircle2':
      return <CheckCircle2 className={className} {...props} />;
    case 'Sparkles':
      return <Sparkles className={className} {...props} />;
    default:
      return <Cloud className={className} {...props} />;
  }
};
