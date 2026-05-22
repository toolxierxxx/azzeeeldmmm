/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { 
  InstagramAccount, 
  Automation, 
  DMLog, 
  Subscriber, 
  TriggerType 
} from "./src/types.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // -------------------------------------------------------------
  // 📢 PRODUCTION DEV NOTICE: SIMULATED IN-MEMORY DATABASE SCHEMA
  // -------------------------------------------------------------
  // To transition this application to a production-ready database:
  // 1. Initialize a database pooling driver (e.g. Prisma, pg, Mongoose, Firestore).
  // 2. Wrap these REST end-points in SQL query/mutation blocks.
  // 3. For example: `const accounts = await prisma.instagramAccount.findMany();`
  // -------------------------------------------------------------
  let accounts: InstagramAccount[] = [
    {
      id: "acc_1",
      ig_user_id: "17841401234567890",
      ig_username: "creative_chef",
      followers_count: 5840,
      avatar_url: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=150&auto=format&fit=crop&q=60",
      is_active: true,
      connected_at: new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString(),
      account_type: "creator"
    }
  ];

  let automations: Automation[] = [
    {
      id: "auto_1",
      name: "E-Book Comment Promo",
      status: "active",
      trigger_type: "comment",
      trigger_source: "any_post",
      trigger_keywords: ["RECIPE", "COOKBOOK", "EBOOK"],
      keyword_match_type: "contains",
      trigger_on_any_comment: false,
      require_follow: true,
      not_follower_action: "send_follow_message",
      not_follower_message: "Hey! 👨‍🍳 I’d love to send you the free Recipe Booklet, but it looks like you don't follow me yet. Tap follow and reply 'RECIPE' again to get it instantly!",
      dm_message: "Here is your exclusive Free Recipe Booklet! 📖 Inside you'll find 15 quick, restaurant-quality dinners that you can whip up in under 30 minutes. Let me know which one you make first!",
      dm_message_type: "button",
      dm_buttons: [
        {
          title: "Download PDF",
          url: "https://example.com/free-recipe-ebook.pdf",
          type: "web_url"
        },
        {
          title: "View Menu Online",
          url: "https://example.com/menu",
          type: "web_url"
        }
      ],
      auto_reply_comment: true,
      comment_reply_text: "Just sent you a DM with the download link! 📬 Check your messages!",
      hide_trigger_comment: false,
      dm_sent_count: 342,
      unique_users_only: true,
      cooldown_hours: 24,
      schedule_enabled: false,
      created_at: new Date(Date.now() - 6 * 24 * 3600 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 6 * 24 * 3600 * 1000).toISOString(),
      ig_account_id: "acc_1"
    },
    {
      id: "auto_2",
      name: "VIP Discount DM Keyword",
      status: "active",
      trigger_type: "dm_keyword",
      trigger_keywords: ["VIPCODE", "DISCOUNT"],
      keyword_match_type: "exact",
      trigger_on_any_comment: false,
      require_follow: false,
      not_follower_action: "skip",
      dm_message: "Woohoo! Welcome to the VIP Circle! 🌟 Here is your exclusive 20% discount code: AUTOVIP20. Use it at checkout for store-wide savings.",
      dm_message_type: "text",
      auto_reply_comment: false,
      hide_trigger_comment: false,
      dm_sent_count: 128,
      unique_users_only: true,
      cooldown_hours: 48,
      schedule_enabled: false,
      created_at: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString(),
      ig_account_id: "acc_1"
    },
    {
      id: "auto_3",
      name: "Story Mention Thank You",
      status: "paused",
      trigger_type: "story_mention",
      trigger_keywords: [],
      keyword_match_type: "contains",
      trigger_on_any_comment: true,
      require_follow: true,
      not_follower_action: "ask_to_follow",
      not_follower_message: "Thanks for mentioning me in your story! Drop us a follow to unlock secret visual cooking items!",
      dm_message: "Wow, thank you so much for the story shoutout! 💖 You are awesome! Here is a tiny surprise: enjoy 10% off your next reserve. Code: SHOUTOUT10",
      dm_message_type: "text",
      auto_reply_comment: false,
      hide_trigger_comment: false,
      dm_sent_count: 14,
      unique_users_only: true,
      cooldown_hours: 12,
      schedule_enabled: false,
      created_at: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
      ig_account_id: "acc_1"
    }
  ];

  let logs: DMLog[] = [
    {
      id: "log_1",
      automation_id: "auto_1",
      automation_name: "E-Book Comment Promo",
      recipient_ig_id: "user_a1",
      recipient_username: "foodie_sarah",
      trigger_type: "comment",
      trigger_comment: "Love these suggestions, sending RECIPE!",
      message_sent: "Here is your exclusive Free Recipe Booklet! 📖 Inside...",
      was_follower: true,
      status: "sent",
      sent_at: new Date(Date.now() - 12 * 60000).toISOString()
    },
    {
      id: "log_2",
      automation_id: "auto_1",
      automation_name: "E-Book Comment Promo",
      recipient_ig_id: "user_b2",
      recipient_username: "bakes_and_cakes",
      trigger_type: "comment",
      trigger_comment: "I want the recipe",
      message_sent: "Hey! 👨‍🍳 I’d love to send you the free Recipe Booklet...",
      was_follower: false,
      status: "sent", // Sent the follow-gate message
      sent_at: new Date(Date.now() - 48 * 60000).toISOString()
    },
    {
      id: "log_3",
      automation_id: "auto_2",
      automation_name: "VIP Discount DM Keyword",
      recipient_ig_id: "user_c3",
      recipient_username: "kitchen_adventures",
      trigger_type: "dm_keyword",
      trigger_comment: "VIPCODE",
      message_sent: "Woohoo! Welcome to the VIP Circle! 🌟...",
      was_follower: true,
      status: "sent",
      sent_at: new Date(Date.now() - 3.5 * 3600 * 1000).toISOString()
    },
    {
      id: "log_4",
      automation_id: "auto_1",
      automation_name: "E-Book Comment Promo",
      recipient_ig_id: "user_d4",
      recipient_username: "health_coach_dan",
      trigger_type: "comment",
      trigger_comment: "Spam comment with random links",
      message_sent: "None - skipped due to mismatch",
      was_follower: false,
      status: "skipped",
      error_message: "No keyword match found",
      sent_at: new Date(Date.now() - 8 * 3600 * 1000).toISOString()
    }
  ];

  let subscribers: Subscriber[] = [
    {
      id: "sub_1",
      subscriber_ig_id: "user_a1",
      subscriber_username: "foodie_sarah",
      is_follower: true,
      first_interaction_at: new Date(Date.now() - 5 * 24 * 3600 * 1000).toISOString(),
      last_interaction_at: new Date(Date.now() - 12 * 60000).toISOString(),
      interaction_count: 3,
      tags: ["interested_in_ebook", "active_commenter"]
    },
    {
      id: "sub_2",
      subscriber_ig_id: "user_b2",
      subscriber_username: "bakes_and_cakes",
      is_follower: false,
      first_interaction_at: new Date(Date.now() - 48 * 60000).toISOString(),
      last_interaction_at: new Date(Date.now() - 48 * 60000).toISOString(),
      interaction_count: 1,
      tags: ["unfollowed", "lead_magnet_attempt"]
    },
    {
      id: "sub_3",
      subscriber_ig_id: "user_c3",
      subscriber_username: "kitchen_adventures",
      is_follower: true,
      first_interaction_at: new Date(Date.now() - 12 * 24 * 3600 * 1000).toISOString(),
      last_interaction_at: new Date(Date.now() - 3.5 * 3600 * 1000).toISOString(),
      interaction_count: 8,
      tags: ["coupon_user", "vip_customer"]
    }
  ];

  // Helper to match keyword with string
  function isKeywordMatch(text: string, keyword: string, matchType: 'exact' | 'contains' | 'starts_with'): boolean {
    const cleanedText = text.toLowerCase().trim();
    const cleanedKeyword = keyword.toLowerCase().trim();
    
    if (matchType === 'exact') {
      return cleanedText === cleanedKeyword;
    } else if (matchType === 'starts_with') {
      return cleanedText.startsWith(cleanedKeyword);
    } else {
      return cleanedText.includes(cleanedKeyword);
    }
  }

  // -------------------------------------------------------------
  // API ENDPOINTS
  // -------------------------------------------------------------

  // GET Connected Accounts
  app.get("/api/accounts", (req, res) => {
    res.json(accounts);
  });

  // POST Connect New Account (Simulation)
  app.post("/api/accounts/connect", (req, res) => {
    const { ig_username, followers_count, account_type } = req.body;
    if (!ig_username) {
      return res.status(400).json({ error: "Username is required" });
    }
    
    // Simulate generation
    const newAccount: InstagramAccount = {
      id: `acc_${Date.now()}`,
      ig_user_id: `1784140${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      ig_username: ig_username.replace(/@/g, "").trim(),
      followers_count: Number(followers_count) || 240,
      avatar_url: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60`,
      is_active: true,
      connected_at: new Date().toISOString(),
      account_type: account_type || "creator"
    };

    accounts.push(newAccount);
    res.status(201).json(newAccount);
  });

  // GET Automations
  app.get("/api/automations", (req, res) => {
    res.json(automations);
  });

  // POST Create/Update Automation
  app.post("/api/automations", (req, res) => {
    const data = req.body;
    if (!data.name || !data.trigger_type) {
      return res.status(400).json({ error: "Name and trigger type are required" });
    }

    if (data.id) {
      // Update existing
      const index = automations.findIndex(a => a.id === data.id);
      if (index !== -1) {
        automations[index] = {
          ...automations[index],
          ...data,
          updated_at: new Date().toISOString()
        };
        return res.json(automations[index]);
      }
    }

    // Create New
    const newAutomation: Automation = {
      id: `auto_${Date.now()}`,
      name: data.name,
      status: data.status || "active",
      trigger_type: data.trigger_type,
      trigger_source: data.trigger_source || "any_post",
      post_id: data.post_id || "",
      trigger_keywords: data.trigger_keywords || [],
      keyword_match_type: data.keyword_match_type || "contains",
      trigger_on_any_comment: !!data.trigger_on_any_comment,
      require_follow: !!data.require_follow,
      not_follower_action: data.not_follower_action || "skip",
      not_follower_message: data.not_follower_message || "",
      dm_message: data.dm_message || "",
      dm_message_type: data.dm_message_type || "text",
      dm_buttons: data.dm_buttons || [],
      auto_reply_comment: !!data.auto_reply_comment,
      comment_reply_text: data.comment_reply_text || "",
      hide_trigger_comment: !!data.hide_trigger_comment,
      dm_sent_count: 0,
      unique_users_only: data.unique_users_only !== false,
      cooldown_hours: Number(data.cooldown_hours) || 0,
      schedule_enabled: !!data.schedule_enabled,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      ig_account_id: data.ig_account_id || accounts[0]?.id || "acc_1"
    };

    automations.push(newAutomation);
    res.status(201).json(newAutomation);
  });

  // DELETE Automation
  app.delete("/api/automations/:id", (req, res) => {
    const { id } = req.params;
    const index = automations.findIndex(a => a.id === id);
    if (index !== -1) {
      automations.splice(index, 1);
      return res.json({ success: true, message: "Automation removed" });
    }
    res.status(404).json({ error: "Automation not found" });
  });

  // GET Logs
  app.get("/api/logs", (req, res) => {
    res.json(logs);
  });

  // GET Subscribers
  app.get("/api/subscribers", (req, res) => {
    res.json(subscribers);
  });

  // GET Analytics Summary
  app.get("/api/analytics", (req, res) => {
    const activeCount = automations.filter(a => a.status === 'active').length;
    const totalSent = logs.filter(l => l.status === 'sent').length;
    const totalSkipped = logs.filter(l => l.status === 'skipped').length;
    const totalFailed = logs.filter(l => l.status === 'failed').length;
    const responseRate = totalSent > 0 ? Math.round((totalSent / (totalSent + totalSkipped + totalFailed)) * 100) : 100;

    // Build timeline details
    const analyticsTimeline = [
      { date: "May 14", sent: 12, subscribers: 5, comments: 22 },
      { date: "May 15", sent: 23, subscribers: 14, comments: 35 },
      { date: "May 16", sent: 35, subscribers: 19, comments: 48 },
      { date: "May 17", sent: 48, subscribers: 28, comments: 65 },
      { date: "May 18", sent: 68, subscribers: 41, comments: 94 },
      { date: "May 19", sent: 82, subscribers: 54, comments: 110 },
      { date: "May 20", sent: totalSent * 1.5, subscribers: subscribers.length * 1.5, comments: (totalSent + totalSkipped) * 2 }
    ];

    res.json({
      activeAutomations: activeCount,
      totalDMsThisMonth: totalSent,
      totalLimit: 1000,
      subscriberCount: subscribers.length,
      responseRate: responseRate,
      timeline: analyticsTimeline
    });
  });

  // -------------------------------------------------------------
  // 🔗 REAL META WEBHOOK ENDPOINTS (Simulation / Real implementation ready)
  // -------------------------------------------------------------

  // Meta Webhook Verification (GET /api/webhooks/instagram)
  app.get("/api/webhooks/instagram", (req, res) => {
    const VERIFY_TOKEN = process.env.META_WEBHOOK_VERIFY_TOKEN || "AUTODM_VERIFY_TOKEN_XYZ";
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode && token) {
      if (mode === "subscribe" && token === VERIFY_TOKEN) {
        console.log("Meta Webhook Successfully Verified!");
        return res.status(200).send(challenge);
      } else {
        return res.status(403).send("Forbidden: Invalid verify token");
      }
    }
    return res.status(400).send("Parameter error");
  });

  // Meta Webhook Processor (POST /api/webhooks/instagram)
  app.post("/api/webhooks/instagram", (req, res) => {
    const body = req.body;

    // Check if this is a real Meta message shape or a simplified testing shape
    if (body.object === "instagram") {
      // Loop over entry and messaging arrays (classic Meta webhook shape)
      body.entry?.forEach((entry: any) => {
        const changes = entry.changes;
        const messaging = entry.messaging;

        // 1. Handle Comments (changes on media comments)
        if (changes) {
          changes.forEach((change: any) => {
            if (change.field === "comments") {
              const value = change.value;
              const commentId = value.id;
              const commentText = value.text || "";
              const recipientId = value.from?.id;
              const username = value.from?.username || "anonymous";
              
              executeMatchingWorkflow({
                username,
                userId: recipientId,
                inputText: commentText,
                triggerType: 'comment',
                postId: value.media?.id || "any"
              });
            }
          });
        }

        // 2. Handle Direct Messages or Mentions (messaging array)
        if (messaging) {
          messaging.forEach((messageEvent: any) => {
            const senderId = messageEvent.sender?.id;
            const text = messageEvent.message?.text || "";
            const isStoryMention = !messageEvent.message && messageEvent.message?.attachments?.some((att: any) => att.type === 'story_mention');

            executeMatchingWorkflow({
              username: `user_${senderId}`,
              userId: senderId,
              inputText: text,
              triggerType: isStoryMention ? 'story_mention' : 'dm_keyword',
              postId: "any"
            });
          });
        }
      });
      return res.status(200).send("EVENT_RECEIVED");
    }

    // Default return
    res.status(200).send("Processed Simulated Meta Call");
  });

  // -------------------------------------------------------------
  // HIGH-FIDELITY WEBHOOK WORKFLOW ENGINE & DIAGNOSTIC SIMULATOR
  // -------------------------------------------------------------
  interface MatchContext {
    username: string;
    userId: string;
    inputText: string;
    triggerType: TriggerType;
    postId?: string;
    isFollowerOverride?: boolean;
  }

  function executeMatchingWorkflow(ctx: MatchContext) {
    const { username, userId, inputText, triggerType, postId, isFollowerOverride } = ctx;
    const isFollower = isFollowerOverride !== undefined ? isFollowerOverride : Math.random() > 0.4; // Simulate follow status
    const diagnosticTrace: string[] = [];

    diagnosticTrace.push(`Incoming event detected from @${username}`);
    diagnosticTrace.push(`Type: ${triggerType.toUpperCase()} | Input: "${inputText}"`);

    // Find first active matching automation
    let matchedAutomation: Automation | null = null;

    for (const auto of automations) {
      if (auto.status !== 'active') continue;
      if (auto.trigger_type !== triggerType) continue;

      diagnosticTrace.push(`Evaluating Automation campaign: "${auto.name}"`);

      // Match logic
      let matched = false;
      if (auto.trigger_on_any_comment && triggerType === 'comment') {
        matched = true;
        diagnosticTrace.push(`- Match success! (Campaign is set to trigger on ANY comment)`);
      } else {
        for (const kw of auto.trigger_keywords) {
          if (isKeywordMatch(inputText, kw, auto.keyword_match_type)) {
            matched = true;
            diagnosticTrace.push(`- Keyword Match success! Found keyword "${kw}" using Match Type: ${auto.keyword_match_type.toUpperCase()}`);
            break;
          }
        }
      }

      if (matched) {
        matchedAutomation = auto;
        break;
      } else {
        diagnosticTrace.push(`- No match for "${auto.name}" triggers.`);
      }
    }

    if (!matchedAutomation) {
      diagnosticTrace.push(`No active campaigns matched this event layout.`);
      
      // Log as skipped
      const skipLog: DMLog = {
        id: `log_${Date.now()}`,
        recipient_ig_id: userId,
        recipient_username: username,
        trigger_type: triggerType,
        trigger_comment: inputText,
        message_sent: "None - skipped due to mismatch",
        was_follower: isFollower,
        status: "skipped",
        error_message: "No keyword match found",
        sent_at: new Date().toISOString()
      };
      logs.unshift(skipLog);

      return {
        success: false,
        skipped: true,
        trace: diagnosticTrace,
        log: skipLog
      };
    }

    // Follower validation
    let finalMessage = matchedAutomation.dm_message;
    let finalStatus: 'sent' | 'failed' | 'skipped' = 'sent';
    let errorMessage = undefined;

    diagnosticTrace.push(`Validating follower requirement logic (Require Follow: ${matchedAutomation.require_follow})`);
    diagnosticTrace.push(`User is follower: ${isFollower ? 'YES' : 'NO'}`);

    if (matchedAutomation.require_follow && !isFollower) {
      diagnosticTrace.push(`Follow Gate active: User does not follow @creative_chef`);
      
      if (matchedAutomation.not_follower_action === 'skip') {
        diagnosticTrace.push(`Action set to 'skip'. Event cancelled, no message sent.`);
        finalStatus = 'skipped';
        errorMessage = "Skipped: Follower check failed";
        finalMessage = "None - user does not follow and ignore rule is active";
      } else if (matchedAutomation.not_follower_action === 'send_follow_message' || matchedAutomation.not_follower_action === 'ask_to_follow') {
        const altMessage = matchedAutomation.not_follower_message || "Please follow us to unlock DM Automations!";
        diagnosticTrace.push(`Action set to alternatives. Dispatching customized follow-gate warning instead: "${altMessage}"`);
        finalMessage = altMessage;
      }
    } else {
      diagnosticTrace.push(`Follow eligibility met. Proceeding to send main DM payload!`);
    }

    // Record or update Subscriber
    const subIdx = subscribers.findIndex(s => s.subscriber_ig_id === userId);
    if (subIdx !== -1) {
      subscribers[subIdx].last_interaction_at = new Date().toISOString();
      subscribers[subIdx].interaction_count += 1;
      subscribers[subIdx].is_follower = isFollower;
      if (matchedAutomation.status === 'active' && !subscribers[subIdx].tags.includes(matchedAutomation.name.toLowerCase().replace(/\s+/g, '_'))) {
        subscribers[subIdx].tags.push(matchedAutomation.name.toLowerCase().replace(/\s+/g, '_'));
      }
    } else {
      subscribers.push({
        id: `sub_${Date.now()}`,
        subscriber_ig_id: userId,
        subscriber_username: username,
        is_follower: isFollower,
        first_interaction_at: new Date().toISOString(),
        last_interaction_at: new Date().toISOString(),
        interaction_count: 1,
        tags: [matchedAutomation.name.toLowerCase().replace(/\s+/g, '_')]
      });
    }

    // Update automation's trigger counter
    if (finalStatus === 'sent') {
      matchedAutomation.dm_sent_count += 1;
    }

    // Record Event LOG
    const newLog: DMLog = {
      id: `log_${Date.now()}`,
      automation_id: matchedAutomation.id,
      automation_name: matchedAutomation.name,
      recipient_ig_id: userId,
      recipient_username: username,
      trigger_type: triggerType,
      trigger_comment: triggerType === 'comment' ? inputText : undefined,
      message_sent: finalMessage,
      was_follower: isFollower,
      status: finalStatus,
      error_message: errorMessage,
      sent_at: new Date().toISOString()
    };

    logs.unshift(newLog);

    diagnosticTrace.push(`Successfully dispatched message with status: ${finalStatus.toUpperCase()}`);
    diagnosticTrace.push(`Database logs successfully recorded for @${username}`);

    return {
      success: finalStatus === 'sent',
      skipped: finalStatus === 'skipped',
      trace: diagnosticTrace,
      log: newLog
    };
  }

  // Simulator Endpoint (POST /api/simulate)
  app.post("/api/simulate", (req, res) => {
    const { username, triggerType, inputText, isFollower } = req.body;
    
    if (!username || !triggerType) {
      return res.status(400).json({ error: "username and triggerType are required" });
    }

    const userId = `sim_user_${Math.floor(1000 + Math.random() * 9000)}`;
    const result = executeMatchingWorkflow({
      username: username.replace(/@/g, "").trim(),
      userId,
      inputText: inputText || "",
      triggerType,
      isFollowerOverride: isFollower
    });

    res.json(result);
  });

  // Serve Vite app in dev, index.html in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Azeel DM custom server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
