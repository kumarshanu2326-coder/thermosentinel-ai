import React, { useState } from 'react';
import { Bot, Send, Sparkles, CheckCircle2, Clock, Terminal, FileText, ArrowRight, ShieldCheck, AlertTriangle, ChevronDown, Edit3 } from 'lucide-react';
import axios from 'axios';

export default function AgentChat({ selectedCity }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);

  const promptTemplates = [
    {
      id: 'worker-safety',
      title: '👷 Outdoor Worker Safety & OSHA Shift Planner',
      prompt: `Analyze outdoor worker heat risk in ${selectedCity} today, calculate WBGT thermal stress, and output OSHA shift recommendations.`
    },
    {
      id: 'logistics-coolroute',
      title: '🚚 Logistics Delivery Fleet Cool-Route Optimizer',
      prompt: `Find cool-route exposure path for last-mile logistics delivery trucks in ${selectedCity} to protect heat-sensitive cargo.`
    },
    {
      id: 'shade-audit',
      title: '🌳 Municipal Shade Canopy Audit for Bus Stops & Playgrounds',
      prompt: `Run a municipal shade canopy audit for ${selectedCity} bus stops and playgrounds to rank peak-hour heat exposure.`
    },
    {
      id: 'datacenter-cooling',
      title: '🏢 Data Center & Facility Cooling Siting Screener',
      prompt: `Screen enterprise data center candidate locations in ${selectedCity} for elevated ambient air temperature and cooling energy penalties.`
    }
  ];

  const handleSelectTemplate = (e) => {
    const selectedId = e.target.value;
    const template = promptTemplates.find(t => t.id === selectedId);
    if (template) {
      setQuery(template.prompt);
    }
  };

  const handleRunAgent = async (promptToRun) => {
    const activeQuery = promptToRun || query;
    if (!activeQuery) return;
    setLoading(true);
    setReport(null);

    try {
      const res = await axios.post('/api/agent/query', {
        query: activeQuery,
        city: selectedCity
      });
      setReport(res.data);
    } catch (err) {
      console.error('Agent execution error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0F172A] border border-white/[0.08] rounded-2xl p-5 lg:p-7 shadow-2xl space-y-5 font-sans">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
        <div className="flex items-center space-x-2.5">
          <Bot className="w-5 h-5 text-cyan-400" />
          <h2 className="text-base font-extrabold text-slate-50 tracking-tight">
            ThermoAgent — Autonomous Heat Intelligence Engine
          </h2>
        </div>
        
        <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          <Sparkles className="w-3.5 h-3.5 mr-1.5 animate-pulse" /> Agent Engine Active
        </span>
      </div>

      {/* Unified Sleek Command Bar Area */}
      <div className="space-y-3 bg-[#070A12] p-4 rounded-xl border border-white/[0.08]">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <label className="text-xs font-mono font-bold text-slate-300">
            Workflow Template:
          </label>
          <div className="relative w-full sm:w-auto flex-1 max-w-lg">
            <select
              onChange={handleSelectTemplate}
              defaultValue=""
              className="w-full bg-[#0F172A] border border-white/[0.08] rounded-lg px-3 py-1.5 text-xs text-slate-100 font-semibold focus:outline-none focus:border-cyan-500 appearance-none cursor-pointer pr-8 shadow-inner"
            >
              <option value="" disabled className="text-slate-400">
                Select a workflow template to populate into the editor below...
              </option>
              {promptTemplates.map(t => (
                <option key={t.id} value={t.id} className="bg-[#0F172A] text-slate-100">
                  {t.title}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none absolute right-2.5 top-2.5" />
          </div>
        </div>

        {/* Text Input & Submit Bar */}
        <div className="flex gap-2.5 pt-1">
          <textarea
            rows={2}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Type or select a workflow prompt above (e.g. "Analyze heat risk for Phoenix construction crews today...")...`}
            className="flex-1 bg-[#0F172A] border border-white/[0.08] rounded-xl px-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 font-sans transition placeholder-slate-500 shadow-inner resize-none leading-relaxed"
          />
          <button
            onClick={() => handleRunAgent()}
            disabled={loading || !query.trim()}
            className="px-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 transition disabled:opacity-50 shadow-lg shadow-cyan-500/20 shrink-0"
          >
            {loading ? <Clock className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>Run Agent</span>
          </button>
        </div>

      </div>

      {/* Quick Example Chips */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-mono text-slate-400 text-[11px]">Quick Chips:</span>
        {promptTemplates.slice(0, 3).map((template, idx) => (
          <button
            key={template.id}
            onClick={() => setQuery(template.prompt)}
            className="px-3 py-1 bg-[#070A12] hover:bg-[#1E293B] border border-white/[0.08] hover:border-cyan-500/30 rounded-lg text-[11px] text-slate-300 transition"
          >
            {template.title.split(' ')[0]} {template.title.split(' ')[1]} {template.title.split(' ')[2]}
          </button>
        ))}
      </div>

      {/* Execution Trace */}
      {loading && (
        <div className="p-4 bg-[#070A12] border border-white/[0.08] rounded-xl font-mono text-xs space-y-2.5">
          <div className="flex items-center gap-2 text-cyan-400 font-bold border-b border-white/[0.08] pb-2">
            <Terminal className="w-4 h-4 animate-pulse" /> ThermoAgent Tool Execution Trace
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
            <span>1. Location: {selectedCity}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></span>
            <span>2. Calling FortyGuard 2m ambient air temperature endpoint...</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-ping"></span>
            <span>3. Analyzing 20m² heat grid & asphalt offsets...</span>
          </div>
        </div>
      )}

      {/* Output Report */}
      {report && (
        <div className="space-y-4 pt-2">
          
          {/* Executive Summary Card */}
          <div className="p-5 bg-[#070A12] border border-white/[0.08] rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> Agent Audit Summary
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                {new Date(report.timestamp).toLocaleTimeString()}
              </span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed font-sans font-medium">
              {report.summary}
            </p>

            <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between text-xs font-mono text-slate-400 gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Source: <strong className="text-slate-100">FortyGuard Temperature API</strong></span>
              </div>
              <div className="text-cyan-400 font-semibold">
                20m² Resolution (2m Height)
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(report.metrics || {}).map(([key, val], idx) => (
              <div key={idx} className="bg-[#070A12] p-4 rounded-xl border border-white/[0.08]">
                <span className="text-[11px] font-mono text-slate-400 block capitalize font-medium">
                  {key.replace(/([A-Z])/g, ' $1')}
                </span>
                <span className="text-sm font-bold text-slate-100 mt-1 block font-mono">
                  {val}
                </span>
              </div>
            ))}
          </div>

          {/* Action Items List */}
          <div className="p-5 bg-[#070A12] border border-white/[0.08] rounded-xl">
            <h3 className="text-xs font-bold text-amber-400 font-mono uppercase tracking-wider mb-3 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Recommended Action Plan & Mitigation
            </h3>
            <div className="space-y-2.5">
              {report.actionItems?.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs text-slate-200 leading-relaxed font-sans font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
