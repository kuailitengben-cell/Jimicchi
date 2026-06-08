/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from '../types';
import { Quote, MessageSquare, Coffee } from 'lucide-react';

interface PocoQuoteProps {
  lang: Language;
}

export default function PocoQuote({ lang }: PocoQuoteProps) {
  const isJa = lang === 'ja';

  return (
    <section className="py-20 bg-warm-50 relative overflow-hidden">
      {/* Decorative Warm Spotlights */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-amber-200/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-orange-200/20 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Card Frame */}
        <div className="bg-warm-100 border border-warm-200 p-8 sm:p-12 rounded-[2.5rem] shadow-sm relative" id="poco-quote-box">
          
          {/* Quote mark decorator */}
          <div className="absolute top-6 left-8 text-warm-200 pointer-events-none">
            <Quote className="w-16 h-16 fill-current opacity-30 text-warm-300" />
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8 relative z-10">
            {/* Hand-drawn style avatar for high schooler Poco */}
            <div className="relative">
              <div className="w-20 h-20 rounded-3xl bg-amber-500 flex items-center justify-center text-4xl select-none shadow-inner border border-amber-400 rotate-[-2deg]">
                🍵
              </div>
              <div className="absolute -bottom-1 -right-1 bg-warm-900 border border-warm-200 text-white rounded-full p-1.5 text-xs">
                <Coffee className="w-3.5 h-3.5 text-amber-300" />
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-warm-900 font-display">
                {isJa ? '高校生開発者 Poco の想い' : 'Poco\'s Crafting Philosophy'}
              </h3>
              <p className="text-xs text-warm-500 font-mono mt-1">
                {isJa ? 'Jimicchi Creator & Curator' : 'Creator & Solo Developer of Jimicchi'}
              </p>
            </div>
          </div>

          <div className="space-y-6 text-warm-800 leading-relaxed relative z-10 text-base sm:text-lg italic font-sans font-medium" id="poco-quote-content">
            {isJa ? (
              <>
                <p>
                  「日々生活していると、SNSを見てため息をつくことが増えました。あの子は海外旅行、このビジネス系インフルエンサーは月収○百万を達成、あのニュースは炎上……。いつの間にか、スマホ画面をスクロールするたびに、心にうっすらと鎧を装備させられているような感覚でした」
                </p>
                <p>
                  「誰もが、そんな鎧を玄関先で全部脱ぎ捨てて、おばあちゃん家でお茶をすする時みたいな、究極に無防備で心地よい時間をスマホの中に創り出せないか。そんな想いから『地味っち』は生まれました」
                </p>
                <p>
                  「1日の終わりに靴下を脱いだ瞬間のとろけるような最高の解放感を分かち合ったり、USBケーブルを差し直さずにスッと刺せた幸運をお互いにハイタッチし合ったり、そんな極小の日常がある地味っちを、あなたとゆっくり温めていきたいです。広告はありません。他者と競う必要もありません。どうぞ、肩の力を抜いてお茶を飲みにおいでください」
                </p>
              </>
            ) : (
              <>
                <p>
                  "Living our daily lives, we end up looking at mainstream social media and sighing. Our friends are making fancy international trips, business gurus are bragging about six-figure earnings, and the feed is burning with arguments. Without realizing it, we feel like we must wear heavy armor whenever we look at our screens."
                </p>
                <p>
                  "Could we build a digital home where anyone can drop their armor at the entrance, sit back on tatami mats, sip roasted tea, and relax in absolute tranquility? That is the simple origin story of Jimicchi."
                </p>
                <p>
                  "The incredible feeling of releasing your feet from tight socks, the small high-five when your USB cable slides into place perfectly at once... I want to nourish this minimal, peaceful garden with you. No ads. No competition. Please, take off your shoes and brew yourself a cup of green tea."
                </p>
              </>
            )}
          </div>

          {/* Handdrawn style signoff */}
          <div className="mt-8 flex justify-end items-center space-x-2 border-t border-warm-300/60 pt-6">
            <span className="text-sm font-semibold font-mono text-warm-700">{isJa ? '地味っち開発者 Poco より' : 'With warm tea, Poco'}</span>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          </div>

        </div>

      </div>
    </section>
  );
}
