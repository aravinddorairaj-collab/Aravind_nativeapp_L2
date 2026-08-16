import React from 'react';
import {
  Sparkles,
  ShieldAlert,
  Shirt,
  Compass,
  CheckCircle2,
  AlertTriangle,
  Info,
  Layers,
  Footprints,
  Sun,
  Umbrella,
  Wind,
  Glasses,
  HeartHandshake,
} from 'lucide-react';
import { WeatherIntelligence, DayForecast, TempUnit } from '../types';
import { WeatherIcon } from './WeatherIcon';

interface PlanningEngineProps {
  intelligence: WeatherIntelligence;
  selectedDay: DayForecast;
  isToday: boolean;
  tempUnit: TempUnit;
}

export const PlanningEngine: React.FC<PlanningEngineProps> = ({
  intelligence,
  selectedDay,
  isToday,
}) => {
  const { headline, summary, recommendations, activityRatings, outfitGuide, comfortIndex } = intelligence;

  return (
    <div id="planning-engine-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Weather Intelligence & Planning Recommendations
            </h2>
            <p className="text-xs text-slate-400">
              Actionable tips computed for{' '}
              <span className="text-blue-400 font-semibold">
                {isToday ? `Today (${selectedDay.formattedDate})` : `${selectedDay.dayName}, ${selectedDay.formattedDate}`}
              </span>
            </p>
          </div>
        </div>

        {/* Comfort Index Badge */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <span className="text-slate-400">Comfort Score:</span>
          <span className="font-bold text-emerald-400">{comfortIndex.score}/100</span>
          <span className="text-slate-500">|</span>
          <span className="font-medium text-slate-300">{comfortIndex.label}</span>
        </div>
      </div>

      {/* Daily Narrative Summary Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-slate-900/90 to-slate-900/60 border border-blue-900/40 shadow-md">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400 shrink-0 mt-0.5">
            <Info className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">{headline}</h3>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">{summary}</p>
          </div>
        </div>
      </div>

      {/* Grid: Actionable Tip Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((rec) => {
          const isAlert = rec.severity === 'alert';
          const isWarning = rec.severity === 'warning';
          const isPositive = rec.severity === 'positive';

          const cardBorder = isAlert
            ? 'border-red-500/50 bg-red-950/20'
            : isWarning
            ? 'border-amber-500/40 bg-amber-950/20'
            : isPositive
            ? 'border-emerald-500/40 bg-emerald-950/20'
            : 'border-slate-800 bg-slate-900/80';

          const badgeColor = isAlert
            ? 'bg-red-500/20 text-red-300 border-red-500/30'
            : isWarning
            ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
            : isPositive
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
            : 'bg-blue-500/20 text-blue-300 border-blue-500/30';

          return (
            <div
              key={rec.id}
              className={`p-5 rounded-2xl border ${cardBorder} shadow-sm transition-all hover:border-slate-700 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-slate-900/80 border border-slate-800 shadow-inner">
                      <WeatherIcon name={rec.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                      {rec.type}
                    </span>
                  </div>
                  {rec.badge && (
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badgeColor}`}
                    >
                      {rec.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white tracking-tight">{rec.title}</h3>
                <p className="text-xs md:text-sm text-slate-300 mt-1.5 leading-normal">
                  {rec.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-xs text-slate-400">
                {isPositive ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : isAlert ? (
                  <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                )}
                <span>Automated rule triggered for {selectedDay.dayName}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two Columns: Activity Suitability Matrix & Smart Outfit Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Activity Matrix */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-blue-400" />
              <h3 className="text-base font-bold text-white tracking-tight">
                Outdoor Activity Suitability
              </h3>
            </div>
            <span className="text-xs text-slate-400">Scores out of 10</span>
          </div>

          <div className="space-y-3">
            {activityRatings.map((act) => {
              const scoreColor =
                act.score >= 8
                  ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                  : act.score >= 6
                  ? 'text-blue-400 bg-blue-500/10 border-blue-500/20'
                  : act.score >= 4
                  ? 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                  : 'text-red-400 bg-red-500/10 border-red-500/20';

              const barFillColor =
                act.score >= 8
                  ? 'bg-emerald-400'
                  : act.score >= 6
                  ? 'bg-blue-400'
                  : act.score >= 4
                  ? 'bg-amber-400'
                  : 'bg-red-400';

              return (
                <div
                  key={act.activity}
                  className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/80 transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <WeatherIcon name={act.iconName} className="w-4 h-4 text-slate-300" />
                      <span className="text-sm font-semibold text-slate-100">{act.activity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${scoreColor}`}>
                        {act.label} ({act.score}/10)
                      </span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden mb-2">
                    <div
                      className={`h-full rounded-full ${barFillColor} transition-all duration-500`}
                      style={{ width: `${(act.score / 10) * 100}%` }}
                    />
                  </div>

                  <p className="text-xs text-slate-400">{act.reason}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Smart Outfit & Gear Guide */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-md space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shirt className="w-4 h-4 text-blue-400" />
              <h3 className="text-base font-bold text-white tracking-tight">Smart Outfit Planner</h3>
            </div>

            <div className="space-y-4">
              {/* Layers */}
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-400" /> Clothing Layers
                </div>
                <ul className="space-y-1.5">
                  {outfitGuide.layers.map((layer, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-slate-200 bg-slate-950/60 border border-slate-800/80 rounded-lg px-3 py-2 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      <span>{layer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Accessories */}
              {outfitGuide.accessories.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Glasses className="w-3.5 h-3.5 text-amber-400" /> Essential Accessories
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {outfitGuide.accessories.map((acc, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 font-medium"
                      >
                        {acc}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Footwear */}
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Footprints className="w-3.5 h-3.5 text-teal-400" /> Footwear Choice
                </div>
                <div className="text-xs text-slate-200 bg-slate-950/60 border border-slate-800/80 rounded-lg px-3 py-2">
                  {outfitGuide.footwear}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <HeartHandshake className="w-3.5 h-3.5 text-blue-400" /> Dynamic meteorological modeling
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
