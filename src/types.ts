/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface InstagramAccount {
  id: string;
  ig_user_id: string;
  ig_username: string;
  avatar_url?: string;
  followers_count: number;
  is_active: boolean;
  connected_at: string;
  account_type: 'business' | 'creator';
}

export type TriggerType = 'comment' | 'story_mention' | 'dm_keyword';
export type TriggerSource = 'specific_post' | 'any_post' | 'any_reel' | 'any_story';
export type KeywordMatchType = 'exact' | 'contains' | 'starts_with';
export type NotFollowerAction = 'skip' | 'send_follow_message' | 'ask_to_follow';

export interface DMButton {
  title: string;
  url: string;
  type: 'web_url' | 'postback';
}

export interface Automation {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'draft';
  trigger_type: TriggerType;
  trigger_source?: TriggerSource;
  post_id?: string;
  trigger_keywords: string[];
  keyword_match_type: KeywordMatchType;
  trigger_on_any_comment: boolean;
  
  // Follower Check
  require_follow: boolean;
  not_follower_action: NotFollowerAction;
  not_follower_message?: string;
  
  // DM Message
  dm_message: string;
  dm_message_type: 'text' | 'button' | 'quick_reply';
  dm_buttons?: DMButton[];
  
  // Comment Auto reply
  auto_reply_comment: boolean;
  comment_reply_text?: string;
  hide_trigger_comment: boolean;
  
  // Limits
  dm_sent_count: number;
  unique_users_only: boolean;
  cooldown_hours: number;
  
  // Scheduling
  schedule_enabled: boolean;
  schedule_start?: string;
  schedule_end?: string;
  
  created_at: string;
  updated_at: string;
  ig_account_id?: string;
}

export interface DMLog {
  id: string;
  automation_id?: string;
  automation_name?: string;
  recipient_ig_id: string;
  recipient_username: string;
  trigger_type: TriggerType;
  trigger_comment?: string;
  message_sent: string;
  was_follower: boolean;
  status: 'sent' | 'failed' | 'skipped';
  error_message?: string;
  sent_at: string;
}

export interface Subscriber {
  id: string;
  subscriber_ig_id: string;
  subscriber_username: string;
  is_follower: boolean;
  first_interaction_at: string;
  last_interaction_at: string;
  interaction_count: number;
  tags: string[];
}

export interface SetupStep {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  videoLink?: string;
  screenshotUrl?: string;
}
