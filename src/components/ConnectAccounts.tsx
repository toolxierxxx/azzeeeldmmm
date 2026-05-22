/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Instagram, 
  CheckCircle, 
  HelpCircle, 
  Plus, 
  RefreshCw, 
  AlertTriangle, 
  UserCheck, 
  Key,
  ShieldCheck,
  Bookmark
} from 'lucide-react';
import { InstagramAccount } from '../types';

interface ConnectAccountsProps {
  accounts: InstagramAccount[];
  onConnect: (data: { ig_username: string; followers_count: number; account_type: 'business' | 'creator' }) => void;
}

export default function ConnectAccounts({ accounts, onConnect }: ConnectAccountsProps) {
  const [username, setUsername] = useState("");
  const [followerCount, setFollowerCount] = useState(1280);
  const [accType, setAccType] = useState<'business' | 'creator'>('creator');
  const [connectMethod, setConnectMethod] = useState<'oauth' | 'credentials'>('credentials');
  const [igPassword, setIgPassword] = useState("••••••••");
  const [showIgPassword, setShowIgPassword] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    
    setLoading(true);
    setTimeout(() => {
      onConnect({
        ig_username: username,
        followers_count: followerCount,
        account_type: accType
      });
      setUsername("");
      setIgPassword("••••••••");
      setFollowerCount(1280);
      setShowAddModal(false);
      setLoading(false);
    }, 1200);   
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-white">Connect Instagram Account</h2>
          <p className="text-xs text-slate-400">Manage your connected Facebook pages and Instagram Business credentials.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 transition select-none cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Connect New Profile</span>
        </button>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="backdrop-blur-xl bg-slate-900/90 border border-white/20 rounded-2xl w-full max-w-md p-6 relative text-left shadow-[0_22px_70px_rgba(0,0,0,0.7)]">
            <h3 className="font-display font-extrabold text-xl text-white mb-1.5 flex items-center gap-2">
              <Instagram className="w-5 h-5 text-pink-500 animate-pulse" />
              <span>Link Creator Profile</span>
            </h3>
            <p className="text-xs text-slate-400 mb-5 leading-relaxed">
              Integrate your professional Instagram Creator or Business account triggers with Azeel DM in seconds.
            </p>

            {/* Connection Tab controls */}
            <div className="flex bg-slate-950 border border-white/10 rounded-xl p-1 mb-5">
              <button
                type="button"
                onClick={() => setConnectMethod('credentials')}
                className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all ${
                  connectMethod === 'credentials' 
                    ? 'bg-gradient-to-tr from-purple-600 to-pink-500 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Username & Password
              </button>
              <button
                type="button"
                onClick={() => setConnectMethod('oauth')}
                className={`flex-1 py-2 text-center text-xs font-semibold rounded-lg transition-all ${
                  connectMethod === 'oauth' 
                    ? 'bg-gradient-to-tr from-purple-600 to-pink-500 text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Official Meta OAuth
              </button>
            </div>

            <form onSubmit={handleAuthorize} className="space-y-4">
              <div>
                <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">Instagram Account Username</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-500">@</span>
                  <input 
                    type="text" 
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-7 pr-4 py-2.5 text-xs text-white outline-none focus:border-pink-500 placeholder-slate-500"
                    placeholder="creative_chef_vids"
                  />
                </div>
              </div>

              {connectMethod === 'credentials' && (
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Instagram Password</label>
                    <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">🔒 SSL Secured proxy</span>
                  </div>
                  <div className="relative">
                    <input 
                      type={showIgPassword ? "text" : "password"} 
                      required
                      value={igPassword}
                      onChange={(e) => setIgPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-pink-500 font-mono"
                      placeholder="instagram password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowIgPassword(!showIgPassword)}
                      className="absolute right-3.5 top-2.5 text-slate-500 hover:text-slate-350"
                    >
                      {showIgPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">Followers Count</label>
                  <input 
                    type="number" 
                    required
                    value={followerCount}
                    onChange={(e) => setFollowerCount(Number(e.target.value))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-pink-500"
                    placeholder="1280"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block mb-1">Account Category Type</label>
                  <select 
                    value={accType}
                    onChange={(e) => setAccType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-pink-500"
                  >
                    <option value="creator">Creator Profile</option>
                    <option value="business">Business Page</option>
                  </select>
                </div>
              </div>

              {connectMethod === 'credentials' ? (
                <div className="bg-purple-950/20 border border-purple-500/20 p-3 rounded-xl flex items-start gap-2 text-[10px] text-slate-400 leading-relaxed font-sans">
                  <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <p>
                    <strong>Encrypted Proxy Connection:</strong> Azeel DM secures Instagram credentials via standard pg_crypto AES-256 RLS encryption pipelines. Tokens are managed server-side.
                  </p>
                </div>
              ) : (
                <div className="bg-white/5 border border-white/10 p-3 rounded-lg flex items-start gap-2 text-[10px] text-slate-400 leading-relaxed font-sans">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <p>By connecting, you grant Azeel DM permissions to read comments, story mention webhooks, and send automated direct messages via Meta Developer Handshake tokens.</p>
                </div>
              )}

              <div className="flex gap-2.5 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 px-4 py-2.5 rounded-lg text-xs font-semibold border border-white/10 flex-1"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-4 py-2.5 rounded-lg text-xs font-extrabold shadow flex-1 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <span>Synchronize Profile</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Account Cards list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {accounts.map((acc) => (
          <div key={acc.id} className="backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 p-5 flex flex-col justify-between hover:border-white/20 hover:bg-white/10 transition">
            <div className="flex items-start justify-between">
              <div className="flex gap-3.5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 p-0.5 relative shrink-0">
                  <img 
                    src={acc.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60"} 
                    className="w-full h-full object-cover rounded-full" 
                    alt={acc.ig_username}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5.5 h-5.5 rounded-full bg-pink-600 flex items-center justify-center border-2 border-slate-950">
                    <Instagram className="w-2.5 h-2.5 text-white" />
                  </div>
                </div>
                
                <div>
                  <h3 className="font-display font-bold text-sm text-slate-100 flex items-center gap-1">
                    @{acc.ig_username}
                    <span className="w-3 h-3 bg-blue-500 rounded-full text-[7px] text-white flex items-center justify-center font-bold font-mono">✓</span>
                  </h3>
                  <p className="text-xs text-slate-400 capitalize mt-0.5">{acc.account_type} Account</p>
                  
                  <div className="flex items-center gap-3.5 mt-3 text-[10px] font-mono text-slate-500">
                    <span className="text-slate-300 font-semibold">{acc.followers_count.toLocaleString()} followers</span>
                    <span>● Token expires in 59 days</span>
                  </div>
                </div>
              </div>

              <span className="bg-emerald-950/80 border border-emerald-500/20 text-emerald-400 text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded-full">
                Active
              </span>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-slate-300">
                <UserCheck className="w-4 h-4 text-purple-400" />
                <span>Facebook Handshake Page: <strong className="text-slate-100">Creative Chef Co.</strong></span>
              </div>
              <button 
                type="button" 
                title="Refresh meta token link"
                className="text-slate-400 hover:text-white transition flex items-center justify-center p-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}

        {/* Empty add placeholders */}
        {accounts.length < 3 && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="backdrop-blur bg-white/5 border border-dashed border-white/10 rounded-2xl p-10 flex flex-col items-center justify-center text-center gap-3 hover:border-white/20 hover:bg-white/10 transition duration-300 select-none cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
              <Plus className="w-5 h-5 text-slate-300" />
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-200 block">Link Multiple Accounts</span>
              <span className="text-[10px] text-slate-450 text-slate-400 block max-w-xs mt-0.5 font-sans">Automate and separate messaging scopes for second brands.</span>
            </div>
          </button>
        )}
      </div>

      {accounts.length > 0 && (
        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-extrabold text-lg text-white">Synced Media Feed</h3>
              <p className="text-xs text-slate-400">Showing active Reels and Posts fetched directly from Connected Creator profiles.</p>
            </div>
            <div className="bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-xs px-3 py-1 rounded-full font-mono flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Real-time Syncing</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/*
             * --- DEV NOTICE: SIMULATED INSTAGRAM MEDIA FEED ---
             * This static array simulates real-time Instagram Reels and Posts.
             * To transition this to live production data, invoke the following API route:
             * 
             * fetch("/api/instagram/media?account=" + account.ig_username)
             *   .then(res => res.json())
             *   .then(data => setMedia(data));
             * 
             * On the backend (server.ts), retrieve this on behalf of the customer via:
             * GET https://graph.facebook.com/v19.0/{instagram-business-id}/media?fields=id,caption,media_type,media_url,like_count,comments_count,permalink&access_token={access_token}
             */}
            {[
              {
                id: "post_reels_1",
                type: "Reel 🎥",
                likes: "12.4K",
                comments: 485,
                image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
                caption: "This healthy salad recipe will transform your high-protein meal preps! Comment 'RECIPE' below and I'll send you the detail parameters to your DM. 👨‍🍳🥗",
                campaign: "Healthy E-Book Giveaway"
              },
              {
                id: "post_reels_2",
                type: "Post 📸",
                likes: "8.9K",
                comments: 240,
                image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80",
                caption: "Tuned this scenic alpine lake in Austria last week. Comment 'TRAVEL' to get my custom 7-day budget travel planner and secret map coordinates! 🏔️✈️",
                campaign: "Austria Budget Map"
              },
              {
                id: "post_reels_3",
                type: "Reel 🎥",
                likes: "15.8K",
                comments: 612,
                image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80",
                caption: "Write developer clean code in 2026. My 12 master rules of VSCode productivity inside. Comment 'VSCODE' to download the master cheatsheet instantly!",
                campaign: "VSCode cheatsheet bundle"
              }
            ].map((feed, idx) => (
              <div key={feed.id} className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition flex flex-col justify-between group">
                <div className="relative aspect-[4/3] bg-slate-950">
                  <img src={feed.image} className="w-full h-full object-cover group-hover:scale-102 transition duration-500" alt="Instagram media thumbnail" referrerPolicy="no-referrer" />
                  <span className="absolute top-3 left-3 bg-slate-950/80 text-white font-mono font-bold text-[10px] px-2.5 py-0.5 rounded-full select-none">
                    {feed.type}
                  </span>
                  
                  {feed.campaign && (
                    <span className="absolute bottom-3 right-3 bg-purple-600 border border-purple-400 text-white font-sans font-bold text-[10px] px-2.5 py-1 rounded-full shadow-md select-none">
                      🎯 Active DM: {feed.campaign}
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-3">
                  <p className="text-xs text-slate-305 text-slate-300 line-clamp-2 leading-relaxed italic text-left">
                    "{feed.caption}"
                  </p>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-white/5 pt-3">
                    <span className="flex items-center gap-1.5">
                      <strong>❤️ {feed.likes}</strong> likes
                    </span>
                    <span className="flex items-center gap-1.5">
                      <strong>💬 {feed.comments}</strong> comments
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      alert(`Configure a new targeted campaign for this post triggers instantly inside 'DM Campaigns' tab! Ready preset matched to: '${feed.id}'.`);
                    }}
                    className="w-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-pink-500/30 text-white text-[11px] font-bold py-2 rounded-xl transition cursor-pointer select-none active:scale-98"
                  >
                    Configure Custom Trigger Keyword
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Meta Requirements Checker panel info */}
      <div className="backdrop-blur-md bg-white/5 rounded-xl border border-white/10 p-5 mt-8 text-left space-y-3">
        <div className="flex items-center gap-2 text-pink-400">
          <AlertTriangle className="w-5 h-5" />
          <h4 className="font-display font-extrabold text-sm text-white">Meta Developer App Requirements Checklist</h4>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed font-sans">
          Before taking campaign automations live to your real production audience, check that your Meta Developers Panel has approved these access privileges:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300 pt-2">
          <div className="flex items-start gap-2 bg-white/5 p-3 rounded-lg border border-white/5 hover:border-white/10 transition">
            <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block">instagram_basic</span>
              <span className="text-[10px] text-slate-500">Allows reading basic business profile metadata.</span>
            </div>
          </div>

          <div className="flex items-start gap-2 bg-white/5 p-3 rounded-lg border border-white/5 hover:border-white/10 transition">
            <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block">instagram_manage_messages</span>
              <span className="text-[10px] text-slate-500">Allows sending automated DM messages to commenting prospects.</span>
            </div>
          </div>

          <div className="flex items-start gap-2 bg-white/5 p-3 rounded-lg border border-white/5 hover:border-white/10 transition">
            <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block">instagram_manage_comments</span>
              <span className="text-[10px] text-slate-500">Allows matching triggers and replying publicly on comment threads.</span>
            </div>
          </div>

          <div className="flex items-start gap-2 bg-white/5 p-3 rounded-lg border border-white/5 hover:border-white/10 transition">
            <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block">pages_show_list</span>
              <span className="text-[10px] text-slate-500">Required to identify the Instagram Page linked to your Facebook Page.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
