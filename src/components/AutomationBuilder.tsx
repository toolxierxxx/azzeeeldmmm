/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  HelpCircle, 
  MessageSquare, 
  Instagram, 
  MousePointer, 
  Plus, 
  Trash2, 
  X, 
  ShieldAlert,
  Smartphone,
  Sparkles,
  Link as LinkIcon
} from 'lucide-react';
import { Automation, TriggerType, TriggerSource, KeywordMatchType, NotFollowerAction, DMButton } from '../types';

interface AutomationBuilderProps {
  onBack: () => void;
  onSave: (campaign: Partial<Automation>) => void;
  editingCampaign?: Automation | null;
}

export default function AutomationBuilder({ onBack, onSave, editingCampaign }: AutomationBuilderProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(editingCampaign?.name || "New E-Book Promo Campaign");
  const [triggerType, setTriggerType] = useState<TriggerType>(editingCampaign?.trigger_type || 'comment');
  const [triggerSource, setTriggerSource] = useState<TriggerSource>(editingCampaign?.trigger_source || 'any_post');
  const [postId, setPostId] = useState(editingCampaign?.post_id || "");
  
  // Keywords
  const [keywordInput, setKeywordInput] = useState("");
  const [keywords, setKeywords] = useState<string[]>(editingCampaign?.trigger_keywords || ["RECIPE"]);
  const [matchType, setMatchType] = useState<KeywordMatchType>(editingCampaign?.keyword_match_type || 'contains');
  const [triggerAnyComment, setTriggerAnyComment] = useState(editingCampaign?.trigger_on_any_comment || false);

  // Follower Gate config
  const [requireFollow, setRequireFollow] = useState(editingCampaign?.require_follow || false);
  const [notFollowerAction, setNotFollowerAction] = useState<NotFollowerAction>(editingCampaign?.not_follower_action || 'send_follow_message');
  const [notFollowerMessage, setNotFollowerMessage] = useState(editingCampaign?.not_follower_message || "Hey! 👨‍🍳 I’d love to send you the free booklet, but it looks like you don't follow me yet. Tap follow on my profile and reply with the keyword again to get it instantly!");

  // Main DM Message
  const [dmMessage, setDmMessage] = useState(editingCampaign?.dm_message || "Here is your exclusive Free Recipe Booklet! 📖 Inside you'll find 15 quick dinner recipes under 30 minutes! Let me know what you think.");
  const [dmMessageType, setDmMessageType] = useState<'text' | 'button' | 'quick_reply'>(editingCampaign?.dm_message_type || 'button');
  const [buttons, setButtons] = useState<DMButton[]>(editingCampaign?.dm_buttons || [
    { title: "Download PDF", url: "https://example.com/ebook.pdf", type: 'web_url' }
  ]);
  
  // Custom button creatorState
  const [btnTitle, setBtnTitle] = useState("");
  const [btnUrl, setBtnUrl] = useState("");

  // Auto-replies
  const [autoReplyComment, setAutoReplyComment] = useState(editingCampaign?.auto_reply_comment || false);
  const [commentReplyText, setCommentReplyText] = useState(editingCampaign?.comment_reply_text || "Sent you a DM! Check your messages 📬");
  const [hideTriggerComment, setHideTriggerComment] = useState(editingCampaign?.hide_trigger_comment || false);

  // Error handling
  const [error, setError] = useState("");

  const handleAddKeyword = () => {
    const cleaned = keywordInput.trim().toUpperCase();
    if (cleaned && !keywords.includes(cleaned)) {
      setKeywords([...keywords, cleaned]);
      setKeywordInput("");
    }
  };

  const handleRemoveKeyword = (index: number) => {
    setKeywords(keywords.filter((_, idx) => idx !== index));
  };

  const handleAddButton = () => {
    if (!btnTitle.trim() || !btnUrl.trim()) return;
    setButtons([...buttons, { title: btnTitle.trim(), url: btnUrl.trim(), type: 'web_url' }]);
    setBtnTitle("");
    setBtnUrl("");
  };

  const handleRemoveButton = (index: number) => {
    setButtons(buttons.filter((_, idx) => idx !== index));
  };

  // Insert variable tag
  const handleInsertTag = (tag: string) => {
    setDmMessage(prev => prev + ` ${tag}`);
  };

  const handleSaveCampaign = () => {
    if (!name.trim()) {
      setError("Please specify a campaign name");
      return;
    }
    if (!triggerAnyComment && triggerType !== 'story_mention' && keywords.length === 0) {
      setError("Please add at least one trigger keyword, or toggle 'Trigger on any comment'.");
      return;
    }
    if (!dmMessage.trim()) {
      setError("Please enter your automated Instagram DM message contents");
      return;
    }

    const campaignData: Partial<Automation> = {
      ...(editingCampaign?.id ? { id: editingCampaign.id } : {}),
      name,
      status: editingCampaign?.status || 'active',
      trigger_type: triggerType,
      trigger_source: triggerSource,
      post_id: postId,
      trigger_keywords: keywords,
      keyword_match_type: matchType,
      trigger_on_any_comment: triggerAnyComment,
      require_follow: requireFollow,
      not_follower_action: notFollowerAction,
      not_follower_message: notFollowerMessage,
      dm_message: dmMessage,
      dm_message_type: dmMessageType,
      dm_buttons: buttons,
      auto_reply_comment: autoReplyComment,
      comment_reply_text: commentReplyText,
      hide_trigger_comment: hideTriggerComment
    };

    onSave(campaignData);
  };

  // Render Mobile Inbox bubble Preview
  const renderMockupDMs = () => {
    return (
      <div className="space-y-3.5">
        {/* If requireFollow gate is on, preview first */}
        {requireFollow && (
          <div className="self-start text-left max-w-[85%]">
            <div className="bg-slate-800 text-slate-400 text-[10px] px-2 py-0.5 rounded-full inline-block mb-1">Follower Verification Gate (Simulated Fail)</div>
            <div className="bg-slate-900 text-white p-3 rounded-2xl rounded-tl-sm text-xs border border-slate-800 shadow-sm leading-relaxed">
              {notFollowerAction === 'skip' ? (
                <em className="text-slate-500 font-serif italic">Silent Skip. (No message is sent if they do not follow)</em>
              ) : (
                notFollowerMessage
              )}
            </div>
          </div>
        )}

        {/* Regular DM bubble preview */}
        <div className="self-end text-left max-w-[85%] ml-auto">
          <div className="bg-rose-500/10 text-rose-300 text-[10px] px-2 py-0.5 rounded-full inline-block mb-1">Main Automation Response</div>
          <div className="bg-gradient-to-tr from-purple-600 to-indigo-600 text-white p-3.5 rounded-2xl rounded-tr-sm text-xs shadow-md leading-relaxed">
            {dmMessage || "Start composing your DM in step 4 to see real-time preview details!"}
          </div>
          
          {/* Action buttons list */}
          {buttons.length > 0 && (
            <div className="mt-1 space-y-1">
              {buttons.map((btn, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-950/80 border border-slate-800 text-center py-2 rounded-xl text-[11px] font-semibold text-slate-200 flex items-center justify-center gap-1.5 hover:bg-slate-900 transition"
                >
                  <LinkIcon className="w-3 h-3 text-pink-400" />
                  <span>{btn.title || `Button ${idx + 1}`}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Comment Public Reply representation */}
        {autoReplyComment && (
          <div className="bg-purple-950/20 border border-purple-500/20 p-2.5 rounded-lg text-left text-[11px] mt-4 space-y-1 bg-slate-900 border border-slate-800">
            <span className="text-[9px] font-mono text-pink-400 font-bold uppercase tracking-wider block">💬 Simulated comment public reply</span>
            <div className="flex items-center gap-1">
              <span className="font-semibold text-white">@creative_chef:</span>
              <span className="text-slate-300">{commentReplyText}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="hover:bg-slate-900 border border-slate-800 p-2 rounded-lg transition"
          >
            <ArrowLeft className="w-4 h-4 text-slate-300" />
          </button>
          <div>
            <h2 className="font-display font-bold text-xl text-white">
              {editingCampaign ? "Edit Campaign Automation" : "Create New Campaign"}
            </h2>
            <p className="text-xs text-slate-400">Step-by-step visual DM funnel config wizard.</p>
          </div>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-850 px-3 py-1.5 rounded-xl">
          {[1, 2, 3, 4].map((s) => (
            <div 
              key={s} 
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${step === s ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white scale-110' : step > s ? 'bg-slate-850 text-emerald-400' : 'bg-slate-900 text-slate-500'}`}
            >
              {step > s ? <Check className="w-3 h-3" /> : s}
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div className="bg-red-950/40 border border-red-500/20 rounded-xl p-4 text-xs text-red-200 flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-red-400 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Main Grid: Config options on the Left, Live iPhone preview on the Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column Builder */}
        <div className="lg:col-span-7 bg-slate-950 rounded-2xl border border-slate-850 p-6 space-y-6 text-left">
          
          {/* Campaign Name Header (Constant across steps) */}
          <div>
            <label className="text-xs text-slate-400 block mb-1">Campaign Title Label:</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:border-purple-500/60 outline-none font-medium" 
              placeholder="e.g. VIP Chef eBook Giveaway"
            />
          </div>

          <hr className="border-slate-900" />

          {/* STEP 1: SELECT TRIGGER TYPE */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-200">Step 1: Choose Interaction Trigger Type</h3>
                <p className="text-xs text-slate-500">Pick how your Instagram prospect will initiate the campaign.</p>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                
                {/* Comment reply Trigger */}
                <button
                  onClick={() => {
                    setTriggerType('comment');
                    setError("");
                  }}
                  className={`p-4 rounded-xl border text-left transition ${triggerType === 'comment' ? 'bg-purple-950/20 border-purple-500/50' : 'bg-slate-900/40 border-slate-850 hover:border-slate-800'}`}
                >
                  <div className="flex gap-3">
                    <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-4.5 h-4.5 text-purple-400" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">Comments on Post or Reel</span>
                      <span className="text-[11px] text-slate-400 block mt-1">Triggers when a prospect comments specified keywords on Reels or picture posts. Boosts post engagement!</span>
                    </div>
                  </div>
                </button>

                {/* DM Keyword Trigger */}
                <button
                  onClick={() => {
                    setTriggerType('dm_keyword');
                    setError("");
                  }}
                  className={`p-4 rounded-xl border text-left transition ${triggerType === 'dm_keyword' ? 'bg-pink-950/20 border-pink-500/50' : 'bg-slate-900/40 border-slate-850 hover:border-slate-800'}`}
                >
                  <div className="flex gap-3">
                    <div className="w-9 h-9 rounded-lg bg-pink-500/10 flex items-center justify-center shrink-0">
                      <Instagram className="w-4.5 h-4.5 text-pink-400" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">Direct Message (DM) Keywords</span>
                      <span className="text-[11px] text-slate-400 block mt-1">Triggers when prospects send a private message containing exact prompt triggers. Great for story CTA conversion.</span>
                    </div>
                  </div>
                </button>

                {/* Story Mention Trigger */}
                <button
                  onClick={() => {
                    setTriggerType('story_mention');
                    setError("");
                  }}
                  className={`p-4 rounded-xl border text-left transition ${triggerType === 'story_mention' ? 'bg-amber-950/20 border-amber-500/50' : 'bg-slate-900/40 border-slate-850 hover:border-slate-800'}`}
                >
                  <div className="flex gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4.5 h-4.5 text-amber-400" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">Story Mention Shoutout</span>
                      <span className="text-[11px] text-slate-400 block mt-1">Triggers when prospects mention your @handle in their Stories. Instantly converts UGC shares with discount incentives.</span>
                    </div>
                  </div>
                </button>
              </div>

              {triggerType === 'comment' && (
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-850/80 space-y-3">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest block">Comment Source Criteria:</span>
                  <div className="grid grid-cols-2 gap-3.5">
                    <button
                      type="button"
                      onClick={() => setTriggerSource('any_post')}
                      className={`py-2 px-3.5 rounded-lg border text-xs font-semibold hover:border-slate-700 transition ${triggerSource === 'any_post' ? 'bg-purple-600/15 border-purple-500/60 text-purple-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}
                    >
                      Any Post / Reel
                    </button>
                    <button
                      type="button"
                      onClick={() => setTriggerSource('specific_post')}
                      className={`py-2 px-3.5 rounded-lg border text-xs font-semibold hover:border-slate-700 transition ${triggerSource === 'specific_post' ? 'bg-purple-600/15 border-purple-500/60 text-purple-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}
                    >
                      Specific Post ID
                    </button>
                  </div>

                  {triggerSource === 'specific_post' && (
                    <div className="space-y-1 mt-3">
                      <label className="text-[10px] text-slate-400">Instagram Media URL or Media ID:</label>
                      <input 
                        type="text" 
                        value={postId}
                        onChange={(e) => setPostId(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-purple-500"
                        placeholder="e.g. CgS78_Yt6P1"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 2: SET PAYLOAD KEYWORDS */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-200">Step 2: Add Trigger Keywords</h3>
                <p className="text-xs text-slate-500">Add key phrases that drive the automated reply payload.</p>
              </div>

              {triggerType === 'comment' && (
                <div className="flex items-center gap-2 bg-slate-900 border border-slate-800/60 p-3 rounded-lg">
                  <input 
                    type="checkbox" 
                    id="triggerAnyComment" 
                    checked={triggerAnyComment}
                    onChange={(e) => setTriggerAnyComment(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-800 text-purple-500 focus:ring-0 cursor-pointer"
                  />
                  <label htmlFor="triggerAnyComment" className="text-xs text-slate-300 hover:text-white cursor-pointer select-none">
                    Trigger on ANY comment (No keyword filters required!)
                  </label>
                </div>
              )}

              {!triggerAnyComment && triggerType !== 'story_mention' ? (
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Trigger Match Configuration:</span>
                    <div className="grid grid-cols-3 gap-2">
                      {(['exact', 'contains', 'starts_with'] as KeywordMatchType[]).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setMatchType(type)}
                          className={`py-1.5 rounded text-[11px] font-mono uppercase tracking-wider border hover:border-slate-700 transition ${matchType === type ? 'bg-pink-600/10 border-pink-500/40 text-pink-400' : 'bg-slate-900 border-slate-850 text-slate-400'}`}
                        >
                          {type.replace("_", " ")}
                        </button>
                      ))}
                    </div>
                  </div>

                  <hr className="border-slate-900" />

                  <div className="space-y-2">
                    <label className="text-[11px] text-slate-400">Trigger Keywords List (Uppercase Recommended):</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={keywordInput}
                        onChange={(e) => setKeywordInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddKeyword())}
                        className="bg-slate-905 border border-slate-850 rounded-lg px-3 py-2 text-xs text-indigo-300 font-mono outline-none flex-1 focus:border-purple-500"
                        placeholder="e.g. VIPCODE, DISCOUNTPDF, PRICE"
                      />
                      <button 
                        type="button"
                        onClick={handleAddKeyword}
                        className="bg-purple-600 hover:bg-purple-500 font-semibold text-white px-4 py-2 rounded-lg text-xs"
                      >
                        Add
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {keywords.length === 0 ? (
                        <span className="text-xs text-slate-500 italic">No keywords added yet. Add one above!</span>
                      ) : (
                        keywords.map((kw, idx) => (
                          <div key={idx} className="bg-purple-950/40 border border-purple-500/30 text-purple-300 px-3 py-1 rounded-full text-xs font-mono flex items-center gap-1.5">
                            <span>{kw}</span>
                            <button 
                              onClick={() => handleRemoveKeyword(idx)}
                              className="hover:text-pink-400 transition"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-850 text-center text-xs text-slate-400">
                  {triggerType === 'story_mention' ? (
                    <span>Story mentions automatically trigger on ANY shoutout tagging your profile handle. No keyword configurations required!</span>
                  ) : (
                    <span>Trigger Any Comment is enabled. This campaign will fire on every single comment registered on your target posts!</span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 3: CONFIGURE FOLLOWER GAITING */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-200">Step 3: Establish Follow-Gate Check</h3>
                <p className="text-xs text-slate-500">Require automated DM targets to follow your feed prior to receipt.</p>
              </div>

              <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-4 rounded-xl">
                <div>
                  <span className="text-xs font-semibold text-slate-200 block">Require Audience Follow Check</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Increases organic follower metrics drastically.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setRequireFollow(!requireFollow)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors focus:ring-0 ${requireFollow ? 'bg-purple-600' : 'bg-slate-800'}`}
                >
                  <p className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${requireFollow ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
              </div>

              {requireFollow && (
                <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-850 space-y-4">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-2">Failure Action Strategy:</span>
                    <div className="grid grid-cols-1 gap-2">
                      <button
                        type="button"
                        onClick={() => setNotFollowerAction('skip')}
                        className={`py-2 px-3.5 rounded-lg border text-xs text-left transition ${notFollowerAction === 'skip' ? 'bg-purple-600/15 border-purple-500/60 text-purple-300' : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800'}`}
                      >
                        <span className="font-semibold block">A. Skip Entire Workflow</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">Ignore non-followers entirely. Do not send any warnings, comments, or DMs.</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setNotFollowerAction('send_follow_message')}
                        className={`py-2 px-3.5 rounded-lg border text-xs text-left transition ${notFollowerAction === 'send_follow_message' ? 'bg-purple-600/15 border-purple-500/60 text-purple-300' : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800'}`}
                      >
                        <span className="font-semibold block">B. Send customized gate message</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">Prompt the prospect to follow you first to unlock the resource download.</span>
                      </button>
                    </div>
                  </div>

                  {notFollowerAction === 'send_follow_message' && (
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400">Custom Gated Follow Call-to-Action:</label>
                      <textarea 
                        value={notFollowerMessage}
                        onChange={(e) => setNotFollowerMessage(e.target.value)}
                        className="w-full h-24 bg-slate-950 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-purple-400 resize-none font-sans"
                        placeholder="Tell them to follow and reply again..."
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 4: COMPOSE AUTOMATED MESSAGE */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-200">Step 4: Compose Automated DM + Comments Reply</h3>
                <p className="text-xs text-slate-500">Edit the message bubble templates dispatched to eligible leads.</p>
              </div>

              {/* Tag Injectors */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Insert Tags / Dynamic Tokens:</span>
                <div className="flex gap-2.5">
                  <button 
                    type="button" 
                    onClick={() => handleInsertTag("{{first_name}}")}
                    className="bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded text-[11px] font-mono hover:text-white"
                  >
                    + {"{{first_name}}"}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleInsertTag("{{username}}")}
                    className="bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded text-[11px] font-mono hover:text-white"
                  >
                    + {"{{username}}"}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleInsertTag("{{post_url}}")}
                    className="bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded text-[11px] font-mono hover:text-white"
                  >
                    + {"{{post_url}}"}
                  </button>
                </div>
              </div>

              {/* Message Content */}
              <div className="space-y-1">
                <label className="text-xs text-slate-400">Automated Message Bubble Text:</label>
                <textarea 
                  value={dmMessage}
                  onChange={(e) => setDmMessage(e.target.value)}
                  className="w-full h-28 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-purple-400 resize-none"
                  placeholder="Craft your ManyChat style response here..."
                />
              </div>

              {/* Configure DM Call to action buttons */}
              <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-xl space-y-3">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Configure DM CTA Link Buttons ({buttons.length}/3 max):</span>
                
                {buttons.length > 0 && (
                  <div className="space-y-1.5">
                    {buttons.map((btn, idx) => (
                      <div key={idx} className="bg-slate-950 p-2.5 rounded-lg border border-slate-850 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <LinkIcon className="text-indigo-400 w-3.5 h-3.5" />
                          <span className="font-semibold text-white">{btn.title}</span>
                          <span className="text-[10px] font-mono text-slate-500">({btn.url})</span>
                        </div>
                        <button 
                          onClick={() => handleRemoveButton(idx)}
                          className="text-slate-500 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {buttons.length < 3 && (
                  <div className="space-y-2 mt-2 pt-2 border-t border-slate-900/60">
                    <div className="grid grid-cols-2 gap-2">
                      <input 
                        type="text" 
                        value={btnTitle}
                        onChange={(e) => setBtnTitle(e.target.value)}
                        placeholder="Button Title (e.g. Download PDF)" 
                        className="bg-slate-950 border border-slate-850 rounded px-2 py-1.5 text-xs text-white"
                      />
                      <input 
                        type="text" 
                        value={btnUrl}
                        onChange={(e) => setBtnUrl(e.target.value)}
                        placeholder="Link URL (e.g. https://...)" 
                        className="bg-slate-950 border border-slate-850 rounded px-2 py-1.5 text-xs text-white"
                      />
                    </div>
                    <button 
                      type="button"
                      onClick={handleAddButton}
                      className="text-[11px] font-semibold text-purple-400 flex items-center gap-1 active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Link Button
                    </button>
                  </div>
                )}
              </div>

              {/* Post comment Public Auto Reply Integration */}
              {triggerType === 'comment' && (
                <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-xl space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block font-sans">Automatic Reply to Comment (Public)</span>
                      <span className="text-[10px] text-slate-500 block">Leaves a public reply on the commenter's thread.</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAutoReplyComment(!autoReplyComment)}
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors focus:ring-0 ${autoReplyComment ? 'bg-pink-600' : 'bg-slate-800'}`}
                    >
                      <p className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${autoReplyComment ? 'translate-x-4' : 'translate-x-0'}`} />
                    </button>
                  </div>

                  {autoReplyComment && (
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400">Public Reply Text:</span>
                      <input 
                        type="text" 
                        value={commentReplyText}
                        onChange={(e) => setCommentReplyText(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 text-xs text-white focus:border-pink-500/50 outline-none"
                        placeholder="e.g. Sent you a DM! Check your requests bucket 📬"
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="hideTriggerComment" 
                      checked={hideTriggerComment}
                      onChange={(e) => setHideTriggerComment(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-800 text-purple-500 focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="hideTriggerComment" className="text-[11px] text-slate-400 hover:text-white cursor-pointer select-none">
                      Hide original trigger comment (Keeps your post feed clean)
                    </label>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Navigation controls */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-900">
            <button 
              type="button"
              disabled={step === 1}
              onClick={() => setStep(step - 1)}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg text-xs font-semibold border border-slate-800 transition disabled:opacity-30 disabled:pointer-events-none"
            >
              Previous Step
            </button>

            {step < 4 ? (
              <button 
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold shadow flex items-center gap-1.5 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button 
                type="button"
                onClick={handleSaveCampaign}
                className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white rounded-lg text-xs font-bold shadow-lg shadow-purple-950/20 flex items-center gap-1.5 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Save & Activate Campaign</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Live Mockup View */}
        <div className="lg:col-span-5 bg-slate-950 rounded-2xl border border-slate-850 p-6 flex flex-col items-center">
          <div className="flex items-center gap-2 self-start text-xs font-display font-semibold text-slate-300 mb-4 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
            <Smartphone className="w-4 h-4 text-pink-500" />
            <span>Interactive Mobile Sandbox Mockup</span>
          </div>

          {/* Outer phone layout card */}
          <div className="w-[276px] h-[550px] bg-black border-[5px] border-slate-850 rounded-[30px] p-2.5 relative shadow-2xl flex flex-col justify-between selection:bg-rose-500/30 overflow-hidden">
            
            {/* Camera notch notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-b-xl z-25 flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-slate-900/80 mr-4" />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-950/80" />
            </div>

            {/* Inner Chat viewport */}
            <div className="bg-[#0b0c10] w-full h-full rounded-[22px] flex flex-col justify-between pt-5 pb-2 overflow-hidden text-[10px]">
              
              {/* Instagram header chat profile bar */}
              <div className="p-2 border-b border-slate-900 bg-slate-950/80 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 p-0.5">
                    <img 
                      src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=60" 
                      className="w-full h-full object-cover rounded-full" 
                      alt="Avatar"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left">
                    <span className="font-bold text-slate-200 block text-[9px] leading-tight flex items-center gap-0.5">@creative_chef 
                      <span className="w-2.5 h-2.5 bg-blue-500 rounded-full text-[6px] text-white flex items-center justify-center font-extrabold font-mono">✓</span>
                    </span>
                    <span className="text-[7.5px] text-slate-500 block">Chef & Cookbook Author</span>
                  </div>
                </div>
                <Instagram className="w-3.5 h-3.5 text-pink-500" />
              </div>

              {/* Msg scroll Area */}
              <div className="flex-1 p-2.5 space-y-3.5 overflow-y-auto flex flex-col justify-start">
                
                {/* Incoming trigger simulation bubble */}
                <div className="self-start text-left max-w-[85%]">
                  <div className="bg-slate-800 text-white px-2.5 py-1.5 rounded-2xl rounded-tl-sm text-xs leading-normal">
                    {triggerType === 'comment' ? (
                      <span>💬 Commented on post: "{keywords[0] || "RECIPE"}"</span>
                    ) : triggerType === 'story_mention' ? (
                      <span>📸 Mentioned you in a Story!</span>
                    ) : (
                      <span>✉️ Sent DM message: "{keywords[0] || "VIPCODE"}"</span>
                    )}
                  </div>
                  <span className="text-[7.5px] text-slate-500 ml-1.5 mt-0.5 block">Delivered</span>
                </div>

                {/* Automation bubbles rendered */}
                {renderMockupDMs()}
              </div>

              {/* Mock footer messaging box */}
              <div className="p-2 border-t border-slate-900 bg-slate-950/80">
                <div className="bg-[#111] rounded-full px-3 py-1.5 border border-slate-850 flex items-center justify-between text-slate-500">
                  <span>Start a conversation...</span>
                  <div className="flex gap-2">
                    <span className="text-xs">✉️</span>
                    <span className="text-xs">🎙️</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <div className="mt-4 text-center max-w-xs">
            <p className="text-[10px] text-slate-500 leading-relaxed font-mono">
              Live smartphone mockup updates instantly as you adjust messages, buttons, gates, and comment auto-replies.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
