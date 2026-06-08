/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Post, Language, CollectibleItem } from '../types';
import { Heart, Send, Sparkles, Smile, User, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TimelineSimulatorProps {
  posts: Post[];
  onAddPost: (post: { contentJa: string; contentEn: string; prefix: string; suffix: string }) => void;
  onEmpathize: (postId: string) => void;
  lang: Language;
  unlockedCollectibles: CollectibleItem[];
  currentPrefix: string;
  currentSuffix: string;
  onChangePrefix: (pref: string) => void;
  onChangeSuffix: (suff: string) => void;
}

export default function TimelineSimulator({
  posts,
  onAddPost,
  onEmpathize,
  lang,
  unlockedCollectibles,
  currentPrefix,
  currentSuffix,
  onChangePrefix,
  onChangeSuffix,
}: TimelineSimulatorProps) {
  const isJa = lang === 'ja';
  const [newContent, setNewContent] = useState('');
  const [successSplash, setSuccessSplash] = useState(false);

  const availablePrefixes = unlockedCollectibles.filter((c) => c.type === 'prefix');
  const availableSuffixes = unlockedCollectibles.filter((c) => c.type === 'suffix');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    onAddPost({
      contentJa: newContent,
      contentEn: `[EN Translate] ${newContent} (Translated for global Jimicchi community)`,
      prefix: currentPrefix,
      suffix: currentSuffix,
    });

    setNewContent('');
    setSuccessSplash(true);
    setTimeout(() => setSuccessSplash(false), 2500);
  };

  const getAvatarEmoji = (seed: string) => {
    if (seed === 'poco') return '🍵';
    if (seed === 'tanaka') return '🛌';
    if (seed === 'ken') return '🔌';
    if (seed === 'mint') return '🧦';
    if (seed === 'robot-1') return '🤖';
    if (seed === 'cat-2') return '🐱';
    if (seed === 'panda-3') return '🐼';
    if (seed === 'ghost-4') return '👻';
    if (seed === 'dog-5') return '🐶';
    return '👤';
  };

  return (
    <div className="bg-warm-50 rounded-3xl border border-warm-200 p-6 sm:p-8 shadow-sm" id="timeline-sim-container">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 pb-4 border-b border-warm-200">
        <div>
          <h3 className="text-xl font-bold text-warm-900 font-display flex items-center gap-2">
            <span className="text-orange-500 text-2xl">🍊</span>
            {isJa ? '地味のたまり場 (Feed)' : 'The Ground-Level Timeline'}
          </h3>
          <p className="text-xs text-warm-500 mt-1">
            {isJa
              ? '日常の愛おしい極小な出来事をおすそ分け。自慢は厳禁です！'
              : 'Share a trace of your humble day. No bragging permitted here.'}
          </p>
        </div>
        <div className="text-xs font-semibold bg-orange-100 text-orange-850 px-2.5 py-1 rounded-full mt-2 sm:mt-0">
          📍 {isJa ? '実家のお茶の間' : 'Tatami Lounge'}
        </div>
      </div>

      {/* Post Box Form */}
      <form onSubmit={handleSubmit} className="mb-8 bg-warm-100/50 p-4 sm:p-6 rounded-2xl border border-warm-200/60" id="post-composition-form">
        <label className="block text-xs font-bold text-warm-700 mb-2 font-mono uppercase tracking-wider">
          {isJa ? '📜 あなたの今の「肩書き（称号）」' : '📜 Your Current Equipping Title'}
        </label>
        
        {/* Title Combinator Select Segment */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <div>
            <span className="text-[10px] text-warm-500 font-mono block mb-1">Prefix / 接頭辞 (Gacha Unlocked)</span>
            <select
              value={currentPrefix}
              onChange={(e) => onChangePrefix(e.target.value)}
              className="w-full text-xs bg-warm-50 text-warm-900 border border-warm-300 rounded-lg p-2 focus:ring-1 focus:ring-orange-500"
              id="prefix-selector"
            >
              {availablePrefixes.map((p) => (
                <option key={p.id} value={isJa ? p.nameJa : p.nameEn}>
                  [{p.rarity}] {isJa ? p.nameJa : p.nameEn}
                </option>
              ))}
            </select>
          </div>
          <div>
            <span className="text-[10px] text-warm-500 font-mono block mb-1">Suffix / 接尾辞 (Gacha Unlocked)</span>
            <select
              value={currentSuffix}
              onChange={(e) => onChangeSuffix(e.target.value)}
              className="w-full text-xs bg-warm-50 text-warm-900 border border-warm-300 rounded-lg p-2 focus:ring-1 focus:ring-orange-500"
              id="suffix-selector"
            >
              {availableSuffixes.map((s) => (
                <option key={s.id} value={isJa ? s.nameJa : s.nameEn}>
                  [{s.rarity}] {isJa ? s.nameJa : s.nameEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Current equip Preview Banner */}
        <div className="mb-4 bg-warm-50 p-2.5 rounded-lg border border-warm-300/40 text-center text-xs font-bold text-warm-850 flex items-center justify-center gap-1.5" id="title-preview-display">
          <Tag className="w-3.5 h-3.5 text-orange-500" />
          <span>{isJa ? 'プレビュー：' : 'Equipped Preview: '}</span>
          <span className="text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
            {currentPrefix} {currentSuffix}
          </span>
        </div>

        {/* Content Box */}
        <div>
          <textarea
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder={
              isJa
                ? '例：「1回目でUSB端子がスッと入った…」「靴下脱いだ直後の心地よさ」など、あなたの極小の瞬間をシェアしてください。'
                : 'e.g. "Plugged USB perfectly in the dark", "Barefoot relaxation". Share your minor victory...'
            }
            maxLength={180}
            rows={3}
            className="w-full bg-warm-50 text-warm-900 border border-warm-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-orange-400 outline-none transition-shadow placeholder:text-warm-400"
            required
            id="post-content-textarea"
          />
          <div className="flex justify-between items-center mt-2.5">
            <span className="text-xs text-warm-400 font-mono">{180 - newContent.length} / 180</span>
            <button
              type="submit"
              className="flex items-center space-x-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-full px-4 py-2 text-xs font-semibold shadow-sm cursor-pointer transition-transform duration-200 hover:scale-102"
              id="submit-post-btn"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isJa ? '地味に投稿する' : 'Post Quietly'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Posting Alert Success Splash */}
      <AnimatePresence>
        {successSplash && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs rounded-xl p-3 font-semibold flex items-center justify-between"
            id="posting-success-alert"
          >
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600 animate-spin-slow" />
              <span>
                {isJa
                  ? '✨ 投稿に成功しました！ ログイン＆ミッション達成として 🪙 10 GC 獲得！'
                  : '✨ Posted successfully! Earned 🪙 10 GC for daily activity boost!'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Timeline posts container */}
      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1" id="timeline-posts-wrapper">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-warm-100 p-4 sm:p-5 rounded-2xl border border-warm-200 hover:border-warm-300 transition-colors relative"
            id={`timeline-post-${post.id}`}
          >
            {/* Post Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-xl bg-orange-200 flex items-center justify-center text-xl font-bold select-none border-2 border-white shadow-inner ${post.borderClass || ''}`}>
                  {getAvatarEmoji(post.avatarSeed || '')}
                </div>
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-bold text-xs text-warm-900">{post.username}</span>
                    <span className="text-[10px] font-bold text-orange-700 bg-orange-100/50 border border-orange-200/40 px-1.5 py-0.5 rounded-md">
                      {post.prefix}{post.suffix}
                    </span>
                  </div>
                  <span className="text-[10px] text-warm-400 font-mono block mt-0.5">{post.timestamp}</span>
                </div>
              </div>

              {/* Badges Container */}
              <div className="flex items-center space-x-1">
                {post.badges.map((b, bIdx) => (
                  <span
                    key={bIdx}
                    className="text-xs bg-warm-200 px-1 py-0.5 rounded-md shadow-sm select-none"
                    title={isJa ? 'ガチャで獲得したアバターバッジ' : 'Avatar decoration unlocked from capsule Gacha'}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Post Content */}
            <p className="text-sm text-warm-800 leading-relaxed bg-warm-50 p-3 rounded-xl border border-warm-200/50 mb-3 whitespace-pre-wrap">
              {isJa ? post.contentJa : post.contentEn}
            </p>

            {/* Empathy Action footer */}
            <div className="flex justify-between items-center" id={`empathy-section-${post.id}`}>
              <span className="text-[10px] text-warm-400 font-mono">
                {isJa ? '🔒 完全に匿名で保護されています' : '🔒 Completely private and secure'}
              </span>

              <button
                onClick={() => onEmpathize(post.id)}
                className={`flex items-center space-x-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm transition-all duration-300 cursor-pointer ${
                  post.hasEmpathized
                    ? 'bg-orange-500 text-white scale-105'
                    : 'bg-orange-100 hover:bg-orange-200 text-orange-800'
                }`}
                id={`empathy-btn-${post.id}`}
              >
                <Heart className={`w-3.5 h-3.5 ${post.hasEmpathized ? 'fill-current animate-ping' : ''}`} />
                <span>
                  {post.hasEmpathized
                    ? (isJa ? '共感中！' : 'Empathized!')
                    : (isJa ? 'それな！' : 'So True!')}
                  {' '}({post.empathyCount})
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
