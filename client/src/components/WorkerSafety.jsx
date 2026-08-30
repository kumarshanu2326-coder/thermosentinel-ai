import React, { useState } from 'react';
import { HardHat, Droplets, Clock, AlertTriangle, Activity, CheckCircle, Info, Thermometer, Flame, ShieldAlert, Waves } from 'lucide-react';

export default function WorkerSafety({ selectedCity, heatData }) {
  const [workWorkload, setWorkWorkload] = useState('Heavy');
  const tempF = heatData?.data?.temperature_f || 108.4;
  const humidity = heatData?.data?.humidity_pct || 18;
  const asphaltOffset = heatData?.data?.asphalt_radiation_f || 8.5;

  const workloadProfiles = {
    'Light': {
      title: 'Light (Equipment Operation)',
      metabolicOffset: 0.0,
      workMinutes: 50,
      restMinutes: 10,
      hydrationLitres: 0.75,
      riskCategory: 'Category II (Moderate Risk)',
      riskColor: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
    },
    'Moderate': {
      title: 'Moderate (Paving / Concrete)',
      metabolicOffset: 3.5,
      workMinutes: 40,
      restMinutes: 20,
      hydrationLitres: 1.00,
      riskCategory: 'Category III (High Stress)',
      riskColor: 'text-orange-400 bg-orange-500/10 border-orange-500/20'
    },
    'Heavy': {
      title: 'Heavy (Manual Framing / Steel)',
      metabolicOffset: 7.0,
      workMinutes: 30,
      restMinutes: 30,
      hydrationLitres: 1.25,
      riskCategory: 'Category IV (Severe Risk)',
      riskColor: 'text-red-400 bg-red-500/10 border-red-500/20'
    },
    'Extreme': {
      title: 'Extreme (Roofing / Asphalt)',
      metabolicOffset: 11.5,
      workMinutes: 15,
      restMinutes: 45,
      hydrationLitres: 1.50,
      riskCategory: 'Category V (Extreme Hazard)',
      riskColor: 'text-red-500 bg-red-500/20 border-red-500/30'
    }
  };

  const activeProfile = workloadProfiles[workWorkload] || workloadProfiles['Heavy'];
  const baseWbgt = (tempF * 0.65) + (humidity * 0.15) + (asphaltOffset * 0.75) + 10;
  const effectiveWbgt = baseWbgt + activeProfile.metabolicOffset;

  return (
    <div className="bg-[#0F172A] border border-white/[0.08] rounded-2xl p-5 lg:p-6 shadow-2xl space-y-6 font-sans">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-white/[0.08] gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-50 flex items-center gap-2">
            <HardHat className="w-5 h-5 text-amber-400" />
            Workforce Heat Safety & OSHA Thermal Risk Engine
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Dynamic WBGT Index & Shift Schedule Calculations Based on Workload Intensity
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-[#080C14] px-3 py-1.5 rounded-xl border border-white/[0.08] text-xs font-mono">
          <Activity className="w-4 h-4 text-orange-400" />
          <span>Location: <strong className="text-slate-100">{selectedCity}</strong></span>
        </div>
      </div>

      {/* Primary Thermal Metrics Grid with Animated Micro-Visualizers */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Param 1: Ambient Air Temp */}
        <div className="bg-[#080C14] p-4 rounded-xl border border-white/[0.08] relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 block font-medium">40Guard 2m Ambient Temp</span>
            <div className="p-1.5 bg-orange-500/10 rounded-lg text-orange-400 border border-orange-500/20 group-hover:scale-110 transition">
              <Thermometer className="w-4 h-4 text-orange-400 animate-pulse" />
            </div>
          </div>
          <span className="text-2xl font-extrabold text-slate-100 mt-2 block font-mono">{tempF}°F</span>
          
          {/* Animated Progress Gauge Bar */}
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2.5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: `${Math.min(100, (tempF / 120) * 100)}%` }}></div>
          </div>
          <span className="text-[10px] text-slate-500 font-mono mt-1.5 block">20m² Spatial Resolution</span>
        </div>

        {/* Param 2: Asphalt Heat Offset */}
        <div className="bg-[#080C14] p-4 rounded-xl border border-white/[0.08] relative overflow-hidden group">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 block font-medium">Asphalt Heat Offset</span>
            <div className="p-1.5 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/20 group-hover:scale-110 transition">
              <Waves className="w-4 h-4 text-amber-400 animate-bounce" />
            </div>
          </div>
          <span className="text-2xl font-extrabold text-orange-400 mt-2 block font-mono">+{asphaltOffset}°F</span>
          
          {/* Animated Heat Waves Indicator */}
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2.5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full" style={{ width: `${Math.min(100, (asphaltOffset / 15) * 100)}%` }}></div>
          </div>
          <span className="text-[10px] text-slate-500 font-mono mt-1.5 block">Pavement Thermal Buildup</span>
        </div>

        {/* Param 3: Effective WBGT Index */}
        <div className="bg-[#080C14] p-4 rounded-xl border border-white/[0.08] relative overflow-hidden group transition duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 block font-medium">Effective WBGT Index</span>
            <div className="p-1.5 bg-red-500/10 rounded-lg text-red-400 border border-red-500/20 group-hover:scale-110 transition">
              <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
            </div>
          </div>
          <span className="text-2xl font-extrabold text-red-400 mt-2 block font-mono">{effectiveWbgt.toFixed(1)}°F</span>
          
          {/* Dynamic WBGT Fill Bar */}
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2.5 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-500 via-red-500 to-red-600 rounded-full transition-all duration-300" style={{ width: `${Math.min(100, (effectiveWbgt / 115) * 100)}%` }}></div>
          </div>
          <span className="text-[10px] text-amber-400 font-mono mt-1.5 block">+{activeProfile.metabolicOffset}°F {workWorkload} Workload</span>
        </div>

        {/* Param 4: OSHA Risk Classification */}
        <div className="bg-[#080C14] p-4 rounded-xl border border-white/[0.08] relative overflow-hidden group transition duration-300 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400 block font-medium">OSHA Risk Category</span>
            <div className="p-1.5 bg-red-500/20 rounded-lg text-red-400 border border-red-500/30 group-hover:scale-110 transition animate-pulse">
              <Flame className="w-4 h-4 text-red-400" />
            </div>
          </div>
          
          <span className={`text-xs font-extrabold mt-2 block font-mono uppercase px-2 py-1.5 rounded border text-center ${activeProfile.riskColor}`}>
            {activeProfile.riskCategory}
          </span>
          <span className="text-[10px] text-slate-500 font-mono mt-1.5 block text-center">OSHA Standard 1910.141</span>
        </div>

      </div>

      {/* Interactive Workload Selector & Dynamic Output Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Workload Intensity Buttons */}
        <div className="space-y-4 bg-[#080C14] p-4 rounded-xl border border-white/[0.08]">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 font-mono">
            Labor Workload Intensity
          </h3>

          <div className="space-y-2">
            {[
              { id: 'Light', label: 'Light (Equipment Operation)', offset: '+0.0°F' },
              { id: 'Moderate', label: 'Moderate (Paving / Concrete)', offset: '+3.5°F' },
              { id: 'Heavy', label: 'Heavy (Manual Framing / Steel)', offset: '+7.0°F' },
              { id: 'Extreme', label: 'Extreme (Roofing / Asphalt)', offset: '+11.5°F' }
            ].map((level) => (
              <button
                key={level.id}
                onClick={() => setWorkWorkload(level.id)}
                className={`w-full text-left p-3.5 rounded-xl border text-xs transition-all duration-200 flex items-center justify-between font-medium ${
                  workWorkload === level.id
                    ? 'bg-amber-500/10 border-amber-500/50 text-amber-300 shadow-md'
                    : 'bg-[#0F172A] border-white/[0.08] text-slate-400 hover:text-slate-100 hover:border-slate-700'
                }`}
              >
                <div>
                  <span className="block font-semibold">{level.label}</span>
                  <span className="text-[10px] text-slate-500 font-mono">Metabolic Heat: {level.offset}</span>
                </div>
                {workWorkload === level.id && <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />}
              </button>
            ))}
          </div>

          <div className="pt-2 text-[11px] text-slate-400 leading-relaxed font-sans">
            <Info className="w-3.5 h-3.5 inline mr-1 text-cyan-400" />
            Selecting workload dynamically adjusts metabolic heat rates under OSHA Standard 1910.141.
          </div>
        </div>

        {/* Right 2 Cols: Dynamic Shift Schedule & Hydration Output */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="bg-[#080C14] p-5 rounded-xl border border-white/[0.08]">
            <h3 className="text-xs font-bold text-cyan-400 font-mono uppercase tracking-wider mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Hourly Work-Rest Schedule ({workWorkload} Workload)
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#0F172A] border border-white/[0.08] rounded-xl transition-all duration-300">
                <span className="text-xs text-slate-400 font-mono block">Work Allocation</span>
                <span className="text-2xl font-extrabold text-slate-100 font-mono mt-1 block">{activeProfile.workMinutes} mins / hr</span>
                <span className="text-[11px] text-slate-500 font-mono">Direct Sun Exposure</span>
              </div>

              <div className="p-4 bg-[#0F172A] border border-white/[0.08] rounded-xl transition-all duration-300">
                <span className="text-xs text-slate-400 font-mono block">Mandatory Shade Rest</span>
                <span className="text-2xl font-extrabold text-amber-400 font-mono mt-1 block">{activeProfile.restMinutes} mins / hr</span>
                <span className="text-[11px] text-slate-500 font-mono">Active Cooling Refuge</span>
              </div>
            </div>
          </div>

          {/* Dynamic Hydration & Critical Safety Thresholds */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#080C14] p-4 rounded-xl border border-white/[0.08] flex items-start gap-3 transition-all duration-300">
              <Droplets className="w-6 h-6 text-cyan-400 shrink-0 mt-1 animate-pulse" />
              <div>
                <span className="text-xs text-slate-400 font-mono block">Hydration Target</span>
                <span className="text-lg font-bold text-slate-100 font-mono mt-0.5">{activeProfile.hydrationLitres.toFixed(2)} Liters / Hour</span>
                <p className="text-[11px] text-slate-400 mt-1">Electrolyte intake recommended every 20 mins.</p>
              </div>
            </div>

            <div className="bg-[#080C14] p-4 rounded-xl border border-white/[0.08] flex items-start gap-3 transition-all duration-300">
              <AlertTriangle className="w-6 h-6 text-red-400 shrink-0 mt-1" />
              <div>
                <span className="text-xs text-slate-400 font-mono block">Critical Stop Threshold</span>
                <span className="text-lg font-bold text-red-400 font-mono mt-0.5">&gt; 112°F Heat Stop</span>
                <p className="text-[11px] text-slate-400 mt-1">Halt non-essential outdoor operations.</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
