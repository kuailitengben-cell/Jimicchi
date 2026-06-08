/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Language, CollectibleItem, Post, Survey, CoopQuest, DiaryEntry, BunkoLine, HaikuEntry, DajareEntry } from './types';
import {
  INITIAL_COLLECTIBLES,
  INITIAL_POSTS,
  INITIAL_SURVEYS,
  INITIAL_DIARY,
  INITIAL_BUNKO,
  INITIAL_HAIKUS,
  INITIAL_DAJARES
} from './data';
import Navigation from './components/Navigation';
import FeatureCards from './components/FeatureCards';
import PocoQuote from './components/PocoQuote';
import TimelineSimulator from './components/TimelineSimulator';
import GachaSimulator from './components/GachaSimulator';
import PlazaSimulator from './components/PlazaSimulator';
import JimiStockExchange from './components/JimiStockExchange';
import {
  ArrowUpRight,
  ShieldCheck,
  Award,
  Sparkles,
  HelpCircle,
  Coffee,
  Heart,
  ChevronRight,
  Sparkle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Top level state
  const [lang, setLang] = useState<Language>('ja');
  const [coins, setCoins] = useState<number>(180); // Start with some bonus coins!
  const [shards, setShards] = useState<number>(5); // Start with some shards!
  const [avatarSeed, setAvatarSeed] = useState<string>('robot-1'); // Default avatar cute robot fallback selection
  
  // Collectibles unlocked list
  const [unlockedCollectibles, setUnlockedCollectibles] = useState<CollectibleItem[]>(() => {
    const defaultIds = ['p1', 'p2', 's1', 's3', 'b1', 'dg1'];
    return INITIAL_COLLECTIBLES.filter(c => defaultIds.includes(c.id));
  });

  // Current equipped parts
  const [currentPrefix, setCurrentPrefix] = useState('布団の');
  const [currentSuffix, setCurrentSuffix] = useState('魔術師');
  const [currentBorder, setCurrentBorder] = useState<string>('border-amber-200 ring-4 ring-amber-100');
  const [currentBadge, setCurrentBadge] = useState<string>('🌙');

  // Interactive Feed & Plaza states
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [surveys, setSurveys] = useState<Survey[]>(INITIAL_SURVEYS);
  
  // Custom states matching specs: Jimi Haiku & Jimi Dajare
  const [haikus, setHaikus] = useState<HaikuEntry[]>(() => INITIAL_HAIKUS);
  const [dajares, setDajares] = useState<DajareEntry[]>(() => INITIAL_DAJARES);

  const [quest, setQuest] = useState<CoopQuest>({
    titleJa: '本日中に全員で共感スタンプを合計500回押そう！',
    titleEn: 'Global collective objective: Press 500 Empathy Stamps today!',
    target: 500,
    current: 412,
    rewardMsJa: '称号「地味宇宙の探索者」& 50 GC',
    rewardMsEn: 'Prefix "Jimi Space Pioneer" & 50 GC'
  });
  const [diary, setDiary] = useState<DiaryEntry[]>(INITIAL_DIARY);
  const [bunko, setBunko] = useState<BunkoLine[]>(INITIAL_BUNKO);

  const isJa = lang === 'ja';

  const [profileTab, setProfileTab] = useState<'equip' | 'wallet' | 'archive'>('equip');

  const AVATAR_PRESETS = [
    { id: 'robot-1', emoji: '🤖', nameJa: 'あきお缶(A)', nameEn: 'JimiBot A-1' },
    { id: 'cat-2', emoji: '🐱', nameJa: 'どら焼き猫', nameEn: 'Dora Cat' },
    { id: 'panda-3', emoji: '🐼', nameJa: 'もちおパンダ', nameEn: 'Snoozy Panda' },
    { id: 'ghost-4', emoji: '👻', nameJa: 'はわわおばけ', nameEn: 'Sip Ghost' },
    { id: 'dog-5', emoji: '🐶', nameJa: '柴まるドッグ', nameEn: 'Cozy Shiba' }
  ];

  const activeAvatarEmoji = AVATAR_PRESETS.find(a => a.id === avatarSeed)?.emoji || '🤖';

  const getCombinedTitleStyle = () => {
    const prefItem = INITIAL_COLLECTIBLES.find(c => (isJa ? c.nameJa : c.nameEn) === currentPrefix);
    const suffItem = INITIAL_COLLECTIBLES.find(c => (isJa ? c.nameJa : c.nameEn) === currentSuffix);
    
    const rarities = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Cosmic', 'Mythic'];
    const prefRarIdx = rarities.indexOf(prefItem?.rarity || 'Common');
    const suffRarIdx = rarities.indexOf(suffItem?.rarity || 'Common');
    const highestRar = rarities[Math.max(prefRarIdx, suffRarIdx)];
    
    switch (highestRar) {
      case 'Mythic':
        return 'text-amber-600 font-black drop-shadow-[0_0_8px_rgba(242,125,38,0.7)] animate-pulse inline-block border-b-2 border-amber-400';
      case 'Cosmic':
        return 'text-pink-600 font-bold drop-shadow-[0_0_4px_rgba(236,72,153,0.5)] animate-pulse';
      case 'Legendary':
        return 'text-orange-600 font-black drop-shadow-[0_1px_2px_rgba(242,125,38,0.35)]';
      case 'Epic':
        return 'text-fuchsia-600 font-bold';
      case 'Rare':
        return 'text-blue-600 font-semibold';
      case 'Uncommon':
        return 'text-emerald-700 font-medium';
      default:
        return 'text-warm-900 font-semibold';
    }
  };

  // Toggle Language Handler
  const handleToggleLang = () => {
    setLang((prev) => {
      const nextLang: Language = prev === 'ja' ? 'en' : 'ja';
      // Sync initial title selected translated states if default
      if (nextLang === 'en') {
        setCurrentPrefix('Futon\'s');
        setCurrentSuffix('Mage');
      } else {
        setCurrentPrefix('布団の');
        setCurrentSuffix('魔術師');
      }
      return nextLang;
    });
  };

  // Add custom post
  const handleAddPost = (newPost: { contentJa: string; contentEn: string; prefix: string; suffix: string }) => {
    const fresh: Post = {
      id: `custom-post-${Date.now()}`,
      username: isJa ? 'あなた（地味っち体験者）' : 'You (Visitor)',
      avatarSeed: avatarSeed,
      prefix: newPost.prefix,
      suffix: newPost.suffix,
      borderClass: currentBorder,
      contentJa: newPost.contentJa,
      contentEn: newPost.contentEn,
      timestamp: isJa ? '今さっき' : 'just now',
      empathyCount: 0,
      hasEmpathized: false,
      badges: currentBadge ? [currentBadge] : []
    };

    setPosts([fresh, ...posts]);
    setCoins((prev) => prev + 10); // Reward 10 GC for posting
  };

  // Click on empathy stamp
  const handleEmpathize = (postId: string) => {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          const alreadyEmpathized = post.hasEmpathized;
          return {
            ...post,
            empathyCount: alreadyEmpathized ? post.empathyCount - 1 : post.empathyCount + 1,
            hasEmpathized: !alreadyEmpathized
          };
        }
        return post;
      })
    );

    // Give some coins on first empathy stamp sent
    const targetPost = posts.find((p) => p.id === postId);
    if (targetPost && !targetPost.hasEmpathized) {
      setCoins((prev) => prev + 2); // 2 Coins for empathy!
    }
  };

  // Handle Survey votes
  const handleVoteSurvey = (surveyId: string, option: 'A' | 'B') => {
    setSurveys(
      surveys.map((survey) => {
        if (survey.id === surveyId) {
          return {
            ...survey,
            votesA: option === 'A' ? survey.votesA + 1 : survey.votesA,
            votesB: option === 'B' ? survey.votesB + 1 : survey.votesB,
            userVoted: option
          };
        }
        return survey;
      })
    );
    setCoins((prev) => prev + 50); // Reward 50 coins for survey voting!
  };

  // Handle Co-op Quest contribution helper
  const handleContributeQuest = () => {
    setQuest((prev) => ({
      ...prev,
      current: prev.current + 1
    }));
    setCoins((prev) => prev + 1); // 1 Coin for contribution helper
  };

  // Add continuous diary entry
  const handleAddDiaryEntry = (textJa: string, textEn: string) => {
    const entry: DiaryEntry = {
      id: `diary-${Date.now()}`,
      time: '12:00',
      username: isJa ? 'ゲスト' : 'Guest',
      textJa,
      textEn
    };
    setDiary([entry, ...diary]);
    setCoins((prev) => prev + 5);
  };

  // Add continuous Bunko lines
  const handleAddBunkoLine = (textJa: string, textEn: string) => {
    const line: BunkoLine = {
      id: `bunko-${Date.now()}`,
      username: isJa ? 'ゲスト' : 'Guest',
      textJa,
      textEn
    };
    setBunko([...bunko, line]);
    setCoins((prev) => prev + 5);
  };

  // Jimi Haiku (川柳) Handlers
  const handleVoteHaiku = (haikuId: string) => {
    setHaikus((prev) =>
      prev.map((h) => {
        if (h.id === haikuId) {
          const alreadyVoted = h.hasVoted;
          return {
            ...h,
            votes: alreadyVoted ? h.votes - 1 : h.votes + 1,
            hasVoted: !alreadyVoted
          };
        }
        return h;
      })
    );
    // Reward Gacha Coins for voting
    setCoins((prev) => prev + 5);
  };

  const handleAddHaiku = (textJa: string, textEn: string) => {
    const entry: HaikuEntry = {
      id: `haiku-${Date.now()}`,
      username: isJa ? 'あなた' : 'You',
      textJa,
      textEn,
      votes: 1,
      hasVoted: true
    };
    setHaikus((prev) => [entry, ...prev]);
    setCoins((prev) => prev + 15); // Reward 15 GC for composing a Japanese/English haiku!
  };

  // Jimi Dajare (駄洒落) Handlers
  const handleVoteDajare = (dajareId: string) => {
    setDajares((prev) =>
      prev.map((d) => {
        if (d.id === dajareId) {
          const alreadyVoted = d.hasVoted;
          return {
            ...d,
            votes: alreadyVoted ? d.votes - 1 : d.votes + 1,
            hasVoted: !alreadyVoted
          };
        }
        return d;
      })
    );
    setCoins((prev) => prev + 5);
  };

  const handleAddDajare = (textJa: string, textEn: string) => {
    const entry: DajareEntry = {
      id: `dajare-${Date.now()}`,
      username: isJa ? 'あなた' : 'You',
      textJa,
      textEn,
      votes: 1,
      hasVoted: true
    };
    setDajares((prev) => [entry, ...prev]);
    setCoins((prev) => prev + 15); // Reward 15 GC for composing a pun!
  };

  // Gacha collectibles unlock registrar
  const handleUnlockNew = (item: CollectibleItem): { wasDuplicate: boolean; shardsAwarded: number } => {
    const isDuplicate = unlockedCollectibles.some((u) => u.id === item.id);
    let shardsAwarded = 0;
    
    if (isDuplicate) {
      switch (item.rarity) {
        case 'Mythic': shardsAwarded = 35; break;
        case 'Cosmic': shardsAwarded = 25; break;
        case 'Legendary': shardsAwarded = 15; break;
        case 'Epic': shardsAwarded = 8; break;
        case 'Rare': shardsAwarded = 4; break;
        case 'Uncommon': shardsAwarded = 2; break;
        default: shardsAwarded = 1; break;
      }
      setShards((prev) => prev + shardsAwarded);
    } else {
      setUnlockedCollectibles((prev) => [...prev, item]);
    }
    return { wasDuplicate: isDuplicate, shardsAwarded };
  };

  // Synchronise unlocked traits dropdown selection automatically after winning in Gacha
  useEffect(() => {
    // If user unlocks a border, auto-apply it to the dynamic card!
    const newestItem = unlockedCollectibles[unlockedCollectibles.length - 1];
    if (newestItem) {
      if (newestItem.type === 'border' && newestItem.value) {
        setCurrentBorder(newestItem.value);
      } else if (newestItem.type === 'badge' && newestItem.value) {
        setCurrentBadge(newestItem.value);
      }
    }
  }, [unlockedCollectibles]);

  // Handle manual smooth scrolling to the simulator box
  const scrollToSimulator = () => {
    const targetElement = document.getElementById('jimicchi-interactive-playground');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-warm-50 text-warm-900 selection:bg-orange-200">
      
      {/* Dynamic Header Component */}
      <Navigation lang={lang} onToggleLang={handleToggleLang} coins={coins} />

      {/* 🚀 HERO SECTION */}
      <section className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-radial-at-t from-orange-100/30 via-warm-50 to-transparent">
        
        {/* Subtle geometric particles */}
        <div className="absolute top-24 left-[10%] text-amber-300 animate-pulse pointer-events-none">
          <Sparkle className="w-10 h-10 stroke-1" />
        </div>
        <div className="absolute bottom-16 right-[12%] text-orange-250 animate-bounce pointer-events-none">
          <Sparkle className="w-6 h-6 stroke-1" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10" id="hero-heading-container">
          
          <div className="inline-flex items-center space-x-2 bg-amber-100 border border-amber-200 text-amber-900 rounded-full px-4 py-1 text-xs font-bold leading-normal mb-8">
            <span>✨</span>
            <span>{isJa ? '世界一ハードルの低い「超共感型ミニマルSNS」' : 'The World\'s Most Carefree Minimal SNS'}</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-warm-950 font-display">
            {isJa ? '地味っち' : 'Jimicchi'}
          </h1>
          
          <span className="text-xl sm:text-2xl font-semibold text-orange-600 block mt-2 font-mono">
            ~ Tiny accomplishments are the stars ~
          </span>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-warm-700 leading-relaxed mt-6">
            {isJa
              ? '「フォロワー数」「インフルエンサー」「投資実績自慢」に疲れ切ったあなたに贈る聖域。靴下を脱いだ時の解放感や、USBを1発で挿せた奇跡を、お茶をすすりながらゆるっと分かち合いましょう。'
              : 'A warm oasis created to escape conventional clout-chasing streams. Share local micro-victories like bare-feet post-work comfort or plugging USB cables correctly on the first attempt.'}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Live CTA button */}
            <a
              href="https://jimicchi-418609097229.asia-east1.run.app/"
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-warm-50 font-bold text-sm px-8 py-4 rounded-2xl shadow-md transition-transform duration-200 hover:scale-102 flex items-center justify-center gap-2 cursor-pointer"
              id="hero-launch-app-action"
            >
              <span>{isJa ? '地味っちで、お茶を飲む（アプリを開く）' : 'Launch Jimicchi (Go to Live App)'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Playground Scroller button */}
            <button
              onClick={scrollToSimulator}
              className="w-full sm:w-auto bg-warm-100/80 hover:bg-warm-200 text-warm-850 hover:text-warm-950 font-semibold text-sm px-6 py-4 rounded-2xl border border-warm-300 transition-colors duration-200 cursor-pointer text-center"
              id="hero-scroll-simulator-action"
            >
              {isJa ? 'デモであそぶ（体験シミュレーター）' : 'Try Interactive Sandbox'}
            </button>
          </div>

          {/* Quick Stats display */}
          <div className="mt-12 flex items-center justify-center gap-8 text-xs font-mono text-warm-500">
            <div className="flex flex-col items-center">
              <span className="font-bold text-warm-850 text-base">0%</span>
              <span>{isJa ? '自慢広告率' : 'Slick Ads Ratio'}</span>
            </div>
            <div className="h-6 w-px bg-warm-250" />
            <div className="flex flex-col items-center">
              <span className="font-bold text-warm-850 text-base">Perfect</span>
              <span>{isJa ? '日英バイリンガル展開' : 'EN & JA Localized'}</span>
            </div>
            <div className="h-6 w-px bg-warm-250" />
            <div className="flex flex-col items-center">
              <span className="font-bold text-warm-850 text-base">Free</span>
              <span>{isJa ? '登録・利用料' : 'Subscription Cost'}</span>
            </div>
          </div>

        </div>
      </section>

      {/* 📊 ADVANTAGES & COMPREHENSIVE VIEW SECTION */}
      <FeatureCards lang={lang} />

      {/* 🍵 POCO THE高校生 ORIGIN STORY UNIT */}
      <PocoQuote lang={lang} />

      {/* 🕹️ PLAYGROUND SYSTEM: INTERACTIVE DEMO SANDBOX AREA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-warm-200" id="jimicchi-interactive-playground">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Heading info */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-orange-650 uppercase bg-orange-100 px-3 py-1 rounded-full">
              {isJa ? '体験コーナー' : 'INTERACTIVE PLAYGROUND'}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-warm-900 mt-4 font-display">
              {isJa ? '地味っち体験シミュレーター' : 'Jimicchi Experience Sandbox'}
            </h2>
            <p className="text-sm text-warm-600 mt-3">
              {isJa 
                ? 'ガチャを回して称号やアバター枠を当てて、自分のプロフィールを飾りましょう！タイムラインで「それな！」を押してコインを集められます。※このセッションのデータはローカルにのみ一時保存されます。'
                : 'Earn Gacha Coins (GC) by voting on surveys or stamping nearby feeds. Crank capsule toys to customize your character card!'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* COLUMN A: Dynamic Profile Card & Gacha Machine */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* 1. DYNAMIC CUSTOMIZABLE PROFILE CARD */}
              <div className="bg-warm-100 p-6 rounded-3xl border border-warm-300/80 shadow-sm relative overflow-hidden" id="dynamic-profile-preview-card">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-200/20 to-transparent pointer-events-none rounded-bl-full animate-pulse" />
                
                <span className="text-[10px] font-bold tracking-wider text-warm-400 font-mono uppercase block mb-3">
                  {isJa ? '👤 あなたの地味っち会員証 (Profile Card)' : '👤 Your Active Jimicchi ID card'}
                </span>

                {/* Main Member ID Panel */}
                <div className="bg-warm-50 rounded-2xl border border-warm-250 p-5 flex items-center space-x-4 shadow-sm select-none">
                  {/* Dynamic Custom avatar Border */}
                  <div className={`w-16 h-16 rounded-2xl bg-orange-150 flex items-center justify-center text-3xl font-extrabold shadow-inner relative select-none transition-all duration-300 ${currentBorder}`}>
                    <span className="drop-shadow-sm">{activeAvatarEmoji}</span>
                    {currentBadge && (
                      <span className="absolute -bottom-1 -right-1 bg-warm-100 border border-warm-350 p-0.5 rounded text-xs leading-none shadow-sm" title="Equipped Badge">
                        {currentBadge}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 font-mono px-2 py-0.5 rounded-full font-bold">
                      {isJa ? '装備中の称号・世界線' : 'Active Title & Timeline'}
                    </span>
                    <h3 className={`text-base font-extrabold font-display mt-1.5 truncate ${getCombinedTitleStyle()}`}>
                      {currentPrefix} {currentSuffix}
                    </h3>
                    <p className="text-xs text-warm-500 font-mono mt-0.5">
                      {isJa ? 'お茶の間のあたたかい凡人' : '@cozy_earthling'}
                    </p>
                  </div>
                </div>

                {/* Sub Tab Buttons Row */}
                <div className="flex border-b border-warm-300/65 mt-4 text-xs font-semibold overflow-x-auto gap-0.5 scrollbar-none" id="profile-sub-tabs">
                  <button
                    onClick={() => setProfileTab('equip')}
                    className={`flex-1 py-2 text-center border-b-2 cursor-pointer transition-colors ${
                      profileTab === 'equip' ? 'border-orange-500 text-orange-950 font-bold' : 'border-transparent text-warm-500 hover:text-warm-700'
                    }`}
                  >
                    ⚙️ {isJa ? '装備' : 'Equip'}
                  </button>
                  <button
                    onClick={() => setProfileTab('wallet')}
                    className={`flex-1 py-2 text-center border-b-2 cursor-pointer transition-colors ${
                      profileTab === 'wallet' ? 'border-orange-500 text-orange-950 font-bold' : 'border-transparent text-warm-500 hover:text-warm-700'
                    }`}
                  >
                    💼 {isJa ? '地味財布' : 'Wallet'}
                  </button>
                  <button
                    onClick={() => setProfileTab('archive')}
                    className={`flex-1 py-2 text-center border-b-2 cursor-pointer transition-colors ${
                      profileTab === 'archive' ? 'border-orange-500 text-orange-950 font-bold' : 'border-transparent text-warm-500 hover:text-warm-700'
                    }`}
                  >
                    👣 {isJa ? 'あしあと' : 'Archive'}
                  </button>
                </div>

                {/* Tab Contents */}
                <div className="mt-4" id="profile-tab-content">
                  
                  {/* TAB A: EQUIP PANEL */}
                  {profileTab === 'equip' && (
                    <div className="space-y-4 animate-fadeIn">
                      
                      {/* Avatar Preset List */}
                      <div>
                        <span className="text-[10px] text-warm-400 font-bold block mb-1.5 uppercase font-mono">
                          {isJa ? '🤖 マイ地味アバターのきせかえ' : '🤖 Select Avatar Character Preset'}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {AVATAR_PRESETS.map((p) => {
                            const isSelected = avatarSeed === p.id;
                            return (
                              <button
                                key={p.id}
                                onClick={() => setAvatarSeed(p.id)}
                                className={`text-sm px-2.5 py-1.5 rounded-xl border flex items-center gap-1 cursor-pointer transition-all ${
                                  isSelected
                                    ? 'bg-orange-500 text-white border-orange-600 shadow-sm font-bold scale-102'
                                    : 'bg-warm-50 border-warm-250 text-warm-800 hover:bg-warm-100'
                                }`}
                                title={isJa ? p.nameJa : p.nameEn}
                              >
                                <span className="text-[15px]">{p.emoji}</span>
                                <span className="text-[10px]">{isJa ? p.nameJa : p.nameEn}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Customize Equipment from Unlocked List */}
                      <div>
                        <span className="text-[10px] text-warm-400 font-bold block mb-1.5 uppercase font-mono">
                          {isJa ? '🏷️ 所有称号・枠・バッジからワンタップ装備' : '🏷️ Click Unlocked Collectible to Equip'}
                        </span>

                        <div className="max-h-[170px] overflow-y-auto bg-warm-50/80 border border-warm-200/60 p-2.5 rounded-xl space-y-2 scrollbar-thin">
                          {unlockedCollectibles.length === 0 ? (
                            <p className="text-[11px] text-warm-400 italic">
                              {isJa ? '装備できるアイテムがありません。ガチャを回しましょう！' : 'Your vault is empty! Unlock items in Gacha below.'}
                            </p>
                          ) : (
                            <div className="flex flex-wrap gap-1.5">
                              {unlockedCollectibles.map((item) => {
                                const isEquipped = 
                                  (item.type === 'prefix' && currentPrefix === (isJa ? item.nameJa : item.nameEn)) ||
                                  (item.type === 'suffix' && currentSuffix === (isJa ? item.nameJa : item.nameEn)) ||
                                  (item.type === 'border' && currentBorder === item.value) ||
                                  (item.type === 'badge' && currentBadge === item.value);

                                return (
                                  <button
                                    key={item.id}
                                    onClick={() => {
                                      if (item.type === 'prefix') setCurrentPrefix(isJa ? item.nameJa : item.nameEn);
                                      if (item.type === 'suffix') setCurrentSuffix(isJa ? item.nameJa : item.nameEn);
                                      if (item.type === 'border' && item.value) setCurrentBorder(item.value);
                                      if (item.type === 'badge' && item.value) setCurrentBadge(item.value);
                                    }}
                                    className={`text-[10px] font-sans px-2 py-1 rounded-lg border cursor-pointer transition-all ${
                                      isEquipped
                                        ? 'bg-amber-100 text-amber-950 border-amber-300 font-bold ring-1 ring-amber-300'
                                        : 'bg-warm-100 border-warm-200 text-warm-750 hover:bg-orange-50/50'
                                    }`}
                                  >
                                    <span className="mr-1">
                                      {item.type === 'prefix' ? '🏷️' : item.type === 'suffix' ? '🏷️' : item.type === 'border' ? '🖼️' : '🎗️'}
                                    </span>
                                    {isJa ? item.nameJa : item.nameEn}
                                    <span className="ml-1 text-[8px] bg-warm-250 px-1 rounded text-warm-500 font-mono">
                                      {item.rarity}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                  )}

                  {/* TAB B: WALLET PANEL */}
                  {profileTab === 'wallet' && (
                    <div className="space-y-4 animate-fadeIn">
                      
                      {/* Coins and Shards Boxes */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="bg-amber-50 rounded-xl border border-amber-200 p-3 text-center">
                          <span className="text-[9px] text-amber-500 block font-mono font-bold uppercase tracking-wider">
                            {isJa ? '地味コイン残高' : 'COIN BALANCE'}
                          </span>
                          <span className="text-sm font-black text-amber-900 font-mono block mt-1">
                            🪙 {coins} GC
                          </span>
                        </div>
                        <div className="bg-cyan-50 rounded-xl border border-cyan-200 p-3 text-center">
                          <span className="text-[9px] text-cyan-600 block font-mono font-bold uppercase tracking-wider">
                            {isJa ? '交換シャード数' : 'SHARDS CASE'}
                          </span>
                          <span className="text-sm font-black text-cyan-950 font-mono block mt-1">
                            💎 {shards} Shards
                          </span>
                        </div>
                      </div>

                      {/* Display Vault statistics */}
                      <div className="bg-warm-50 p-3 rounded-xl border border-warm-200 text-[11px] text-warm-700">
                        <div className="flex justify-between font-bold border-b border-warm-150 pb-1.5 mb-1.5">
                          <span>{isJa ? 'アンロック済みの収集品' : 'Unlocked Vault items'}</span>
                          <span>{unlockedCollectibles.length} / {INITIAL_COLLECTIBLES.length}</span>
                        </div>
                        <p className="text-[10px] text-warm-500 leading-relaxed">
                          {isJa
                            ? '💡 ガチャで既に持っているアイテムを引くと、自動でお宝シャードに分解されます。シャード交換ショップで最高レアの称号を直接指名交換することもできます！'
                            : '💡 Getting a duplicates in Gacha decomposes it to premium exchange shards instantly.'}
                        </p>
                      </div>

                    </div>
                  )}

                  {/* TAB C: WRITE ARCHIVE PANEL */}
                  {profileTab === 'archive' && (
                    <div className="space-y-3 animate-fadeIn">
                      <span className="text-[10px] text-warm-400 font-bold block uppercase font-mono">
                        {isJa ? '👣 あなたの書き込み履歴 (足あと履歴)' : '👣 Your Simulation Footprints'}
                      </span>
                      
                      <div className="max-h-[200px] overflow-y-auto space-y-2 bg-warm-50 border border-warm-200 p-3 rounded-xl scrollbar-thin">
                        {posts.filter((p) => p.username === (isJa ? 'あなた（地味っち体験者）' : 'You (Visitor)')).length === 0 ? (
                          <div className="text-center py-6">
                            <span className="text-2xl text-warm-300 block mb-1">🍵</span>
                            <p className="text-[10px] text-warm-400 italic">
                              {isJa
                                ? 'まだ書いた「あしあと」はありません。右側のタイムラインからあるあるエピソードを投稿してみよう！'
                                : 'No footprint logs recorded yet. Composed posts in the right feed appear here.'}
                            </p>
                          </div>
                        ) : (
                          posts
                            .filter((p) => p.username === (isJa ? 'あなた（地味っち体験者）' : 'You (Visitor)'))
                            .map((p) => (
                              <div key={p.id} className="bg-white p-2.5 rounded-lg border border-warm-200 text-xs">
                                <div className="text-[9px] text-warm-400 font-mono">
                                  {p.prefix} {p.suffix} • {isJa ? 'あなた' : 'You'}
                                </div>
                                <p className="text-warm-900 font-serif leading-relaxed mt-1">
                                  {isJa ? p.contentJa : p.contentEn}
                                </p>
                                <div className="mt-1 flex items-center gap-1 text-[9px] text-orange-600 font-bold">
                                  <span>💖 {p.empatheticCount}</span>
                                  <span className="text-warm-400 font-normal">
                                    {isJa ? '人の共感' : 'empathy stamps'}
                                  </span>
                                </div>
                              </div>
                            ))
                        )}
                      </div>
                    </div>
                  )}

                </div>

              </div>

              {/* 2. DIGITAL COIN GACHA */}
              <GachaSimulator
                coins={coins}
                shards={shards}
                onSpendCoins={(amount) => setCoins((prev) => prev - amount)}
                onAddCoins={(amount) => setCoins((prev) => prev + amount)}
                onSpendShards={(amount) => setShards((prev) => prev - amount)}
                onAddShards={(amount) => setShards((prev) => prev + amount)}
                unlockedList={unlockedCollectibles}
                onUnlockNew={handleUnlockNew}
                lang={lang}
              />

            </div>

            {/* COLUMN B: Timeline feed & Jimi Plaza Actions tabs */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Timeline Feed simulation */}
              <TimelineSimulator
                posts={posts}
                onAddPost={handleAddPost}
                onEmpathize={handleEmpathize}
                lang={lang}
                unlockedCollectibles={unlockedCollectibles}
                currentPrefix={currentPrefix}
                currentSuffix={currentSuffix}
                onChangePrefix={setCurrentPrefix}
                onChangeSuffix={setCurrentSuffix}
              />

              {/* Plaza community events space */}
              <PlazaSimulator
                surveys={surveys}
                onVoteSurvey={handleVoteSurvey}
                quest={quest}
                onContributeQuest={handleContributeQuest}
                diary={diary}
                onAddDiaryEntry={handleAddDiaryEntry}
                bunko={bunko}
                onAddBunkoLine={handleAddBunkoLine}
                haikus={haikus}
                onVoteHaiku={handleVoteHaiku}
                onAddHaiku={handleAddHaiku}
                dajares={dajares}
                onVoteDajare={handleVoteDajare}
                onAddDajare={handleAddDajare}
                lang={lang}
              />

            </div>

          </div>

          {/* 📈 DYNAMIC REAL-TIME JIMI STOCK MARKET (JSE) */}
          <div className="mt-12" id="global-jse-section">
            <JimiStockExchange
              coins={coins}
              onSpendCoins={(amount) => setCoins((prev) => prev - amount)}
              onAddCoins={(amount) => setCoins((prev) => prev + amount)}
              lang={lang}
              posts={posts}
            />
          </div>

        </div>
      </section>

      {/* 🛡️ SYSTEM GUIDELINES BOARD / "聖域を美しくデコレート" */}
      <section className="py-20 bg-warm-150 px-4 sm:px-6 lg:px-8 border-t border-warm-200">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <span className="text-xs font-bold tracking-widest text-warm-600 uppercase bg-warm-250 px-3 py-1 rounded-full">
              {isJa ? '平和なコミュニティの憲章' : 'THE GUIDELINES'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-warm-900 mt-4 font-display">
              {isJa ? '「お茶の間」の聖域を守るためのガイドライン' : 'Preserving Our Absolute Sanctuary'}
            </h3>
            <p className="text-sm text-warm-600 mt-3 max-w-xl mx-auto">
              {isJa
                ? '地味っちは誰もが裸足の気楽さで集まれる場所。お互いのために、以下のやさしい憲章を設けています。'
                : 'Jimicchi is a barefoot lounge. We abide by simple warm principles so no one is intimidated or burned out.'}
            </p>
          </div>

          <div className="space-y-4" id="guidelines-accordion">
            
            {/* Guide Item 1 */}
            <div className="bg-warm-50 p-6 rounded-2xl border border-warm-300/60 shadow-sm">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-sm">
                  🙅‍♀️
                </div>
                <div>
                  <h4 className="font-bold text-sm text-warm-950 font-display">
                    {isJa ? 'タワマン・月収・フォロワー自慢・強い実績アピールの禁止' : 'Strict Ban on Flexing Wealth or Reach'}
                  </h4>
                  <p className="text-xs text-warm-650 mt-1.5 leading-relaxed">
                    {isJa
                      ? '「今日の投資利益率」「一等地での豪華なお祝い会」「フォロワーが何万人増えた」といった優越感を煽る投稿はご遠慮ください。ここでは「24時間起きっぱなしに耐えた自分の背骨」「目玉焼きの黄身が割れずに綺麗に焼けた日」が一番の王様です。'
                      : 'Posts bragging about revenue margins, high-end vacation spots, or professional clout will be filtered out. In Jimicchi, perfect sunny-side-ups or holding off on double snoozes are our supreme achievements.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Guide Item 2 */}
            <div className="bg-warm-50 p-6 rounded-2xl border border-warm-300/60 shadow-sm">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-sm">
                  👮‍♂️
                </div>
                <div>
                  <h4 className="font-bold text-sm text-warm-950 font-display">
                    {isJa ? '通報・パトロール・健全なGoogle/Firebase認証による隔離システム' : 'Empathetic Moderation & Zero-Spam Shields'}
                  </h4>
                  <p className="text-xs text-warm-650 mt-1.5 leading-relaxed">
                    {isJa
                      ? '高校生Pocoが設計したセキュリティ設計により、誹謗中傷やアドフラウド（詐欺広告スパム）、マウント発言は自動探知され、お茶の間の平穏から迅速に隔離されます。誰もが24時間、絶対に傷つかない平和なお茶の間をクリーンに維持します。'
                      : 'With our quick database cleanups based on Google Workspace / Firebase rules, malicious remarks and toxic comments are instantly isolated. We work 24/7 to guarantee an environment where you are truly safe.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Guide Item 3 */}
            <div className="bg-warm-50 p-6 rounded-2xl border border-warm-300/60 shadow-sm">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-sm">
                  🍵
                </div>
                <div>
                  <h4 className="font-bold text-sm text-warm-950 font-display">
                    {isJa ? '完全無料・広告一切なし・あなたの時間が商品ではありません' : 'Complete Privacy-Oriented Experience'}
                  </h4>
                  <p className="text-xs text-warm-650 mt-1.5 leading-relaxed">
                    {isJa
                      ? '地味っちは利益やアフィリエイト、過剰なトラッキングを目的としていません。あなたの生活の「微細なぬくもり」がお互いの心をそっと温め合うためだけに存在します。安心してお茶を飲みにお越しください。'
                      : 'Jimicchi refuses intrusive cookies or attention monetization loops. Our server only aims to cozy up your screen and make you feel at home. Take your time, sip tea, and browse comfortably.'}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 🚀 QUICK CONCLUDING BOTTOM CALL-TO-ACTION CARD */}
      <section className="py-24 px-4 bg-gradient-to-b from-warm-50 to-orange-50 text-center border-t border-warm-200">
        <div className="max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-3xl mx-auto mb-6 select-none animate-bounce">
            🍵
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-warm-950 font-display">
            {isJa ? '今すぐ地味っちであそぼう' : 'Join Our Peaceful Hearth'}
          </h3>
          <p className="text-xs text-warm-600 mt-3 leading-relaxed">
            {isJa
              ? 'インストールは不要です。Googleアカウントを使って1タップで安全に登録するか、登録なしで誰でもすぐにお茶の間の仲間入りができます。心の鎧を降ろしにおいで。'
              : 'No app download requested. Simply sign in with Google or join as a cozy guest visitor instantly!'}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://jimicchi-418609097229.asia-east1.run.app/"
              target="_blank"
              referrerPolicy="no-referrer"
              className="bg-warm-900 hover:bg-warm-950 text-white font-bold text-xs py-4 px-8 rounded-2xl cursor-pointer flex items-center justify-center gap-1.5 shadow"
              id="cta-bottom-button"
            >
              <span>{isJa ? '地味っち本編を別ウィンドウで開く' : 'Open Jimicchi App'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-warm-100 border-t border-warm-200 py-12 text-center text-xs text-warm-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex justify-center items-center gap-1">
            <span>© 2026 地味っち (Jimicchi). Crafted with absolute love & tea</span>
            <span>🍊</span>
          </div>
          <p className="text-[10px] text-warm-400">
            Designed by Poco (High School Sophomore Solo Maker). No logs, zero telemetry. Keeping social media human again.
          </p>
        </div>
      </footer>

    </div>
  );
}
