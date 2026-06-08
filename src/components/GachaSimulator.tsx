/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CollectibleItem, Language } from '../types';
import { INITIAL_COLLECTIBLES } from '../data';
import { Gift, Sparkles, Coins, HelpCircle, RefreshCw, Trophy, ShieldCheck, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GachaSimulatorProps {
  coins: number;
  shards: number;
  onSpendCoins: (amount: number) => void;
  onAddCoins: (amount: number) => void;
  onSpendShards: (amount: number) => void;
  onAddShards: (amount: number) => void;
  unlockedList: CollectibleItem[];
  onUnlockNew: (item: CollectibleItem) => { wasDuplicate: boolean; shardsAwarded: number };
  lang: Language;
}

export default function GachaSimulator({
  coins,
  shards,
  onSpendCoins,
  onAddCoins,
  onSpendShards,
  onAddShards,
  unlockedList,
  onUnlockNew,
  lang
}: GachaSimulatorProps) {
  const isJa = lang === 'ja';
  
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinType, setSpinType] = useState<'single' | 'multi'>('single');
  const [capsuleColor, setCapsuleColor] = useState<string>('bg-orange-400');
  const [pityCount, setPityCount] = useState(0); // 0 to 10. 10 guarantees high rarity!
  
  // Track detailed list of recently rolled item results and their shard metadata
  const [lastPullResults, setLastPullResults] = useState<{
    item: CollectibleItem;
    wasDuplicate: boolean;
    shardsAwarded: number;
  }[]>([]);

  const capsuleColors = [
    'bg-red-400',
    'bg-blue-400',
    'bg-yellow-400',
    'bg-green-400',
    'bg-purple-400',
    'bg-pink-400',
    'bg-emerald-400',
    'bg-orange-400'
  ];

  // Specific high-tier items available in the Premium Shard Exchange Shop
  const SHOP_ITEMS = [
    { id: 'p12', cost: 10, item: INITIAL_COLLECTIBLES.find(c => c.id === 'p12') },
    { id: 's10', cost: 10, item: INITIAL_COLLECTIBLES.find(c => c.id === 's10') },
    { id: 'b7', cost: 20, item: INITIAL_COLLECTIBLES.find(c => c.id === 'b7') },
    { id: 'dg9', cost: 15, item: INITIAL_COLLECTIBLES.find(c => c.id === 'dg9') }
  ].filter(s => s.item !== undefined) as { id: string; cost: number; item: CollectibleItem }[];

  const [shopSuccessMsg, setShopSuccessMsg] = useState<string | null>(null);

  // Pick individual random collectible with pity parameter support
  const pickCollectible = (isGuaranteedPremium: boolean) => {
    let pool = INITIAL_COLLECTIBLES;
    if (isGuaranteedPremium) {
      // Premium filter out 'Common' and 'Uncommon' to guarantee high-tier rolls!
      pool = INITIAL_COLLECTIBLES.filter(c => c.rarity !== 'Common' && c.rarity !== 'Uncommon');
      if (pool.length === 0) pool = INITIAL_COLLECTIBLES;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  };

  // Perform single capsule toy crank
  const handleSinglePull = () => {
    if (coins < 50) {
      alert(
        isJa
          ? '地味コイン(GC)が不足しています！「ログイン +100 GC」ボタンでコインを補充してください🍵'
          : 'Not enough Gacha Coins! Click the "Daily +100 GC" button above to replenish🍵'
      );
      return;
    }

    onSpendCoins(50);
    setIsSpinning(true);
    setSpinType('single');
    setLastPullResults([]);

    const randomColor = capsuleColors[Math.floor(Math.random() * capsuleColors.length)];
    setCapsuleColor(randomColor);

    setTimeout(() => {
      // Calculate pity trigger
      const currentPity = pityCount + 1;
      const isPityTriggered = currentPity >= 10;
      
      const rolledItem = pickCollectible(isPityTriggered);
      const { wasDuplicate, shardsAwarded } = onUnlockNew(rolledItem);

      // Reset pity on premium trigger
      if (isPityTriggered || ['Rare', 'Epic', 'Legendary', 'Cosmic', 'Mythic'].includes(rolledItem.rarity)) {
        setPityCount(0);
      } else {
        setPityCount(currentPity);
      }

      setLastPullResults([{ item: rolledItem, wasDuplicate, shardsAwarded }]);
      setIsSpinning(false);
    }, 1500);
  };

  // Perform 10-Pull cascade
  const handleMultiPull = () => {
    if (coins < 500) {
      alert(
        isJa
          ? '地味コイン(GC)が不足しています！10連回すには 500 GC が必要です。デモボーナスで補充してください🍵'
          : 'Not enough Gacha Coins! 10-Pull Gacha requires 500 GC. Top up demo coins for free🍵'
      );
      return;
    }

    onSpendCoins(500);
    setIsSpinning(true);
    setSpinType('multi');
    setLastPullResults([]);

    setTimeout(() => {
      let tempPity = pityCount;
      const results: { item: CollectibleItem; wasDuplicate: boolean; shardsAwarded: number }[] = [];

      for (let i = 0; i < 10; i++) {
        tempPity += 1;
        // The 10th pull of a 10-pull is certified premium guaranteed to reward nice things!
        const isGuaranteed = tempPity >= 10 || i === 9;
        const rolledItem = pickCollectible(isGuaranteed);
        const { wasDuplicate, shardsAwarded } = onUnlockNew(rolledItem);

        if (isGuaranteed || ['Rare', 'Epic', 'Legendary', 'Cosmic', 'Mythic'].includes(rolledItem.rarity)) {
          tempPity = 0;
        }

        results.push({ item: rolledItem, wasDuplicate, shardsAwarded });
      }

      setPityCount(tempPity);
      setLastPullResults(results);
      setIsSpinning(false);
    }, 1800);
  };

  // Purchase direct exclusive item with shards
  const handlePurchaseShopItem = (item: CollectibleItem, cost: number) => {
    if (shards < cost) {
      alert(
        isJa
          ? `交換シャードが不足しています！現在の所有数は 💎 ${shards} 個です。（必要数: ${cost}）`
          : `Insufficient exchange shards! You only have 💎 ${shards} (Required: ${cost}).`
      );
      return;
    }

    // Spend shards
    onSpendShards(cost);
    // Add to unlockedcollectibles
    onUnlockNew(item);

    setShopSuccessMsg(
      isJa
        ? `🎉 独占称号「${item.nameJa}」の指名交換に成功しました！マイ会員証からいつでも装備できます！`
        : `🎉 Exchanged and acquired unique collectible "${item.nameEn}" successfully!`
    );

    setTimeout(() => setShopSuccessMsg(null), 5000);
  };

  const getRarityBadge = (rarity: string) => {
    switch (rarity) {
      case 'Mythic':
        return 'bg-amber-100 text-amber-900 border-amber-400 font-extrabold animate-pulse ring-1 ring-amber-300';
      case 'Cosmic':
        return 'bg-pink-100 text-pink-900 border-pink-400 font-bold';
      case 'Legendary':
        return 'bg-orange-100 text-orange-900 border-orange-400 font-bold';
      case 'Epic':
        return 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-200';
      case 'Rare':
        return 'bg-blue-100 text-blue-900 border-blue-200';
      case 'Uncommon':
        return 'bg-emerald-50 text-emerald-950 border-emerald-250';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  // Calculate sum of shards earned in the last pulls
  const totalShardsEarnedInLastPull = lastPullResults.reduce((sum, r) => sum + r.shardsAwarded, 0);

  return (
    <div className="bg-warm-50 rounded-3xl border border-warm-200 p-6 sm:p-8 shadow-sm space-y-6" id="gacha-sim-container">
      
      {/* Title block */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-warm-900 font-display flex items-center gap-2">
            <Gift className="w-5 h-5 text-amber-600 animate-pulse" />
            {isJa ? '地味っち懐かしのカプセルトイ' : 'Jimicchi Classic Gacha'}
          </h3>
          <p className="text-xs text-warm-500 mt-1">
            {isJa
              ? 'GCを消費して回そう！重複アイテムは自動でシャードに変換されます。'
              : 'Pull nostalgic capsule toys. Duplicates decompose into shards.'}
          </p>
        </div>
        
        {/* Top-up demo budget */}
        <button
          onClick={() => onAddCoins(100)}
          className="text-[9px] bg-amber-500 hover:bg-amber-600 text-white font-black px-2.5 py-1 rounded-full cursor-pointer transition-all flex items-center gap-1 border border-amber-500 shadow-sm"
          title={isJa ? 'ログインボーナス・デモ用補充' : 'Top up demo coins for free'}
        >
          <span>🎁 {isJa ? 'コイン補充 +100 GC' : 'Daily Recieve +100 GC'}</span>
        </button>
      </div>

      {/* Gacha Arena representation */}
      <div className="relative bg-warm-120 border border-warm-250 rounded-2xl p-5 flex flex-col items-center justify-center overflow-hidden h-[210px]" id="gacha-machine-graphics">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-100/30 to-warm-120/50 pointer-events-none" />

        {/* Dome containing mini-bouncing spheres */}
        <div className="w-24 h-24 rounded-full border-4 border-warm-350 bg-white/50 flex flex-wrap gap-1 p-2 items-center justify-center shadow-inner relative overflow-hidden">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/70 to-transparent pointer-events-none rounded-b-full" />
          
          {!isSpinning ? (
            <>
              <div className="w-3.5 h-3.5 rounded-full bg-red-400 border border-red-500 shadow-sm animate-bounce" />
              <div className="w-3.5 h-3.5 rounded-full bg-blue-400 border border-blue-500 shadow-sm animate-pulse" />
              <div className="w-3.5 h-3.5 rounded-full bg-yellow-400 border border-yellow-500 shadow-sm" />
              <div className="w-3.5 h-3.5 rounded-full bg-purple-400 border border-purple-500 shadow-sm animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-3.5 h-3.5 rounded-full bg-pink-400 border border-pink-500 shadow-sm animate-pulse" />
              <div className="w-3.5 h-3.5 rounded-full bg-green-400 border border-green-500 shadow-sm" />
            </>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <RefreshCw className="w-8 h-8 text-orange-500 animate-spin" />
              <span className="text-[10px] font-bold text-orange-600 mt-1 uppercase font-mono tracking-wider animate-pulse">Spinning...</span>
            </div>
          )}
        </div>

        {/* Pull Control buttons section */}
        <div className="mt-4 w-full flex gap-3 max-w-xs">
          <button
            onClick={handleSinglePull}
            disabled={isSpinning}
            className={`flex-1 py-2.5 rounded-xl border font-bold text-xs cursor-pointer flex flex-col items-center justify-center transition-all ${
              isSpinning
                ? 'bg-warm-200 text-warm-400 border-warm-300 cursor-not-allowed'
                : 'bg-white hover:bg-orange-50 border-warm-350 text-warm-800 hover:text-orange-950 active:scale-97 hover:scale-102 shadow-sm'
            }`}
          >
            <span className="font-sans font-black">1回ガチャ (Single)</span>
            <span className="text-[9px] text-warm-500 font-mono mt-0.5">🪙 50 GC</span>
          </button>

          <button
            onClick={handleMultiPull}
            disabled={isSpinning}
            className={`flex-1 py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer flex flex-col items-center justify-center transition-all ${
              isSpinning
                ? 'bg-warm-250 text-warm-400 border-warm-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 active:scale-97 hover:scale-102 shadow'
            }`}
          >
            <span className="font-sans font-black">🌟 10連ガチャ (10x)</span>
            <span className="text-[9px] text-amber-100 font-mono mt-0.5 font-bold">🪙 500 GC</span>
          </button>
        </div>
      </div>

      {/* Ceiling & Pity Meter */}
      <div className="bg-warm-100 border border-warm-250 p-3 rounded-xl">
        <div className="flex justify-between items-center text-[10px] font-bold text-warm-600 font-mono">
          <span>🎯 {isJa ? '高レア(Rare以上)確定の天井まで' : 'NEXT premium pity progress'}</span>
          <span>{pityCount} / 10 Pulls</span>
        </div>
        <div className="w-full h-2.5 bg-warm-250 rounded-full overflow-hidden border border-warm-300 mt-1.5 relative">
          <div
            style={{ width: `${(pityCount / 10) * 100}%` }}
            className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-orange-400 to-amber-500 transition-all duration-300 rounded-full"
          />
        </div>
        <span className="text-[9px] text-warm-500 block mt-1 leading-none">
          {isJa
            ? '※ 10回目に到達するか、または10連ガチャを行うことで、激レアやレジェンダリー、最高峰神話級の称号・バッジが確定でドロップします！'
            : '※ Hitting 10 counts or performing 10-Pull guarantees at least one premium high-scarcity item!'}
        </span>
      </div>

      {/* Capsule result display box with scrollable list */}
      <div className="min-h-[105px]" id="capsule-modal-reward">
        <AnimatePresence mode="wait">
          {lastPullResults.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-amber-100/55 border border-amber-300/80 rounded-2xl p-4 space-y-3 shadow-inner"
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-amber-800 tracking-wider uppercase font-mono">
                  {isJa ? '🎉 ガチャ開封成功！' : '🎉 CAPSULES POPPED!'}
                </span>
                
                {totalShardsEarnedInLastPull > 0 && (
                  <span className="text-[10px] bg-cyan-100 text-cyan-800 border border-cyan-300 rounded px-1.5 py-0.5 font-mono font-bold">
                    {isJa ? `自動分解: 💎 +${totalShardsEarnedInLastPull} シャード` : `Bonus 💎 +${totalShardsEarnedInLastPull} Shards`}
                  </span>
                )}
              </div>

              {/* Grid or List of pulled items */}
              <div className={`grid gap-2 max-h-[150px] overflow-y-auto pr-1 scrollbar-thin ${
                lastPullResults.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
              }`}>
                {lastPullResults.map((res, index) => (
                  <div key={index} className="bg-white/80 p-2.5 rounded-xl border border-warm-250 text-left relative flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-1 mb-1">
                        <span className={`text-[8px] px-1 py-0.5 rounded border leading-none font-bold ${getRarityBadge(res.item.rarity)}`}>
                          {res.item.rarity}
                        </span>
                        <span className="text-[8px] bg-warm-200 text-warm-600 px-1 rounded leading-none">
                          {res.item.type}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-warm-900 truncate">
                        {isJa ? res.item.nameJa : res.item.nameEn} {res.item.type === 'badge' && `[ ${res.item.value} ]`}
                      </h4>
                    </div>

                    {res.wasDuplicate && (
                      <div className="text-[8px] text-cyan-700 font-bold font-mono mt-1 flex items-center justify-between border-t border-cyan-100 pt-1">
                        <span>{isJa ? '既所有 -> 分解' : 'Duplicate'}</span>
                        <span>💎 +{res.shardsAwarded}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <p className="text-[9px] text-warm-500 text-center">
                {isJa
                  ? '※ 獲得物は会員証の「装備」タブからいつでもカスタマイズ変更できます。'
                  : '※ Check out your customizable options under the Equip tab on your member ID!'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-warm-120 hover:bg-warm-120/80 rounded-2xl border-2 border-dashed border-warm-250 p-6 text-center flex flex-col items-center justify-center text-warm-500"
            >
              <HelpCircle className="w-6 h-6 text-warm-350 mb-1 animate-pulse" />
              <p className="text-xs">
                {isJa
                  ? 'レバーまたは10連ボタンを回すと、新称号や枠がここに現れます。'
                  : 'Popped capsule treasures and title phrases will appear here.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* SHARD EXCHANGE SHOP / シャード交換所 */}
      <div className="pt-4 border-t border-warm-200">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-bold text-cyan-800 tracking-wider font-mono uppercase bg-cyan-100 border border-cyan-200 px-2 py-0.5 rounded flex items-center gap-1">
            <ShoppingBag className="w-3.5 h-3.5" />
            {isJa ? '特別シャード交換所 (Exchange Shop)' : 'Premium Shard Shop'}
          </span>
          <span className="text-xs font-mono font-bold text-cyan-950">
            💎 {shards} Shards Owned
          </span>
        </div>

        {shopSuccessMsg && (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 text-[10px] font-bold p-2.5 rounded-xl mb-3 animate-fadeIn">
            {shopSuccessMsg}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          {SHOP_ITEMS.map((si) => {
            const isOwned = unlockedList.some(u => u.id === si.item.id);
            return (
              <div key={si.id} className="bg-white border border-warm-250 p-2.5 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] bg-amber-100 text-amber-900 font-black px-1 rounded uppercase">
                      {si.item.rarity}
                    </span>
                    <span className="text-[9px] font-bold font-mono text-cyan-700">
                      💎 {si.cost}
                    </span>
                  </div>

                  <h5 className="text-[11px] font-extrabold text-warm-900 mt-1 truncate">
                    {isJa ? si.item.nameJa : si.item.nameEn}
                    {si.item.type === 'badge' && ` [ ${si.item.value} ]`}
                  </h5>
                  <p className="text-[8px] text-warm-400 mt-0.5">
                    {si.item.type === 'prefix' && (isJa ? '高級接頭辞' : 'Exclusive Prefix')}
                    {si.item.type === 'suffix' && (isJa ? '高級接尾辞' : 'Exclusive Suffix')}
                    {si.item.type === 'border' && (isJa ? '超希少オーラ枠' : 'Exclusive Aura Frame')}
                    {si.item.type === 'badge' && (isJa ? '神話ピクトバッジ' : 'Exclusive Pin Badge')}
                  </p>
                </div>

                <button
                  onClick={() => handlePurchaseShopItem(si.item, si.cost)}
                  disabled={isOwned}
                  className={`mt-2 w-full py-1 rounded text-[10px] font-bold font-sans cursor-pointer transition-colors ${
                    isOwned
                      ? 'bg-warm-150 text-warm-400 border border-warm-200 cursor-not-allowed'
                      : 'bg-cyan-600 hover:bg-cyan-700 text-white shadow-xs'
                  }`}
                >
                  {isOwned ? (isJa ? '所有済' : 'Owned') : (isJa ? '交換する' : 'Exchange')}
                </button>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
