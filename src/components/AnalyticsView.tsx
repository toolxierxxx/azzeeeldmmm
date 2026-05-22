/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Zap, 
  MessageSquare, 
  ChevronRight, 
  ShieldAlert, 
  Award,
  ArrowUpRight
} from 'lucide-react';

interface AnalyticsViewProps {
  analyticsData: any;
  loading: boolean;
}

export default function AnalyticsView({ analyticsData, loading }: AnalyticsViewProps) {
  
  if (loading) {
    return (
      <div className="py-20 text-center space-y-3">
        <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs text-slate-400">Loading dynamic marketing analytics...</p>
      </div>
    );
  }

  const {
    activeAutomations,
    totalDMsThisMonth,
    totalLimit,
    subscriberCount,
    responseRate,
    timeline
  } = analyticsData || {
    activeAutomations: 3,
    totalDMsThisMonth: 484,
    totalLimit: 1000,
    subscriberCount: 3,
    responseRate: 98,
    timeline: []
  };

  const limitPercentage = Math.round((totalDMsThisMonth / totalLimit) * 100);

  // Hardcoded Top Campaigns for analytics dashboard
  const topCampaigns = [
    { name: "E-Book Comment Promo", typed: "Comment Trigger", count: 342, rate: "94%" },
    { name: "VIP Discount DM Keyword", typed: "DM Keyword", count: 128, rate: "99%" },
    { name: "Story Mention Thank You", typed: "Story Mention", count: 14, rate: "100%" }
  ];

  return (
    <div className="space-y-6">
      
      {/* Overview stats layout */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-white">Advanced Analytics & DM Logs</h2>
          <p className="text-xs text-slate-400">Track triggers performance, limits usage, and conversion ratios.</p>
        </div>
        <div className="text-xs font-mono text-slate-500">
          Last updated: 5 mins ago
        </div>
      </div>

      {/* Stats Counter Grids */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="backdrop-blur-md bg-white/5 p-5 rounded-2xl border border-white/10 flex flex-col justify-between text-left">
          <div className="flex items-center justify-between mb-3 text-purple-400">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Active Funnels</span>
            <Zap className="w-4 h-4 fill-purple-400/10" />
          </div>
          <div>
            <h3 className="text-3xl font-display font-bold text-white">{activeAutomations}</h3>
            <p className="text-[10px] mt-1 flex items-center gap-1 text-slate-400">
              <span className="text-emerald-400 font-semibold inline-flex items-center gap-0.5"><TrendingUp className="w-3 h-3" /> +15.2%</span> VS last calendar month
            </p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="backdrop-blur-md bg-white/5 p-5 rounded-2xl border border-white/10 flex flex-col justify-between text-left relative overflow-hidden">
          <div className="flex items-center justify-between mb-3 text-pink-400">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">DMs Dispatched</span>
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-3xl font-display font-bold text-white">{totalDMsThisMonth}</h3>
            
            {/* Custom Mini Limit Progress bar */}
            <div className="mt-3 space-y-1">
              <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden border border-white/10">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${limitPercentage}%` }}
                />
              </div>
              <p className="text-[9px] text-slate-400 font-mono tracking-wider flex justify-between">
                <span>USAGE: {limitPercentage}%</span>
                <span>{totalDMsThisMonth} / {totalLimit} FREE LIMIT</span>
              </p>
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="backdrop-blur-md bg-white/5 p-5 rounded-2xl border border-white/10 flex flex-col justify-between text-left">
          <div className="flex items-center justify-between mb-3 text-indigo-400">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Subscribers base</span>
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-3xl font-display font-bold text-white">{subscriberCount}</h3>
            <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
              <span className="text-pink-400 font-semibold font-mono">100% Organic</span> direct opt-in leads
            </p>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="backdrop-blur-md bg-white/5 p-5 rounded-2xl border border-white/10 flex flex-col justify-between text-left">
          <div className="flex items-center justify-between mb-3 text-emerald-400">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Delivery conversion</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-3xl font-display font-bold text-white">{responseRate}%</h3>
            <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
              <span className="text-emerald-400 font-semibold font-mono">⚡ 1.5s Speed</span> average API dispatch
            </p>
          </div>
        </div>
      </div>

      {/* Main Graph Chart container */}
      <div className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-5 text-left space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-base text-white">Daily Traffic Volume</h3>
            <p className="text-xs text-slate-400">Analyzing automated webhook receipts and subscribers opt-in logs.</p>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-semibold text-slate-300">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-purple-500" /> DMs Sent</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-pink-500" /> Subscribers Joined</span>
          </div>
        </div>

        <div className="w-full h-64 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={timeline}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSubs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '11px', color: '#fff' }} 
                labelStyle={{ fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="sent" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorSent)" name="DMs Sent" />
              <Area type="monotone" dataKey="subscribers" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#colorSubs)" name="Subscribers Joined" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Grid: Top Campaigns vs Limit warning banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Top Campaigns List */}
        <div className="lg:col-span-7 backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-5 text-left space-y-4">
          <div>
            <h4 className="font-display font-semibold text-sm text-slate-100">Top Performing Campaigns</h4>
            <p className="text-[11px] text-slate-400">Highest volume capture lists driving leads.</p>
          </div>

          <div className="space-y-3">
            {topCampaigns.map((camp, idx) => (
              <div 
                key={idx} 
                className="bg-white/5 rounded-xl p-3 mr-1.5 border border-white/5 hover:border-white/10 transition flex items-center justify-between text-xs"
              >
                <div className="space-y-0.5">
                  <span className="font-semibold text-slate-200 block">{camp.name}</span>
                  <span className="text-[9.5px] font-mono text-slate-400">{camp.typed}</span>
                </div>
                <div className="text-right space-y-0.5">
                  <span className="font-bold text-white block">{camp.count} Triggers</span>
                  <span className="text-[9.5px] text-emerald-400 block font-mono">Conversion Rate: {camp.rate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Warning card for free limits */}
        <div className="lg:col-span-5 backdrop-blur-md bg-gradient-to-br from-indigo-500/10 to-purple-500/10 p-6 rounded-2xl border border-white/10 text-left flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-full bg-pink-500/10 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-pink-400" />
            </div>
            <h4 className="font-display font-bold text-sm text-white">Upgrade to Marketer Pro Mode</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Currently playing with free starter plan (1,000 DMs limit). Pro level unlocks unlimited direct-interaction DMs, visual follow gating, and multi-accounts integration!
            </p>
          </div>
          
          <div className="pt-4 border-t border-white/10 mt-4 flex items-center justify-between text-xs font-semibold text-pink-400 cursor-pointer hover:text-pink-300">
            <span>Review pricing tiers option</span>
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

      </div>

    </div>
  );
}
