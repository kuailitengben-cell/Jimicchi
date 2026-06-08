/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from '../types';
import { ShieldCheck, Sparkles, Smile, Landmark, Gift, Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface FeatureCardsProps {
  lang: Language;
}

export default function FeatureCards({ lang }: FeatureCardsProps) {
  const isJa = lang === 'ja';

  const compTable = [
    {
      item: isJa ? '投稿内容 / Content' : 'Post Content',
      sns: isJa ? 'キラキラした日常、実績自慢、オピニオン' : 'Glamorous lifestyles, humblebrags, strong opinions',
      jimi: isJa ? '極小の日常あるある、些細な失敗やささやかな幸運' : 'Tiny mundane everyday moments, small failures & slight lucks'
    },
    {
      item: isJa ? '評価軸 / Metric' : 'Target Metrics',
      sns: isJa ? 'インフルエンサー、フォロワー数、いいね数競争' : 'Influencers, followers count, hyper-competitive likes',
      jimi: isJa ? '純粋な「それな！」「わかる！」の共感スタンプ' : 'Pure "So True!" or "I feel you!" empathetic stamps'
    },
    {
      item: isJa ? 'ゲーム要素 / Game Loop' : 'Gaming Elements',
      sns: isJa ? 'なし（承認欲求の増幅のみ）' : 'None (just amplification of approval craving)',
      jimi: isJa ? '貯まったコインでガチャを回すコレクション要素' : 'Crank digital Gacha with daily coins to decorate profile'
    },
    {
      item: isJa ? '対立・誹謗中傷 / Community Safety' : 'Flaming & Hate',
      sns: isJa ? 'アルゴリズムにより炎上や対立が煽られやすい' : 'Algorithms promote controversy and outrage to boost views',
      jimi: isJa ? 'ガイドラインとシステム制限により世界一平和' : 'Strict community filters and restrictions guarantee peace'
    },
    {
      item: isJa ? '開発体制 / Developer' : 'Development Team',
      sns: isJa ? '巨大IT企業（広告や個人データの取得が目的）' : 'Big Tech Conglomerates (focused on ad revenue and logs)',
      jimi: isJa ? '現役高校生Pocoによる温かみのある個人開発' : 'Warm, handcrafted solo project by high schooler Poco'
    },
    {
      item: isJa ? 'ログイン / Signup' : 'Onboarding & Logins',
      sns: isJa ? '複雑なパスワード、個人情報の詳細な入力要求' : 'Complex credentials, extensive tracker permissions',
      jimi: isJa ? 'Google・Firebase 1タップ、または匿名お試し' : 'Seamless 1-tap Google flow or fast anonymous guest mode'
    }
  ];

  return (
    <section className="py-20 bg-warm-100/50 border-y border-warm-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-warm-600 uppercase bg-warm-200 px-3 py-1 rounded-full">
            {isJa ? '比較表' : 'COMPONENTS COMPARE'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-warm-900 mt-4 font-display">
            {isJa ? 'あえて「地味」を主役に。' : 'Embracing "Mundane" as the Hero'}
          </h2>
          <p className="text-base text-warm-700 mt-4 leading-relaxed">
            {isJa
              ? '他人のキラキラした生活、高級外車、実績アピールに疲れていませんか？地味っちは、そんなSNSの重圧から解放されるために作られた、全く新しい「超共感型ミニマルSNS」です。'
              : 'Tired of everyone showing off glamour, promotions, and luxury trips? Jimicchi is a custom sanctuary created to liberate you from modern social media anxiety.'}
          </p>
        </div>

        {/* Brand Comparison Grid Table */}
        <div className="bg-warm-50 rounded-3xl border border-warm-200 shadow-sm p-6 sm:p-8 mb-20 overflow-hidden" id="comparison-table-card">
          <h3 className="text-xl font-bold text-warm-900 mb-6 font-display flex items-center gap-2">
            <Smile className="w-5 h-5 text-warm-600 animate-pulse" />
            {isJa ? '他のSNSと地味っちの決定的な違い' : 'How Jimicchi Beats Conventional SNS'}
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-warm-200 text-xs text-warm-500 font-mono">
                  <th className="py-3 px-4 font-medium">{isJa ? '項目' : 'Item'}</th>
                  <th className="py-3 px-4 font-medium text-warm-500">{isJa ? '一般的なSNS' : 'Ordinary Giants'}</th>
                  <th className="py-3 px-4 font-semibold text-warm-900 bg-brand-50/50 rounded-t-xl">{isJa ? '地味っち (Jimicchi) 🍊' : 'Jimicchi 🍊'}</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-warm-100">
                {compTable.map((row, index) => (
                  <tr key={index} className="hover:bg-warm-100/30 transition-colors">
                    <td className="py-4 px-4 font-medium font-display text-warm-800">{row.item}</td>
                    <td className="py-4 px-4 text-warm-500">{row.sns}</td>
                    <td className="py-4 px-4 font-medium text-warm-950 bg-brand-50/50">{row.jimi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Feature Grid Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Main Characters */}
          <div className="bg-warm-50 p-8 rounded-3xl border border-warm-200 shadow-sm hover:translate-y-[-4px] transition-transform duration-300 flex flex-col justify-between" id="feature-card-1">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-orange-100 flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="text-lg font-bold text-warm-900 font-display">
                {isJa ? '世界一小さな日常が主役' : 'Mundane is the Protagonist'}
              </h4>
              <p className="text-sm text-warm-600 mt-3 leading-relaxed">
                {isJa
                  ? '「1日の終わりに靴下を脱いだ瞬間の解放感」「USB端子が裏表なしで1度目でカチッと入った奇跡」など。普通ならわざわざ発信しない愛おしい極小な出来事をお祝いします。'
                  : 'Taking off sweaty socks after work, plugging in a USB on the first attempt... those ultra-tiny, insignificant yet deeply comforting human moments are rewarded and celebrated.'}
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-orange-600 mt-6 bg-orange-50 px-3 py-1.5 rounded-xl w-fit">
              {isJa ? '🔍 贅沢・自慢・教訓は禁止' : '🔍 Brags & Lessons Banned'}
            </div>
          </div>

          {/* Card 2: Interactive loops */}
          <div className="bg-warm-50 p-8 rounded-3xl border border-warm-200 shadow-sm hover:translate-y-[-4px] transition-transform duration-300 flex flex-col justify-between" id="feature-card-2">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center mb-6">
                <Gift className="w-6 h-6 text-amber-600" />
              </div>
              <h4 className="text-lg font-bold text-warm-900 font-display">
                {isJa ? '地味コイン ＆ ガチャ' : 'Coin-op & Gacha Machine'}
              </h4>
              <p className="text-sm text-warm-600 mt-3 leading-relaxed">
                {isJa
                  ? 'ログインや他の人の投稿に共感（それな！スタンプ）することでお金（地味コイン：GC）を獲得可能。100種類以上の称号やアバター枠を回せるガチャに使い、プロフィールを最高に地味にデコれます。'
                  : 'Earn Jimicchi Coins (GC) through logging in or empathy stamps. Use them to crank the retro Capsule Machine to unlock 100+ prefixes, suffixes, and avatar decor frames to customize your profile card.'}
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-amber-600 mt-6 bg-amber-50 px-3 py-1.5 rounded-xl w-fit">
              {isJa ? '🕹️ 優劣ゼロの称号デコレーション' : '🕹️ Unbeaten Custom Titles'}
            </div>
          </div>

          {/* Card 3: Plaza surveys */}
          <div className="bg-warm-50 p-8 rounded-3xl border border-warm-200 shadow-sm hover:translate-y-[-4px] transition-transform duration-300 flex flex-col justify-between" id="feature-card-3">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center mb-6">
                <Landmark className="w-6 h-6 text-emerald-600" />
              </div>
              <h4 className="text-lg font-bold text-warm-900 font-display">
                {isJa ? 'イベントひろば (Jimi Plaza)' : 'Jimi Plaza Community Area'}
              </h4>
              <p className="text-sm text-warm-600 mt-3 leading-relaxed">
                {isJa
                  ? '「人類調査アンケート」や、みんなで協力して目標（スタンプ500回押そう！）を達成する「共闘クエスト」、1日1行の共同創作スレッド「地味日記・地味文庫」で、みんなとゆるやかに繋がれます。'
                  : 'Participate in funny 2-choice ultimate surveys ("Surveys"), clear community global milestones ("Co-op Quests"), or read and append to the collective 1-line-per-person relay chronicles ("Jimi Bunko").'}
              </p>
            </div>
            <div className="text-xs font-mono font-bold text-emerald-600 mt-6 bg-emerald-50 px-3 py-1.5 rounded-xl w-fit">
              {isJa ? '👥 みんなで創る究極のエッセイ' : '👥 Organic Global Relays'}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
