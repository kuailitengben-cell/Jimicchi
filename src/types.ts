/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'ja' | 'en';

export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Cosmic' | 'Pixel' | 'Mythic';

export interface CollectibleItem {
  id: string;
  nameJa: string;
  nameEn: string;
  type: 'prefix' | 'suffix' | 'border' | 'badge';
  rarity: Rarity;
  value?: string; // Border style class or icon type / value
}

export interface Post {
  id: string;
  username: string;
  avatarSeed: string;
  prefix: string;
  suffix: string;
  borderClass: string;
  contentJa: string;
  contentEn: string;
  timestamp: string;
  empathyCount: number;
  hasEmpathized?: boolean;
  badges: string[];
}

export interface Survey {
  id: string;
  questionJa: string;
  questionEn: string;
  optionAJa: string;
  optionAEn: string;
  optionBJa: string;
  optionBEn: string;
  votesA: number;
  votesB: number;
  userVoted?: 'A' | 'B';
}

export interface CoopQuest {
  titleJa: string;
  titleEn: string;
  target: number;
  current: number;
  rewardMsJa: string;
  rewardMsEn: string;
}

export interface DiaryEntry {
  id: string;
  time: string;
  username: string;
  textJa: string;
  textEn: string;
}

export interface BunkoLine {
  id: string;
  username: string;
  textJa: string;
  textEn: string;
}

export interface HaikuEntry {
  id: string;
  username: string;
  textJa: string;
  textEn: string;
  votes: number;
  hasVoted?: boolean;
}

export interface DajareEntry {
  id: string;
  username: string;
  textJa: string;
  textEn: string;
  votes: number;
  hasVoted?: boolean;
}

