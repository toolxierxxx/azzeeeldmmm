/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CreditCard, 
  CheckCircle, 
  Award, 
  Sparkles, 
  FileText, 
  ArrowRight,
  ShieldCheck,
  DollarSign,
  Briefcase
} from 'lucide-react';

interface BillingPlansProps {
  currentPlan: string;
  onUpgrade: (plan: string) => void;
}

export default function BillingPlans({ currentPlan, onUpgrade }: BillingPlansProps) {
  const [isYearly, setIsYearly] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [payingWith, setPayingWith] = useState<'stripe' | 'razorpay'>('razorpay');
  const [processing, setProcessing] = useState(false);

  // Prices values
  const getProPrice = () => {
    if (currency === 'INR') {
      return isYearly ? '200' : '250';
    } else {
      return isYearly ? '2.40' : '3';
    }
  };

  const getEnterprisePrice = () => {
    if (currency === 'INR') {
      return isYearly ? '800' : '999';
    } else {
      return isYearly ? '9.60' : '12';
    }
  };

  const handleCheckoutSimulation = (planName: string) => {
    setProcessing(true);
    setTimeout(() => {
      onUpgrade(planName.toLowerCase());
      setProcessing(false);
    }, 1500);
  };

  // Static invoice history items
  const invoices = [
    { id: "INV-8402", date: "May 10, 2026", plan: "Pro Marketer (Monthly)", amount: "₹250", status: "Paid" },
    { id: "INV-7821", date: "April 10, 2026", plan: "Pro Marketer (Monthly)", amount: "₹250", status: "Paid" },
    { id: "INV-6902", date: "March 10, 2026", plan: "Pro Marketer (Monthly)", amount: "₹250", status: "Paid" }
  ];

  return (
    <div className="space-y-6">
      
      {/* Title block */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-white">SaaS Billing & Plans</h2>
          <p className="text-xs text-slate-400">Upgrade your limit quotas, unlock follow-gate checkers, and remove brand watermarks.</p>
        </div>
      </div>

      {/* Plan controls matrix */}
      <div className="backdrop-blur-md bg-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-white/10">
        <div className="flex items-center gap-3">
          <Award className="w-5 h-5 text-pink-500" />
          <div className="text-left">
            <span className="text-xs font-semibold text-slate-300 block">Current Activated Plan:</span>
            <span className="text-xs font-bold text-white uppercase tracking-wider">{currentPlan} Package</span>
          </div>
        </div>

        {/* Dynamic selectors */}
        <div className="flex items-center gap-4">
          
          {/* Calendar Toggle */}
          <div className="flex bg-slate-950/45 rounded-lg p-1 border border-white/10">
            <button
              onClick={() => setIsYearly(false)}
              className={`text-[10px] font-semibold px-3 py-1 rounded transition ${!isYearly ? 'bg-purple-600 text-white' : 'text-slate-405 text-slate-400'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`text-[10px] font-semibold px-3 py-1 rounded transition flex items-center gap-1 ${isYearly ? 'bg-purple-600 text-white' : 'text-slate-405 text-slate-400'}`}
            >
              <span>Yearly</span>
              <span className="bg-emerald-950 text-emerald-400 px-1 py-0.2 rounded text-[8px]">-20%</span>
            </button>
          </div>

          {/* Currency Toggle */}
          <div className="flex bg-slate-950/45 rounded-lg p-1 border border-white/10">
            <button
              onClick={() => {
                setCurrency('INR');
                setPayingWith('razorpay');
              }}
              className={`text-[10px] font-mono px-2.5 py-1 rounded transition ${currency === 'INR' ? 'bg-pink-600 text-white' : 'text-slate-405 text-slate-400'}`}
            >
              ₹ INR
            </button>
            <button
              onClick={() => {
                setCurrency('USD');
                setPayingWith('stripe');
              }}
              className={`text-[10px] font-mono px-2.5 py-1 rounded transition ${currency === 'USD' ? 'bg-pink-600 text-white' : 'text-slate-405 text-slate-400'}`}
            >
              $ USD
            </button>
          </div>
        </div>
            {/* Primary billing card columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left items-stretch">
        
        {/* FREE CARD */}
        <div className="backdrop-blur-md bg-white/5 p-5 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-white/20 transition duration-350">
          <div>
            <h3 className="font-display font-bold text-base text-slate-300">Free Core Plan</h3>
            <p className="text-[11px] text-slate-400 leading-normal mt-1 mb-4 font-sans">Baseline comment automation to test setups before launch.</p>
            
            <div className="flex items-baseline mb-4">
              <span className="text-2xl font-bold text-white">{currency === 'INR' ? '₹' : '$'}0</span>
              <span className="text-xs text-slate-500 ml-1">/ month</span>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2.5 text-slate-450 text-slate-300 text-xs mb-6">
              <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-405 text-emerald-450 text-emerald-400 shrink-0" /> 1 Account connected</p>
              <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-405 text-emerald-450 text-emerald-400 shrink-0" /> 1,000 Free DMs per month</p>
              <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-405 text-emerald-450 text-emerald-400 shrink-0" /> 3 Active campaigns</p>
            </div>
          </div>

          <button
            type="button"
            disabled={currentPlan === 'free'}
            className="w-full py-2 bg-white/5 text-slate-400 border border-white/10 rounded-lg text-xs font-semibold disabled:opacity-50"
          >
            {currentPlan === 'free' ? 'Currently Active' : 'Downgrade to Free'}
          </button>
        </div>

        {/* PRO CARD (HIGHLY POLISHED) */}
        <div className="backdrop-blur-md bg-gradient-to-b from-purple-500/10 to-pink-500/10 p-6 rounded-2xl border-2 border-pink-500 relative flex flex-col justify-between shadow-lg shadow-purple-950/15">
          <div className="absolute top-0 right-6 -translate-y-1/2 bg-pink-500 text-[9px] font-mono font-bold uppercase tracking-widest text-white px-2.5 py-0.5 rounded-full shadow-md">
            Recommended
          </div>

          <div>
            <h3 className="font-display font-extrabold text-base text-white flex items-center gap-1.5">
              <span>Marketer Pro</span>
              <Sparkles className="w-4.5 h-4.5 text-pink-400 animate-pulse" />
            </h3>
            <p className="text-[11px] text-slate-300 leading-normal mt-1 mb-4 font-sans">Unlock extreme lead acquisitions, follower gated checks and customized settings.</p>
            
            <div className="flex items-baseline mb-4">
              <span className="text-3xl font-extrabold text-white">{currency === 'INR' ? '₹' : '$'}{getProPrice()}</span>
              <span className="text-xs text-slate-400 ml-1">{isYearly ? '/mo billed yearly' : '/month'}</span>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2.5 text-slate-205 text-slate-300 text-xs mb-6">
              <p className="flex items-center gap-2 font-medium"><CheckCircle className="w-4 h-4 text-pink-400 shrink-0" /> 3 Connected Accounts</p>
              <p className="flex items-center gap-2 font-medium"><CheckCircle className="w-4 h-4 text-pink-400 shrink-0" /> <span className="text-pink-300 font-bold">Unlimited Monthly DMs</span></p>
              <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-pink-400 shrink-0" /> Unlimited Automations</p>
              <p className="flex items-center gap-2 text-indigo-300 font-medium"><CheckCircle className="w-4 h-4 text-pink-400 shrink-0" /> Follower verification gates</p>
              <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-pink-400 shrink-0" /> Remove watermark tags</p>
            </div>
          </div>

          <div className="space-y-3.5">
            {/* Payment Portal gateway selection */}
            <div className="flex items-center justify-between text-[10px] text-slate-400 border-t border-white/10 pt-3">
              <span>Checkout checkout system:</span>
              <div className="flex items-center gap-2 font-mono uppercase bg-white/5 px-2 py-0.5 rounded border border-white/10 text-white">
                {currency === 'INR' ? (
                  <span className="text-indigo-400">Razorpay (India - ₹)</span>
                ) : (
                  <span className="text-indigo-300">Stripe checkout ($)</span>
                )}
              </div>
            </div>

            <button
              onClick={() => handleCheckoutSimulation("pro")}
              disabled={processing || currentPlan === 'pro'}
              className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-450 hover:to-purple-550 text-white font-bold text-xs rounded-lg shadow-md transition cursor-pointer disabled:opacity-40"
            >
              {processing ? (
                <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
              ) : currentPlan === 'pro' ? (
                <span>Package Active</span>
              ) : (
                <span>Upgrade via {currency === 'INR' ? 'Razorpay UPI' : 'Stripe Billing'}</span>
              )}
            </button>
          </div>
        </div>

        {/* ENTERPRISE CARD */}
        <div className="backdrop-blur-md bg-white/5 p-5 rounded-2xl border border-white/10 flex flex-col justify-between hover:border-white/20 transition duration-350">
          <div>
            <h3 className="font-display font-bold text-base text-amber-500">Agency Premium</h3>
            <p className="text-[11px] text-slate-400 leading-normal mt-1 mb-4 font-sans">Complete scaling solution for dedicated social media networks and agencies.</p>
            
            <div className="flex items-baseline mb-4">
              <span className="text-2xl font-bold text-white">{currency === 'INR' ? '₹' : '$'}{getEnterprisePrice()}</span>
              <span className="text-xs text-slate-500 ml-1">{isYearly ? '/mo' : '/month'}</span>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2.5 text-slate-400 text-xs mb-6">
              <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" /> Unlimited connected profiles</p>
              <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" /> Custom white-label rules</p>
              <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" /> Priority API access & support</p>
            </div>
          </div>

          <button
            onClick={() => handleCheckoutSimulation("enterprise")}
            disabled={processing || currentPlan === 'enterprise'}
            className="w-full py-2 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            {currentPlan === 'enterprise' ? 'Currently Active' : 'Contact Enterprise sales'}
          </button>
        </div>
        </div>

      </div>

      {/* Trust guarantees badge line */}
      <div className="backdrop-blur-md bg-white/5 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-white/10 p-4 text-left">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0" />
          <div>
            <span className="text-xs font-bold text-slate-200 block">PCI DSS Standard Encryption Compliance</span>
            <p className="text-[10px] text-slate-400 leading-normal">All direct merchant calls are tokenized and processed via secured channels.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 border-t sm:border-t-0 sm:border-l border-white/10 pt-3 sm:pt-0 sm:pl-4">
          <FileText className="w-5 h-5 text-pink-400 shrink-0" />
          <div>
            <span className="text-xs font-bold text-slate-200 block">Instant Automated receipts & invoices</span>
            <p className="text-[10px] text-slate-400 leading-normal">Available immediately in your local profile account logs for corporate reporting.</p>
          </div>
        </div>
      </div>

      {/* Invoice Receipt History List representation */}
      <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-5 text-left">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-display font-bold text-sm text-slate-200">Billing History Receipts</h4>
          <span className="text-[10px] font-mono text-slate-500">Secure Invoicing Log</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-white/10 text-slate-500">
                <th className="py-2.5">Invoice ID</th>
                <th className="py-2.5">Billing Date</th>
                <th className="py-2.5">Plan Activated</th>
                <th className="py-2.5">Billing Fee</th>
                <th className="py-2.5 text-right">Invoices PDF</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300 font-mono text-[11px]">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-white/5 transition">
                  <td className="py-3 font-semibold text-slate-300">{inv.id}</td>
                  <td className="py-3 text-slate-400">{inv.date}</td>
                  <td className="py-3 text-slate-400">{inv.plan}</td>
                  <td className="py-3 text-indigo-405 text-indigo-400 font-bold">{inv.amount}</td>
                  <td className="py-3 text-right">
                    <button 
                      type="button" 
                      onClick={() => alert(`Simulating downloaded receipt PDF for ${inv.id}`)}
                      className="text-pink-400 hover:text-pink-300 text-[10px] font-sans font-bold inline-flex items-center gap-1 active:scale-95 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
