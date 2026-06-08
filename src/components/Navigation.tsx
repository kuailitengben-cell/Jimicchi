/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from '../types';
import { Globe, ArrowUpRight, Sparkles, MessageCircleHeart } from 'lucide-react';

interface NavigationProps {
  lang: Language;
  onToggleLang: () => void;
  coins: number;
}

export default function Navigation({ lang, onToggleLang, coins }: NavigationProps) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-warm-50/80 border-b border-warm-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-warm-600 to-amber-500 flex items-center justify-center shadow-sm relative overflow-hidden" id="header-logo-container">
              <span className="text-xl font-bold text-warm-50 select-none">地</span>
              <div className="absolute inset-0 bg-white/10" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight text-warm-900 font-display">地味っち</span>
                <span className="text-xs bg-warm-200 text-warm-700 px-2 py-0.5 rounded-full font-mono">Jimicchi</span>
              </div>
              <p className="text-[10px] text-warm-500 leading-none">by Poco (高校生)</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            {/* Coin count placeholder for user's interactive session */}
            <div className="hidden sm:flex items-center space-x-1.5 bg-amber-100/60 border border-amber-200/50 rounded-full px-3 py-1 text-xs font-mono font-bold text-amber-800">
              <span className="animate-bounce">🪙</span>
              <span>{coins} GC</span>
            </div>

            {/* Language Switcher Button */}
            <button
              onClick={onToggleLang}
              className="flex items-center space-x-1.5 bg-warm-100 hover:bg-warm-200 text-warm-800 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors duration-200 border border-warm-300/40"
              title={lang === 'ja' ? 'Switch to English' : '日本語に切り替え'}
              id="language-switcher-btn"
            >
              <Globe className="w-3.5 h-3.5 text-warm-500 animate-spin-slow" />
              <span>{lang === 'ja' ? 'English' : '日本語'}</span>
            </button>

            {/* Official App Link Button */}
            <a
              href="https://jimicchi-418609097229.asia-east1.run.app/"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center space-x-1.5 bg-warm-900 hover:bg-warm-950 text-white px-4 py-1.5 rounded-full text-xs font-medium font-display transition-all duration-200 hover:scale-102 shadow-sm cursor-pointer"
              id="official-app-btn"
            >
              <span>{lang === 'ja' ? '地味っちを開く' : 'Go to Jimicchi'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
            </a>
          </div>

        </div>
      </div>
    </header>
  );
}
