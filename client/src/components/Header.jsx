import React from 'react';
import { MapPin, Activity, ChevronDown, Bot, Map, HardHat, Compass } from 'lucide-react';

export default function Header({ selectedCity, setSelectedCity, activeTab, setActiveTab }) {
  const cities = ['Phoenix, AZ', 'Las Vegas, NV', 'Austin, TX', 'Miami, FL', 'Los Angeles, CA'];

  const navItems = [
    { id: 'agent', label: 'ThermoAgent AI', icon: Bot },
    { id: 'map', label: 'Thermal Heat Map', icon: Map },
    { id: 'safety', label: 'Workforce Safety', icon: HardHat },
    { id: 'routes', label: 'Cool-Route Optimizer', icon: Compass }
  ];

  return (
    <header className="border-b border-white/[0.08] bg-[#070A12]/95 backdrop-blur-2xl sticky top-0 z-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Custom SVG Brand Logo */}
        <div className="flex items-center space-x-3 shrink-0">
          <div className="w-10 h-10 rounded-xl p-0.5 shadow-lg shadow-orange-500/20 flex items-center justify-center cursor-pointer">
            <img src="/logo.svg" alt="ThermoSentinel AI Logo" className="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(255,87,34,0.5)]" />
          </div>
          <div>
            <h1 className="font-extrabold text-base text-slate-50 tracking-tight flex items-center gap-1.5 font-sans">
              ThermoSentinel <span className="text-orange-400 font-mono text-[10px] font-bold px-1.5 py-0.5 bg-orange-500/10 rounded border border-orange-500/20 uppercase tracking-widest">AI</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono hidden sm:block">
              FortyGuard LTM • 2m Ambient Temperature
            </p>
          </div>
        </div>

        {/* Center: Sleek Navigation Pills */}
        <nav className="flex items-center space-x-1 bg-[#0F172A] p-1.5 rounded-xl border border-white/[0.08]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: City Hub Selector & API Status */}
        <div className="flex items-center space-x-2.5 shrink-0">
          
          {/* Target Hub Dropdown */}
          <div className="relative flex items-center bg-[#0F172A] border border-white/[0.08] px-3.5 py-1.5 rounded-xl shadow-inner hover:border-slate-700 transition">
            <MapPin className="w-3.5 h-3.5 text-orange-400 mr-2 shrink-0" />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-100 focus:outline-none cursor-pointer pr-4 appearance-none font-sans"
            >
              {cities.map(city => (
                <option key={city} value={city} className="bg-[#0F172A] text-slate-100 font-sans">
                  {city}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3 h-3 text-slate-400 pointer-events-none absolute right-3" />
          </div>

          {/* System API Connected Badge */}
          <div className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <Activity className="w-3.5 h-3.5" />
            <span>API Connected</span>
          </div>

        </div>

      </div>
    </header>
  );
}
