/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle, 
  Circle, 
  ChevronRight, 
  ChevronDown, 
  Copy, 
  Info, 
  ExternalLink,
  BookOpen,
  Code,
  Settings,
  Terminal,
  Instagram,
  Database,
  CreditCard,
  Lock,
  Share2,
  Check,
  ShieldCheck,
  Cpu
} from 'lucide-react';

interface Step {
  id: string;
  title: string;
  desc: string;
  details: React.ReactNode;
  completed: boolean;
}

export default function SetupGuide() {
  const currentOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://azeeldm.com';
  const webhookUrl = `${currentOrigin}/api/webhooks/instagram`;
  const verifyToken = "AUTODM_VERIFY_TOKEN_XYZ";
  
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'checklist' | 'supabase' | 'razorpay' | 'google_auth'>('checklist');
  const [activeSchemaTab, setActiveSchemaTab] = useState<'tables' | 'rls'>('tables');

  // Copy code utility
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const [steps, setSteps] = useState<Step[]>([
    {
      id: "step_1",
      title: "Create your Azeel DM Account",
      desc: "Register your free account securely.",
      completed: true,
      details: (
        <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
          <p>You have automatically completed this step! Your active session is linked to <strong className="text-purple-300">help.toolxier@gmail.com</strong>.</p>
          <p className="text-slate-400">Azeel DM is pre-configured with active session cookies and standard Google Authentication tokens inside this sandboxed environment.</p>
        </div>
      )
    },
    {
      id: "step_2",
      title: "Switch Instagram to Creator or Business Type",
      desc: "Meta Graph APIs only allow Webhooks and message triggers on Professional profiles.",
      completed: false,
      details: (
        <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
          <p>Standard personal accounts do not support API automation. Convert yours in seconds:</p>
          <ol className="list-decimal pl-5 space-y-1.5 text-slate-400">
            <li>Open the Instagram app on your mobile device, go to your profile, and tap the menu icon (three lines) in the top right.</li>
            <li>Scroll down and select <span className="text-white font-medium">Settings and Privacy</span> → and tap <span className="text-white font-medium">Account Type and Tools</span>.</li>
            <li>Tap <strong className="text-purple-300">Switch to Professional Account</strong> and select either <strong className="text-purple-300">Creator</strong> or <strong className="text-purple-300">Business</strong>.</li>
            <li>Connect this Creator account to an active Facebook Page owned by your profile to bind the permissions.</li>
          </ol>
          <div className="p-3.5 bg-purple-950/20 border border-purple-500/15 rounded-xl flex items-start gap-2">
            <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
            <p className="text-slate-400 text-[11px]">Note: Ensure Full Control permissions on the linked Facebook Page are granted to your user profile inside Meta Business Suite.</p>
          </div>
        </div>
      )
    },
    {
      id: "step_3",
      title: "Link Instagram via Meta Auth",
      desc: "Connect your profile handle inside our dashboard panel.",
      completed: false,
      details: (
        <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
          <p>Navigate to the <strong className="text-white font-semibold">Link Instagram</strong> screen on the sidebar menu. Provide your profile name, select follower category, and click authorize permissions. Our system will immediately simulate professional API handshake sequences.</p>
          <div className="p-3 bg-white/5 border border-white/10 rounded-xl font-mono text-[11px] text-pink-400 flex items-center justify-between">
            <span>Authentication Protocol: OAuth 2.0 Webhook</span>
            <span className="text-emerald-400 text-[10px] uppercase font-bold tracking-wider">● Sandbox Active</span>
          </div>
        </div>
      )
    },
    {
      id: "step_4",
      title: "Add Callback URLs to Meta Developers App",
      desc: "Configure Meta Webhooks to route interaction events live to your backend.",
      completed: false,
      details: (
        <div className="space-y-3.5 text-xs text-slate-300 leading-relaxed animate-fade-in">
          <p>Configure Meta Webhook callbacks using endpoints below to capture live comments, story updates, and mentions:</p>
          
          <div className="space-y-2.5">
            <div>
              <label className="text-slate-450 text-[11px] font-mono text-slate-400 block mb-1">CALLBACK URL (POST & GET EVENTS)</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  readOnly 
                  value={webhookUrl}
                  className="bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-xs text-purple-300 font-mono flex-1 select-all outline-none" 
                />
                <button 
                  onClick={() => handleCopy(webhookUrl, "webhook")}
                  className="bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/20 rounded-lg px-3.5 text-xs font-semibold flex items-center gap-1 active:scale-95 transition"
                >
                  {copiedKey === 'webhook' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'webhook' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="text-slate-450 text-[11px] font-mono text-slate-400 block mb-1">VERIFY TOKEN (METAS SECURE handshake check)</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  readOnly 
                  value={verifyToken}
                  className="bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-xs text-purple-300 font-mono flex-1 select-all outline-none" 
                />
                <button 
                  onClick={() => handleCopy(verifyToken, "token")}
                  className="bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/20 rounded-lg px-3.5 text-xs font-semibold flex items-center gap-1 active:scale-95 transition"
                >
                  {copiedKey === 'token' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'token' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-slate-400 bg-white/[0.02] border border-white/5 rounded-xl p-4 mt-2">
            <h4 className="text-white font-semibold text-[11px] uppercase tracking-wider">Instructions inside Meta Dashboard:</h4>
            <ul className="list-decimal pl-5 space-y-1 text-[11.5px]">
              <li>Log in to <span className="text-slate-200">developers.facebook.com</span> and click "Create App" (Select 'Other' → 'Business').</li>
              <li>Add the <strong className="text-pink-400">Instagram Graph API</strong> product to your new application.</li>
              <li>Under "Webhooks", select <strong className="text-white">Instagram</strong> from dropdown, paste the Callback URL and Verify Token, then click "Verify and Save".</li>
              <li>Subscribe to webhook fields: <strong className="text-indigo-300">comments</strong>, <strong className="text-indigo-300">mentions</strong>, and <strong className="text-indigo-300">messages</strong>.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: "step_5",
      title: "Run a Trigger Sandbox Simulation Loop",
      desc: "Verify keyword checks and follow gates using simulated comment payloads.",
      completed: false,
      details: (
        <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
          <p>Ensure that everything runs perfectly. Create a Campaign under the <strong className="text-white font-semibold">DM Campaigns</strong> tab, specifying matching words line-by-line (e.g. "GIFT", "REBATE").</p>
          <p>Open <strong className="text-pink-400 font-semibold">Trigger Sandbox</strong>, type matching comments, and trigger events instantly. The sandbox analyzes comments, verifies follower statuses using API mocks, and dispatches the customized direct messages inside the simulated console.</p>
        </div>
      )
    }
  ]);

  const [expandedStep, setExpandedStep] = useState<string | null>("step_2");

  const toggleStepCompleted = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSteps(prev => prev.map(step => 
      step.id === id ? { ...step, completed: !step.completed } : step
    ));
  };

  // SQL code templates for Supabase DB
  const sqlTablesTemplate = `-- Azeel DM Production PostgreSQL Tables & Triggers Definition
-- Paste into Supabase SQL Editor to bootstrap your database instantly!

-- 1. Create Instagram Connected Accounts Table
CREATE TABLE instagram_accounts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  ig_username VARCHAR(100) UNIQUE NOT NULL,
  ig_profile_picture TEXT,
  followers_count INT DEFAULT 0,
  account_type VARCHAR(50) DEFAULT 'creator',
  meta_access_token TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create DM Automations Table (Campaign Workflows)
CREATE TABLE automations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(255) NOT NULL,
  trigger_type VARCHAR(55) DEFAULT 'comment_reply', -- comment_reply, story_mention
  trigger_source VARCHAR(55) DEFAULT 'any_post', -- any_post, specific_post
  specific_post_id VARCHAR(100),
  trigger_keywords TEXT[] DEFAULT '{}',
  trigger_on_any_comment BOOLEAN DEFAULT FALSE,
  dm_message_text TEXT NOT NULL,
  button_url VARCHAR(255),
  button_text VARCHAR(100),
  require_follow BOOLEAN DEFAULT FALSE,
  not_follower_message TEXT,
  status VARCHAR(20) DEFAULT 'active', -- active, paused
  dm_sent_count INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create Subscribers Database Table (Customer CRM)
CREATE TABLE subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  subscriber_username VARCHAR(100) NOT NULL,
  is_follower BOOLEAN DEFAULT FALSE,
  interaction_count INT DEFAULT 1,
  tags TEXT[] DEFAULT '{}',
  last_interaction_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT unique_user_and_subscriber UNIQUE(user_id, subscriber_username)
);

-- 4. Create Interaction Activity Logs Table
CREATE TABLE interaction_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  recipient_username VARCHAR(100) NOT NULL,
  trigger_comment TEXT,
  message_sent TEXT NOT NULL,
  was_follower BOOLEAN DEFAULT FALSE,
  status VARCHAR(20) DEFAULT 'sent', -- sent, skipped, failed
  error_message TEXT,
  sent_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);`;

  const sqlRLSTemplate = `-- Enable Row Level Security (RLS) and Create Authorization Policies
-- This isolates user databases securely so accounts cannot view each other's configurations.

-- 1. Enable RLS on all critical tables
ALTER TABLE instagram_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE automations ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE interaction_logs ENABLE ROW LEVEL SECURITY;

-- 2. Create Select/Insert/Update policies matched with Authenticated user_id
CREATE POLICY "Allow users to handle their own Instagram accounts" 
ON instagram_accounts FOR ALL TO authenticated 
USING (auth.uid() = user_id) 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Allow users to handle their own automations" 
ON automations FOR ALL TO authenticated 
USING (auth.uid() = user_id) 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Allow users to handle their own subscribers database" 
ON subscribers FOR ALL TO authenticated 
USING (auth.uid() = user_id) 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Allow users to read their own interaction logs" 
ON interaction_logs FOR ALL TO authenticated 
USING (auth.uid() = user_id) 
WITH CHECK (auth.uid() = user_id);`;

  // Code templates for Razorpay Integration
  const razorpayTemplate = `// Production Ready Razorpay Node.js Order & Verify Gateway
import Razorpay from 'razorpay';
import crypto from 'crypto';

// Initialize Razorpay Client (Keep credentials safe in server environments!)
const getRazorpayInstance = () => {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error('RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are required! Add in settings.');
  }
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

// API Endpoint 1: Create Order Route
export async function createOrder(req, res) {
  try {
    const { tier, currency = 'INR', isYearly } = req.body;
    const razorpay = getRazorpayInstance();

    // Calculate premium pricing arrays
    const amountInPaise = tier === 'pro' 
      ? (isYearly ? 800 * 12 * 100 : 999 * 100) // INR amount converted to Paise
      : 800 * 100;

    const options = {
      amount: amountInPaise,
      currency: currency,
      receipt: \`receipt_azeel_\${Date.now()}\`,
    };

    const order = await razorpay.orders.create(options);
    return res.status(200).json({ success: true, order });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

// API Endpoint 2: Payment Signature Verification Route
export async function verifyPayment(req, res) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    
    // Compute expected signature using local secret key
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature === razorpay_signature) {
      // Razorpay Payment Signature is valid. Securely upgrade user plan inside database.
      return res.status(200).json({ verified: true, message: "Payment successfully verified! Plan upgraded." });
    } else {
      return res.status(400).json({ verified: false, error: "Signature mismatch. Unproved payment attempt." });
    }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}`;

  // Google Auth Client template
  const googleAuthTemplate = `// Production Ready Supabase Google Auth Integration Manual
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Trigger Google Authentication Sign-In Dialog
export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin + '/dashboard',
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  });

  if (error) {
    console.error("Authentication trigger failed:", error.message);
    throw error;
  }
  return data;
}

// Check and Sync Authenticated User Session Inside React
export function useUserSession(onSessionUpdate: (user: any) => void) {
  React.useEffect(() => {
    // 1. Get snapshot initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      onSessionUpdate(session?.user ?? null);
    });

    // 2. Subscribe to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      onSessionUpdate(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);
}`;

  return (
    <div className="space-y-6">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h2 className="font-display font-bold text-2xl text-white">Primacy Interactive Setup Manual</h2>
          <p className="text-xs text-slate-400">Step-by-step masterclass guidelines on integrating Azeel DM client systems, Supabase DB tables, and payment processors.</p>
        </div>
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-mono">
          <Settings className="w-4 h-4 text-purple-400" />
          <span className="text-slate-300 text-[11px]">Server API Gateway: <span className="text-emerald-400 font-semibold uppercase">● Online</span></span>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-white/5 border border-white/10 rounded-xl p-1">
        <button
          onClick={() => setActiveTab('checklist')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition select-none cursor-pointer ${activeTab === 'checklist' ? 'bg-gradient-to-tr from-blue-500 to-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <Instagram className="w-4 h-4" />
          <span>Meta Setup</span>
        </button>
        <button
          onClick={() => setActiveTab('supabase')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition select-none cursor-pointer ${activeTab === 'supabase' ? 'bg-gradient-to-tr from-blue-500 to-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <Database className="w-4 h-4" />
          <span>Supabase DB Setup</span>
        </button>
        <button
          onClick={() => setActiveTab('razorpay')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition select-none cursor-pointer ${activeTab === 'razorpay' ? 'bg-gradient-to-tr from-blue-500 to-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Razorpay gateway</span>
        </button>
        <button
          onClick={() => setActiveTab('google_auth')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition select-none cursor-pointer ${activeTab === 'google_auth' ? 'bg-gradient-to-tr from-blue-500 to-purple-500 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
        >
          <Lock className="w-4 h-4" />
          <span>Google Auth Guide</span>
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'checklist' && (
        <div className="space-y-4 animate-fade-in text-left">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-5 mb-2">
            <h3 className="font-display font-medium text-white text-base mb-1.5">Instagram DM Webhook Callback Checklist</h3>
            <p className="text-xs text-slate-400 leading-normal">
              Azeel DM leverages high speed Meta Graph Webhooks to capture interactions within <strong className="text-pink-400 font-mono text-[11px]">1.5 seconds</strong>. Set up these five standard configurations to link your system profiles:
            </p>
          </div>

          <div className="space-y-4">
            {steps.map((step) => {
              const isOpen = expandedStep === step.id;
              return (
                <div 
                  key={step.id} 
                  className={`backdrop-blur-md bg-white/5 rounded-xl border transition ${isOpen ? 'border-purple-500/40 shadow-lg' : 'border-white/10 hover:border-white/20 hover:bg-white/10'}`}
                >
                  <div 
                    onClick={() => setExpandedStep(isOpen ? null : step.id)}
                    className="p-4 flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <button 
                        onClick={(e) => toggleStepCompleted(step.id, e)}
                        className="focus:outline-none shrink-0"
                        title="Toggle step completion"
                      >
                        {step.completed ? (
                          <CheckCircle className="w-5.5 h-5.5 text-emerald-500 fill-emerald-500/10" />
                        ) : (
                          <Circle className="w-5.5 h-5.5 text-slate-600 hover:text-purple-400" />
                        )}
                      </button>
                      <div className="text-left">
                        <h3 className={`font-semibold text-sm ${step.completed ? 'text-slate-400 line-through font-normal' : 'text-slate-200 font-medium'}`}>
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-400">{step.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {isOpen ? (
                        <ChevronDown className="w-4.5 h-4.5 text-slate-500" />
                      ) : (
                        <ChevronRight className="w-4.5 h-4.5 text-slate-500" />
                      )}
                    </div>
                  </div>

                  {isOpen && (
                    <div className="px-12 pb-5 pt-2 border-t border-white/10 text-left bg-white/5">
                      {step.details}
                      
                      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                        <button 
                          onClick={(e) => toggleStepCompleted(step.id, e)}
                          className={`text-[11px] font-semibold px-3 py-1.5 rounded-md cursor-pointer transition ${step.completed ? 'bg-white/5 text-slate-400 hover:text-white border border-white/10' : 'bg-purple-600/20 text-purple-300 hover:bg-purple-600 hover:text-white border border-purple-500/20'}`}
                        >
                          {step.completed ? "Mark as Incomplete" : "Mark Step Complete"}
                        </button>
                        
                        <span className="text-[10px] text-slate-500 font-mono">STEP_ID: {step.id.toUpperCase()}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Supabase PostgreSQL Tab */}
      {activeTab === 'supabase' && (
        <div className="space-y-5 animate-fade-in text-left">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                <Database className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-display font-medium text-white text-base">Supabase Database Structuring (PostgreSQL)</h3>
                <p className="text-xs text-slate-400">Complete SQL schema script with native Row Level Security (RLS) tables isolation guides.</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-normal mb-4">
              We leverage Supabase's absolute tenant isolation structures. By configuring policies matching the <code className="text-purple-300 bg-white/5 px-1 py-0.5 rounded font-mono text-[11px]">user_id</code> foreign key reference to Supabase Auth's <code className="text-purple-300 bg-white/5 px-1 py-0.5 rounded font-mono text-[11px]">auth.users</code>, client parameters remain completely private.
            </p>

            <div className="flex bg-white/5 p-1 rounded-lg border border-white/10 w-fit mb-4">
              <button
                onClick={() => setActiveSchemaTab('tables')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${activeSchemaTab === 'tables' ? 'bg-purple-600 text-white' : 'text-slate-400'}`}
              >
                1. Database Tables
              </button>
              <button
                onClick={() => setActiveSchemaTab('rls')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${activeSchemaTab === 'rls' ? 'bg-purple-600 text-white' : 'text-slate-400'}`}
              >
                2. Row Security Policies (RLS)
              </button>
            </div>

            {/* SQL Content code block container */}
            <div className="relative">
              <div className="absolute top-3 right-3 z-10">
                <button
                  onClick={() => handleCopy(activeSchemaTab === 'tables' ? sqlTablesTemplate : sqlRLSTemplate, "sql")}
                  className="bg-black/80 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white rounded-lg p-2 flex items-center gap-1.5 text-xs font-semibold transition active:scale-95"
                >
                  {copiedKey === 'sql' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{copiedKey === 'sql' ? 'Copied script' : 'Copy SQL Script'}</span>
                </button>
              </div>

              <pre className="bg-[#020617]/55 border border-white/5 p-5 rounded-xl font-mono text-[11px] text-slate-350 leading-relaxed overflow-x-auto max-h-[420px]">
                <code>{activeSchemaTab === 'tables' ? sqlTablesTemplate : sqlRLSTemplate}</code>
              </pre>
            </div>
            
            <div className="mt-4 p-4 bg-white/5 border border-white/10 rounded-xl flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-400 space-y-1">
                <p className="text-white font-medium">Why enable Row Level Security (RLS)?</p>
                <p>Without RLS policies, anyone accessing your anonymous public key can query all logs, connected profiles, and subscriber campaigns. Enabling RLS isolates user data securely.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Razorpay Gateway Tab */}
      {activeTab === 'razorpay' && (
        <div className="space-y-5 animate-fade-in text-left">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center border border-pink-500/20">
                <CreditCard className="w-5 h-5 text-pink-400" />
              </div>
              <div>
                <h3 className="font-display font-medium text-white text-base">Razorpay Payment Gateway Server Controller</h3>
                <p className="text-xs text-slate-400">Node JS code templates for authenticating secure payments, checkout hashing, and verification.</p>
              </div>
            </div>
            
            <p className="text-xs text-slate-300 leading-normal mb-4">
              Azeel DM utilizes high-conversion checkout mechanisms. Below is a production controller script. It calculates Paiais billing logic, initializes Razorpay's API Client, and double-checks payment signatures using Node's native HMAC decryption blocks.
            </p>

            <div className="relative">
              <div className="absolute top-3 right-3 z-10">
                <button
                  onClick={() => handleCopy(razorpayTemplate, "razorpay")}
                  className="bg-black/80 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white rounded-lg p-2 flex items-center gap-1.5 text-xs font-semibold transition active:scale-95"
                >
                  {copiedKey === 'razorpay' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{copiedKey === 'razorpay' ? 'Copied script' : 'Copy Node Controller'}</span>
                </button>
              </div>

              <pre className="bg-[#020617]/55 border border-white/5 p-5 rounded-xl font-mono text-[11px] text-indigo-200 leading-relaxed overflow-x-auto max-h-[380px]">
                <code>{razorpayTemplate}</code>
              </pre>
            </div>

            <div className="mt-4 p-4 bg-white/3 text-xs border border-white/10 rounded-xl">
              <h4 className="text-white font-medium mb-1 flex items-center gap-1">
                <span>⚡ How to embed Razorpay's Checkout Popup inside standard React components</span>
              </h4>
              <p className="text-slate-400 leading-normal mb-2">
                Simply import <code className="text-pink-300 bg-white/5 px-1 py-0.5 rounded font-mono text-[11.5px]">checkout.js</code> or utilize a custom script loading hook, then call options as follows:
              </p>
              <pre className="bg-black/40 p-2.5 rounded text-slate-400 font-mono text-[10px] overflow-x-auto">
{`const rzp_options = {
  key: "rzp_live_abc123", // Razorpay Key ID
  amount: order.amount,   // Fetched from Backend Order Route
  currency: "INR",
  order_id: order.id,     // Server order reference
  handler: async function (response) {
    // Dispatch to /api/billing/verify endpoint showing payment signature status checks!
  }
};`}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Google Auth Tab */}
      {activeTab === 'google_auth' && (
        <div className="space-y-5 animate-fade-in text-left">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                <Lock className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-display font-medium text-white text-base">Google Auth Integration and Client Handshake</h3>
                <p className="text-xs text-slate-400">Configure OAuth 2.0 Web applications console variables and listen to system login states.</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-normal mb-4">
              Google Auth enables secure passwordless logins. This integration matches your frontend with Supabase Auth providers instantly. Follow the blueprint below:
            </p>

            <div className="relative">
              <div className="absolute top-3 right-3 z-10">
                <button
                  onClick={() => handleCopy(googleAuthTemplate, "google")}
                  className="bg-black/80 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white rounded-lg p-2 flex items-center gap-1.5 text-xs font-semibold transition active:scale-95"
                >
                  {copiedKey === 'google' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{copiedKey === 'google' ? 'Copied logic' : 'Copy Frontend Service'}</span>
                </button>
              </div>

              <pre className="bg-[#020617]/55 border border-white/5 p-5 rounded-xl font-mono text-[11px] text-slate-350 leading-relaxed overflow-x-auto max-h-[380px]">
                <code>{googleAuthTemplate}</code>
              </pre>
            </div>

            <div className="mt-4 p-4 bg-white/3 border border-white/10 rounded-xl space-y-2 text-xs">
              <h4 className="text-white font-semibold">Google Cloud Credentials Setup Protocol: </h4>
              <ol className="list-decimal pl-5 space-y-1 text-slate-400">
                <li>Create or select a project in the <span className="text-white">Google Cloud Console</span>.</li>
                <li>Go to the <span className="text-white">OAuth consent screen</span> page, select External, fill in app name and support email.</li>
                <li>Go to the <span className="text-white">Credentials</span> page → select "Create Credentials" → "OAuth client ID" (Select "Web application").</li>
                <li>Under "Authorized redirect URIs", paste the authorization callback URL given by your Supabase Auth Providers console dashboard.</li>
                <li>Copy the Client ID and Secret back to Supabase settings and click Save!</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* Production Envs and Webhooks */}
      <div className="backdrop-blur-md bg-white/5 rounded-xl border border-white/10 p-5 text-left space-y-4">
        <div className="flex items-center gap-2.5">
          <Cpu className="w-5 h-5 text-pink-400" />
          <h3 className="font-display font-bold text-sm text-white">Full System Node.js Environment Manifest</h3>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Ensure these environment variables are correctly loaded inside your production server container configuration setup:
        </p>

        <div className="relative">
          <div className="absolute top-3 right-3 z-10">
            <button
              onClick={() => handleCopy(`META_APP_ID="your_meta_app_id"\nMETA_APP_SECRET="your_meta_app_secret"\nMETA_WEBHOOK_VERIFY_TOKEN="${verifyToken}"\nRAZORPAY_KEY_ID="rzp_live_abc123"\nRAZORPAY_KEY_SECRET="your_razorpay_secret"\nSUPABASE_URL="https://your_supabase_project.supabase.co"\nSUPABASE_SERVICE_ROLE_KEY="your_private_service_role_key"\nAPP_URL="${currentOrigin}"`, "envs")}
              className="bg-black hover:bg-slate-800 border border-white/10 text-slate-350 hover:text-white rounded px-2.5 py-1.5 text-[10.5px] font-semibold flex items-center gap-1 active:scale-95 transition"
            >
              {copiedKey === 'envs' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-400" />}
              <span>{copiedKey === 'envs' ? 'Copied variables' : 'Copy Env Template'}</span>
            </button>
          </div>

          <div className="bg-[#020617]/40 border border-white/5 p-4 rounded-lg font-mono text-slate-405 text-slate-400 text-xs space-y-1.5 overflow-x-auto pt-5">
            <p><span className="text-pink-500 font-semibold"># Meta Graph API Details</span></p>
            <p><span className="text-purple-300">META_APP_ID</span>="your_meta_app_id"</p>
            <p><span className="text-purple-300">META_APP_SECRET</span>="your_meta_password_secret"</p>
            <p><span className="text-purple-305 text-purple-300">META_WEBHOOK_VERIFY_TOKEN</span>="{verifyToken}"</p>
            <p><span className="text-pink-550 text-pink-500 font-semibold mt-2 block"># Payment Gateway credentials</span></p>
            <p><span className="text-amber-400">RAZORPAY_KEY_ID</span>="rzp_live_abc123"</p>
            <p><span className="text-amber-400">RAZORPAY_KEY_SECRET</span>="your_razorpay_secret_key"</p>
            <p><span className="text-indigo-400 font-semibold mt-2 block"># Database Credentials</span></p>
            <p><span className="text-cyan-400">SUPABASE_URL</span>="https://your_supabase_project.supabase.co"</p>
            <p><span className="text-cyan-400">SUPABASE_SERVICE_ROLE_KEY</span>="your_private_service_role_key"</p>
            <p><span className="text-slate-500 font-semibold mt-2 block"># Domain config</span></p>
            <p><span className="text-indigo-300">APP_URL</span>="{currentOrigin}"</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-indigo-400 hover:text-pink-400 transition cursor-pointer">
          <BookOpen className="w-4 h-4 text-indigo-400" />
          <span>Access Developer Guides for Facebook Graph API Integrations & Webhook Payloads</span>
        </div>
      </div>
    </div>
  );
}
