import React from 'react';
import { TempUnit } from '../types';

interface MetricToggleProps {
  unit: TempUnit;
  onToggle: (unit: TempUnit) => void;
}

export const MetricToggle: React.FC<MetricToggleProps> = ({ unit, onToggle }) => {
  return (
    <div 
      id="temp-unit-toggle"
      className="flex items-center p-1 bg-slate-900 border border-slate-800 rounded-xl shadow-inner text-xs font-semibold"
    >
      <button
        type="button"
        id="unit-toggle-celsius"
        onClick={() => onToggle('C')}
        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
          unit === 'C'
            ? 'bg-blue-600 text-white shadow-sm font-bold'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        °C (Metric)
      </button>
      <button
        type="button"
        id="unit-toggle-fahrenheit"
        onClick={() => onToggle('F')}
        className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
          unit === 'F'
            ? 'bg-blue-600 text-white shadow-sm font-bold'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        °F (Imperial)
      </button>
    </div>
  );
};
