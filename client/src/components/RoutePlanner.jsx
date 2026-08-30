import React, { useState } from 'react';
import { Compass, Sun, Trees, BarChart3, LineChart as LineChartIcon, Truck, User } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

export default function RoutePlanner({ selectedCity, heatData }) {
  const [transportMode, setTransportMode] = useState('pedestrian');
  const tempF = heatData?.data?.temperature_f || 108.4;

  // Configuration Table by Transport Mode
  const modeConfigs = {
    pedestrian: {
      title: 'Pedestrian Walking & Crew Transit',
      standardOffset: 4.8,
      coolOffset: -4.4,
      canopyRatio: '68.5% Shaded Canopy',
      asphaltBuildup: '+8.2°F Human Solar Buildup',
      heatReductionPct: '34.6% Reduced Heat Load',
      distanceUnit: 'meters',
      exposureData: [
        { distance: '0m', StandardRoute: Math.round(tempF + 1.5), CoolRoute: Math.round(tempF - 2.0) },
        { distance: '200m', StandardRoute: Math.round(tempF + 3.8), CoolRoute: Math.round(tempF - 3.5) },
        { distance: '400m', StandardRoute: Math.round(tempF + 5.2), CoolRoute: Math.round(tempF - 4.4) },
        { distance: '600m', StandardRoute: Math.round(tempF + 6.1), CoolRoute: Math.round(tempF - 4.1) },
        { distance: '800m', StandardRoute: Math.round(tempF + 5.5), CoolRoute: Math.round(tempF - 4.8) },
        { distance: '1000m', StandardRoute: Math.round(tempF + 4.9), CoolRoute: Math.round(tempF - 4.2) },
      ],
      assetFocus: [
        { name: `Central Bus Transit Hub (${selectedCity})`, tempF: tempF + 4.8, status: 'Shade Canopy Needed', priority: 'High' },
        { name: `Pedestrian Crosswalk & Plaza Asphalt`, tempF: tempF + 3.2, status: 'High Pavement Radiation', priority: 'High' },
        { name: `Community Park Shaded Walking Path`, tempF: tempF - 4.1, status: 'Cool Refuge Corridor', priority: 'Low' }
      ]
    },
    logistics: {
      title: 'Logistics Freight & Delivery Fleet',
      standardOffset: 8.6,
      coolOffset: -6.8,
      canopyRatio: '52.0% Arterial Bypass',
      asphaltBuildup: '+12.4°F Freight Engine/Pavement Buildup',
      heatReductionPct: '42.8% Lower Cargo Heat Load',
      distanceUnit: 'kilometers',
      exposureData: [
        { distance: '0 km', StandardRoute: Math.round(tempF + 3.0), CoolRoute: Math.round(tempF - 3.0) },
        { distance: '2 km', StandardRoute: Math.round(tempF + 7.2), CoolRoute: Math.round(tempF - 5.5) },
        { distance: '4 km', StandardRoute: Math.round(tempF + 9.8), CoolRoute: Math.round(tempF - 6.8) },
        { distance: '6 km', StandardRoute: Math.round(tempF + 8.5), CoolRoute: Math.round(tempF - 6.2) },
        { distance: '8 km', StandardRoute: Math.round(tempF + 10.4), CoolRoute: Math.round(tempF - 7.1) },
        { distance: '10 km', StandardRoute: Math.round(tempF + 7.9), CoolRoute: Math.round(tempF - 6.0) },
      ],
      assetFocus: [
        { name: `Sky Harbor Freight Logistics Depot`, tempF: tempF + 7.8, status: 'Critical Cargo Protection', priority: 'Critical' },
        { name: `Interstate Asphalt Idling Corridor`, tempF: tempF + 9.2, status: 'High Fuel/Cooling Penalty', priority: 'Critical' },
        { name: `Shaded Industrial Bypass Route`, tempF: tempF - 5.8, status: 'Optimized Freight Path', priority: 'Low' }
      ]
    }
  };

  const activeConfig = modeConfigs[transportMode] || modeConfigs['pedestrian'];
  const standardExposureTemp = tempF + activeConfig.standardOffset;
  const coolExposureTemp = tempF + activeConfig.coolOffset;
  const heatReduction = (standardExposureTemp - coolExposureTemp).toFixed(1);

  return (
    <div className="bg-[#0F172A] border border-white/[0.08] rounded-2xl p-5 lg:p-6 shadow-2xl space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-white/[0.08] gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-50 flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-400" />
            Hyperlocal Cool-Route & Exposure Optimizer
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Optimizing Transit Exposure: <strong className="text-slate-200">{activeConfig.title}</strong>
          </p>
        </div>

        {/* Mode Selector Buttons */}
        <div className="flex items-center space-x-1.5 bg-[#080C14] p-1.5 rounded-xl border border-white/[0.08] text-xs">
          <button
            onClick={() => setTransportMode('pedestrian')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-semibold ${
              transportMode === 'pedestrian'
                ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Pedestrian / Crew</span>
          </button>
          <button
            onClick={() => setTransportMode('logistics')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition font-semibold ${
              transportMode === 'logistics'
                ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Logistics Freight</span>
          </button>
        </div>
      </div>

      {/* Exposure Comparison Cards (Updates Dynamically) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Standard High-Exposure Path */}
        <div className="bg-[#080C14] p-5 rounded-xl border border-red-500/20 space-y-4 relative overflow-hidden transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Sun className="w-4 h-4 text-red-500" /> Standard Unshaded Route
            </span>
            <span className="text-xs font-mono bg-red-500/10 text-red-400 px-2 py-0.5 rounded border border-red-500/20">
              High Heat Load
            </span>
          </div>

          <div>
            <span className="text-3xl font-extrabold text-slate-100 font-mono">{standardExposureTemp.toFixed(1)}°F</span>
            <span className="text-xs text-slate-400 block mt-1">Average Ambient Exposure ({transportMode})</span>
          </div>

          <div className="space-y-2 text-xs text-slate-300 border-t border-white/[0.08] pt-3 font-mono">
            <div className="flex justify-between">
              <span>Thermal Offset:</span>
              <span className="text-red-400">{activeConfig.asphaltBuildup}</span>
            </div>
            <div className="flex justify-between">
              <span>Route Canopy Ratio:</span>
              <span className="text-slate-400">4.2% (Unshaded)</span>
            </div>
          </div>
        </div>

        {/* FortyGuard Cool-Route Path */}
        <div className="bg-[#080C14] p-5 rounded-xl border border-emerald-500/20 space-y-4 relative overflow-hidden transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Trees className="w-4 h-4 text-emerald-400" /> FortyGuard Cool-Shade Route
            </span>
            <span className="text-xs font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">
              Optimized Route
            </span>
          </div>

          <div>
            <span className="text-3xl font-extrabold text-emerald-400 font-mono">{coolExposureTemp.toFixed(1)}°F</span>
            <span className="text-xs text-slate-400 block mt-1">Average Ambient Exposure ({transportMode})</span>
          </div>

          <div className="space-y-2 text-xs text-slate-300 border-t border-white/[0.08] pt-3 font-mono">
            <div className="flex justify-between">
              <span>Thermal Relief Offset:</span>
              <span className="text-emerald-400">-{heatReduction}°F Lower Temp</span>
            </div>
            <div className="flex justify-between">
              <span>Shaded Canopy Ratio:</span>
              <span className="text-emerald-400">{activeConfig.canopyRatio}</span>
            </div>
            <div className="flex justify-between">
              <span>Exposure Reduction:</span>
              <span className="text-emerald-400">{activeConfig.heatReductionPct}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Dynamic Visual Graph: Distance vs Thermal Exposure Curve */}
      <div className="bg-[#080C14] p-5 rounded-xl border border-white/[0.08] space-y-3 transition-all duration-300">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <LineChartIcon className="w-4 h-4 text-cyan-400" />
              Route Exposure Curve ({activeConfig.title})
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              Comparing cumulative heat load across transit distance ({activeConfig.distanceUnit}) in {selectedCity}
            </p>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
            -{heatReduction}°F Avg Relief
          </span>
        </div>

        <div className="h-64 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activeConfig.exposureData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="distance" stroke="#64748B" fontSize={11} fontFamily="JetBrains Mono" />
              <YAxis domain={['auto', 'auto']} stroke="#64748B" fontSize={11} fontFamily="JetBrains Mono" />
              <Tooltip
                contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px', fontFamily: 'Inter' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'JetBrains Mono', paddingTop: '8px' }} />
              <Line type="monotone" dataKey="StandardRoute" name="Standard Unshaded Route (°F)" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="CoolRoute" name="FortyGuard Cool Route (°F)" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dynamic Asset Heat Ranking */}
      <div className="bg-[#080C14] p-4 rounded-xl border border-white/[0.08] space-y-3">
        <h3 className="text-xs font-bold text-amber-400 font-mono uppercase tracking-wider flex items-center gap-2">
          <BarChart3 className="w-4 h-4" /> Mode Asset Audit ({transportMode})
        </h3>

        <div className="space-y-2">
          {activeConfig.assetFocus.map((asset, idx) => (
            <div key={idx} className="p-3 bg-[#0F172A] border border-white/[0.08] rounded-xl flex items-center justify-between text-xs">
              <div>
                <span className="font-semibold text-slate-100 block">{asset.name}</span>
                <span className="text-[11px] text-slate-400 font-mono">FortyGuard 20m² Temp: <strong className="text-orange-400">{asset.tempF.toFixed(1)}°F</strong></span>
              </div>
              <span className={`px-2.5 py-1 rounded font-mono text-[11px] font-medium ${
                asset.priority === 'Critical' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                asset.priority === 'High' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
              }`}>
                {asset.status}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
