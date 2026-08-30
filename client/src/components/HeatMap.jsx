import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { Flame, ShieldAlert, Layers, Crosshair, Thermometer, Wind, BarChart3, TrendingUp, Sun, Activity } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import axios from 'axios';

function MapRecenter({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 14);
  }, [center, map]);
  return null;
}

export default function HeatMap({ selectedCity, heatData }) {
  const [gridPoints, setGridPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPoint, setSelectedPoint] = useState(null);

  useEffect(() => {
    async function fetchHeatmap() {
      setLoading(true);
      try {
        const res = await axios.get(`/api/fortyguard/heatmap?city=${encodeURIComponent(selectedCity)}`);
        setGridPoints(res.data.points || []);
      } catch (err) {
        console.error('Heatmap fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchHeatmap();
  }, [selectedCity]);

  const center = heatData?.data ? [heatData.data.latitude, heatData.data.longitude] : [33.4484, -112.0740];
  const baseTemp = heatData?.data?.temperature_f || 108.4;
  const asphaltOffset = heatData?.data?.asphalt_radiation_f || 8.5;

  const getColor = (tempF) => {
    if (tempF >= 112) return '#EF4444';
    if (tempF >= 106) return '#F97316';
    if (tempF >= 98) return '#F59E0B';
    if (tempF >= 92) return '#10B981';
    return '#06B6D4';
  };

  // 24-Hour Hourly Thermal Exposure Profile Data
  const hourlyData = [
    { time: '06:00', airTemp: Math.round(baseTemp - 18), asphaltTemp: Math.round(baseTemp - 16), wbgt: Math.round(baseTemp - 22) },
    { time: '08:00', airTemp: Math.round(baseTemp - 12), asphaltTemp: Math.round(baseTemp - 8), wbgt: Math.round(baseTemp - 15) },
    { time: '10:00', airTemp: Math.round(baseTemp - 5), asphaltTemp: Math.round(baseTemp + 1), wbgt: Math.round(baseTemp - 7) },
    { time: '12:00', airTemp: Math.round(baseTemp), asphaltTemp: Math.round(baseTemp + asphaltOffset), wbgt: Math.round(baseTemp - 2) },
    { time: '14:00', airTemp: Math.round(baseTemp + 3.2), asphaltTemp: Math.round(baseTemp + asphaltOffset + 4), wbgt: Math.round(baseTemp + 1) },
    { time: '16:00', airTemp: Math.round(baseTemp + 2.1), asphaltTemp: Math.round(baseTemp + asphaltOffset + 2), wbgt: Math.round(baseTemp), peak: true },
    { time: '18:00', airTemp: Math.round(baseTemp - 3), asphaltTemp: Math.round(baseTemp + 1), wbgt: Math.round(baseTemp - 4) },
    { time: '20:00', airTemp: Math.round(baseTemp - 8), asphaltTemp: Math.round(baseTemp - 2), wbgt: Math.round(baseTemp - 9) },
  ];

  // Zone Temperature Comparison Bar Chart Data
  const zoneComparisonData = (heatData?.data?.zones || []).map(z => ({
    name: z.name.split(' ')[0],
    fullTitle: z.name,
    AirTemp: z.tempF,
    WBGT: z.wbgtF,
    AsphaltOffset: parseFloat((z.tempF * 0.08).toFixed(1))
  }));

  return (
    <div className="space-y-6">
      
      {/* Primary Map & Zone Breakdown Panel */}
      <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 lg:p-6 shadow-2xl space-y-4">
        
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-slate-800 gap-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              Hyperlocal 2m Street-Level GIS Heat Map
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              FortyGuard LTM • 20m² Spatial Resolution • 2 Meters Above Ground
            </p>
          </div>

          <div className="flex items-center space-x-3 text-xs font-mono">
            <div className="bg-[#090D16] px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-orange-400" />
              <span>Ambient: <strong className="text-white">{baseTemp}°F</strong></span>
            </div>
            <div className="bg-[#090D16] px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span>Risk: <strong className="text-red-400">{heatData?.data?.risk_level || 'Extreme'}</strong></span>
            </div>
          </div>
        </div>

        {/* Map + Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          
          {/* Leaflet GIS Map Container */}
          <div className="lg:col-span-3 h-[460px] rounded-xl overflow-hidden relative border border-slate-800 shadow-inner">
            {loading && (
              <div className="absolute inset-0 bg-[#090D16]/80 backdrop-blur-sm z-[1000] flex flex-col items-center justify-center">
                <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-3 text-xs font-mono text-slate-300">Rendering 20m² FortyGuard Grid for {selectedCity}...</p>
              </div>
            )}

            <MapContainer center={center} zoom={14} scrollWheelZoom={false} className="h-full w-full">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapRecenter center={center} />

              {gridPoints.map((pt) => (
                <CircleMarker
                  key={pt.id}
                  center={[pt.lat, pt.lng]}
                  radius={pt.tempF >= 110 ? 14 : 10}
                  pathOptions={{
                    fillColor: getColor(pt.tempF),
                    color: getColor(pt.tempF),
                    weight: 1,
                    opacity: 0.8,
                    fillOpacity: 0.5
                  }}
                  eventHandlers={{
                    click: () => setSelectedPoint(pt)
                  }}
                >
                  <Popup className="custom-leaflet-popup">
                    <div className="p-2 font-sans text-slate-900">
                      <div className="font-bold text-xs text-slate-900 border-b pb-1 mb-1">
                        FortyGuard 2m Ambient Point
                      </div>
                      <div className="text-xs space-y-1">
                        <div>Air Temp: <strong className="text-orange-600">{pt.tempF}°F ({pt.tempC}°C)</strong></div>
                        <div>Asphalt Offset: <strong>{pt.asphaltRadiation}</strong></div>
                        <div>Risk: <strong className={pt.tempF > 108 ? 'text-red-600' : 'text-amber-600'}>{pt.risk}</strong></div>
                        <div className="text-[10px] text-slate-500 italic mt-1">Resolution: 20m² (400 sq.ft)</div>
                      </div>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>

            {/* Map Floating Legend */}
            <div className="absolute bottom-3 right-3 bg-[#090D16]/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 z-[1000] text-xs font-mono shadow-xl">
              <div className="font-semibold text-slate-300 mb-1 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-orange-400" /> FortyGuard Thermal Legend
              </div>
              <div className="flex items-center space-x-2 text-[11px] text-slate-300">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> &lt;92°F</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> 92-97°F</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> 98-105°F</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> 106-111°F</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span> &gt;112°F</span>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Zone Audit */}
          <div className="space-y-3">
            <div className="bg-[#090D16] p-3.5 rounded-xl border border-slate-800">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-mono">
                <Crosshair className="w-4 h-4 text-cyan-400" /> Thermal Zone Breakdown
              </h3>
              
              <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                {heatData?.data?.zones?.map((zone, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-[#0F172A] border border-slate-800 hover:border-orange-500/40 transition">
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-semibold text-white">{zone.name}</span>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        zone.risk === 'Extreme' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                        zone.risk === 'High' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                        'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {zone.risk}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-xs font-mono text-slate-400">
                      <span>Air Temp: <strong className="text-white">{zone.tempF}°F</strong></span>
                      <span>WBGT: <strong className="text-orange-400">{zone.wbgtF}°F</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* RICH DATA VISUALIZATION & GRAPHICAL INSIGHTS PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Graph 1: 24-Hour Diurnal Temperature & Asphalt Buildup Profile */}
        <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-orange-400" />
                24-Hour Diurnal Thermal Exposure Curve
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                Comparing 2m Ambient Air Temp vs Asphalt Thermal Offset in {selectedCity}
              </p>
            </div>
            <span className="text-[11px] font-mono text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded">
              Peak: 14:00 - 16:00
            </span>
          </div>

          <div className="h-64 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAsphalt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAir" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="time" stroke="#64748B" fontSize={11} fontFamily="JetBrains Mono" />
                <YAxis domain={['auto', 'auto']} stroke="#64748B" fontSize={11} fontFamily="JetBrains Mono" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#090D16', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px', fontFamily: 'Inter' }}
                  itemStyle={{ color: '#E2E8F0' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'JetBrains Mono', paddingTop: '8px' }} />
                <Area type="monotone" dataKey="asphaltTemp" name="Asphalt Surface Temp (°F)" stroke="#EF4444" fillOpacity={1} fill="url(#colorAsphalt)" strokeWidth={2} />
                <Area type="monotone" dataKey="airTemp" name="2m Ambient Air Temp (°F)" stroke="#F59E0B" fillOpacity={1} fill="url(#colorAir)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graph 2: Microclimate Zone Exposure Comparison */}
        <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                Microclimate Zone Heat Exposure Metrics
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                Comparative Air Temp vs WBGT Index across {selectedCity} zones
              </p>
            </div>
            <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
              20m² Grid Resolution
            </span>
          </div>

          <div className="h-64 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={zoneComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="name" stroke="#64748B" fontSize={11} fontFamily="JetBrains Mono" />
                <YAxis domain={[70, 'auto']} stroke="#64748B" fontSize={11} fontFamily="JetBrains Mono" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#090D16', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px', fontFamily: 'Inter' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'JetBrains Mono', paddingTop: '8px' }} />
                <Bar dataKey="AirTemp" name="2m Air Temp (°F)" fill="#F97316" radius={[4, 4, 0, 0]} />
                <Bar dataKey="WBGT" name="WBGT Heat Index (°F)" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}
