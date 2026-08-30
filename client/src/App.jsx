import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeatMap from './components/HeatMap';
import AgentChat from './components/AgentChat';
import WorkerSafety from './components/WorkerSafety';
import RoutePlanner from './components/RoutePlanner';
import { AlertTriangle, ArrowRight, ExternalLink, X } from 'lucide-react';
import axios from 'axios';

export default function App() {
  const [selectedCity, setSelectedCity] = useState('Phoenix, AZ');
  const [activeTab, setActiveTab] = useState('agent');
  const [heatData, setHeatData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAlert, setShowAlert] = useState(true);

  useEffect(() => {
    async function loadCityData() {
      setLoading(true);
      try {
        const res = await axios.post('/api/fortyguard/heat-intelligence', { location: selectedCity });
        setHeatData(res.data);
        setShowAlert(true); // Reset alert banner when user changes city hub
      } catch (err) {
        console.error('Failed to load city heat data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCityData();
  }, [selectedCity]);

  const currentTemp = heatData?.data?.temperature_f || 112.4;
  const asphaltOffset = heatData?.data?.asphalt_radiation_f || 8.5;

  const handleShiftProtocolClick = () => {
    setActiveTab('safety');
    setShowAlert(false); // Auto-dismiss alert banner when switching to shift protocol tab
  };

  return (
    <div className="min-h-screen bg-[#070A12] text-slate-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Sleek Top Navigation Header */}
      <Header
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        apiStatus={heatData?.statusCode}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
        
        {/* REAL-TIME HIGH-ALERT THERMAL EMERGENCY TICKER BANNER */}
        {showAlert && activeTab !== 'safety' && (
          <div className="bg-gradient-to-r from-red-950/40 via-amber-950/30 to-red-950/40 border border-red-500/30 rounded-2xl p-4 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative overflow-hidden transition-all duration-300">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-500/20 rounded-xl border border-red-500/30 text-red-400 shrink-0 animate-pulse">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold font-mono uppercase text-red-400 tracking-wider">
                    Real-Time Thermal Emergency Alert
                  </span>
                  <span className="text-[10px] font-mono bg-red-500/20 text-red-300 px-2 py-0.5 rounded border border-red-500/30">
                    {selectedCity}
                  </span>
                </div>
                <p className="text-xs text-slate-200 mt-0.5 leading-relaxed font-sans font-medium">
                  <strong className="text-white">{currentTemp}°F</strong> Ambient Air Temp (2m Height) • Asphalt Offset <strong className="text-orange-400">+{asphaltOffset}°F</strong> • <span className="text-red-400 font-bold">OSHA Category V Extreme Risk</span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono shrink-0 self-end sm:self-auto">
              <button
                onClick={handleShiftProtocolClick}
                className="px-3.5 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 rounded-xl transition flex items-center gap-1.5 font-semibold"
              >
                <span>Shift Protocol</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {/* Manual Dismiss Cross (X) Button */}
              <button
                onClick={() => setShowAlert(false)}
                className="p-1.5 hover:bg-white/10 text-slate-400 hover:text-white rounded-lg transition"
                title="Dismiss Alert"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Tab View Container */}
        <div className="transition-all duration-300">
          {activeTab === 'agent' && <AgentChat selectedCity={selectedCity} />}
          {activeTab === 'map' && <HeatMap selectedCity={selectedCity} heatData={heatData} />}
          {activeTab === 'safety' && <WorkerSafety selectedCity={selectedCity} heatData={heatData} />}
          {activeTab === 'routes' && <RoutePlanner selectedCity={selectedCity} heatData={heatData} />}
        </div>

      </main>

      {/* Clean Minimalist Footer */}
      <footer className="border-t border-white/[0.08] bg-[#070A12] py-5 mt-10 text-xs text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-200">ThermoSentinel AI</span>
            <span className="text-slate-600">•</span>
            <span>FortyGuard 2m Street-Level Temperature Intelligence</span>
          </div>

          <div className="flex items-center space-x-4">
            <a href="https://docs-api.fortyguard.com/docs" target="_blank" rel="noreferrer" className="hover:text-cyan-400 flex items-center gap-1 transition">
              API Documentation <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://dashboard.fortyguard.com" target="_blank" rel="noreferrer" className="hover:text-orange-400 flex items-center gap-1 transition">
              FortyGuard Platform <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
