/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, FormEvent } from 'react';
import { Stock, ETF, UserPortfolio, JseTradeLog, Language } from '../types';
import { TrendingUp, TrendingDown, DollarSign, Activity, Sparkles, RefreshCw, Layers, ShieldCheck, HelpCircle, Briefcase, ChevronRight, FileText, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface JimiStockExchangeProps {
  coins: number;
  onSpendCoins: (amount: number) => void;
  onAddCoins: (amount: number) => void;
  lang: Language;
  // Read posts to dynamically extract keywords
  posts: { contentJa: string; contentEn: string }[];
}

export default function JimiStockExchange({
  coins,
  onSpendCoins,
  onAddCoins,
  lang,
  posts,
}: JimiStockExchangeProps) {
  const isJa = lang === 'ja';

  // 1. INITIALIZE STOCKS DATA WITH HISTORICAL TREND DATA (50 ticks)
  // Each history is pre-populated back-calculated based on static seed
  const initialStocks: Stock[] = useMemo(() => {
    const baseStocks = [
      {
        id: 's-sleep',
        symbol: 'J-SLEEP',
        nameJa: 'ジミ・スリープテクセス',
        nameEn: 'Jimi Sleep Tech',
        price: 120,
        prevPrice: 120,
        keywords: ['二度寝', '布団', 'スヌーズ', 'アラーム', '睡眠', 'snooze', 'alarm', 'sleep', 'futon'],
        descriptionJa: '究極の二度寝環境「絶対に寝坊する布団」や「スライディング睡眠計」を開発する睡眠ベンチャー。',
        descriptionEn: 'A sleeping pioneer designing "un-escapable futons" and "tactical sleeping slippers" for modern average Joes.'
      },
      {
        id: 's-dsgn',
        symbol: 'J-DSGN',
        nameJa: 'ジミ・デザイン',
        nameEn: 'Jimi Creative Design',
        price: 85,
        prevPrice: 85,
        keywords: ['デザイン', 'ドット', 'ピクセル', 'pixel', 'design', 'creative', 'ドット絵'],
        descriptionJa: '「最高に地味だが配置が完璧なドット絵」や「温かみのあるオレンジカラー2段階調整」のレイアウトを極めるデザインファーム。',
        descriptionEn: 'Design boutique dedicated to perfectly symmetrical pixel grids and cozy, ultra-low fidelity user interfaces.'
      },
      {
        id: 's-fab',
        symbol: 'J-FAB',
        nameJa: 'ジミ・ファブリケーション',
        nameEn: 'Jimi Premium Fabricators',
        price: 150,
        prevPrice: 150,
        keywords: ['靴下', '裸足', 'スライディング', 'socks', 'liberate', 'barefoot', 'ウール'],
        descriptionJa: '「帰宅直後にスライディング脱ぎできる極上滑らか靴下」をはじめ、地味ながら確かな肌触りを紡ぐ繊維メーカー。',
        descriptionEn: 'Textile manufacturer crafting extra-slippery natural wool socks that can be slided off at your front door instantly.'
      },
      {
        id: 's-conn',
        symbol: 'J-CONN',
        nameJa: 'ジミ・コネクト・システムズ',
        nameEn: 'Jimi Connection Systems',
        price: 95,
        prevPrice: 95,
        keywords: ['コンセント', 'USB', '一発', 'charger', 'outlet', 'plug', 'ポート'],
        descriptionJa: '「PCの背面などの暗闇でも、一発でぬるっと挿さるUSB差し込み口」を極限まで追求するハードウェアベンチャー。',
        descriptionEn: 'Precision engineering startup crafting smart connectors and sockets guaranteed to fit perfectly on your very first blind attempt.'
      },
      {
        id: 's-avoc',
        symbol: 'J-AVOC',
        nameJa: 'ジミ・ハルデン / 黄金アボカド',
        nameEn: 'Jimi Golden Avocado Group',
        price: 210,
        prevPrice: 210,
        keywords: ['アボカド', '食費', 'アブラ', 'avocado', 'food', 'butter', '種'],
        descriptionJa: 'お茶の間で一番愛される「熟度が常に完璧なアボカド」の種選別と、エコバター事業をひっそりと展開する実直な農業組合。',
        descriptionEn: 'Organic agro-venture developing avocado ripeness indicators and butter alternatives with a passionate focus on home kitchens.'
      }
    ];

    return baseStocks.map((s, index) => {
      // Synthesize 50 generations of historical trending backwards using harmonic waves
      const history: number[] = [];
      const len = 50;
      let curr = s.price;
      for (let i = 0; i < len; i++) {
        // High harmonic trigonometry + random drift
        const phase = (len - i) * 0.15 + index * 1.2;
        const sineNoise = Math.sin(phase) * 5 + Math.cos(phase * 2.3) * 3;
        const drift = (Math.sin((len - i) * 0.03) * 0.4) * (index + 2);
        const value = Math.max(10, Math.round(s.price - len + i + sineNoise + drift));
        history.push(value);
      }
      history.push(s.price); // Add starting raw price
      return {
        ...s,
        history,
        changePercent: 0
      };
    });
  }, []);

  // 2. STATE MANAGERS
  const [stocks, setStocks] = useState<Stock[]>(initialStocks);
  const [selectedStockId, setSelectedStockId] = useState<string>('s-sleep');
  
  // Real-time Active Jiggering ticker
  const [tickerTick, setTickerTick] = useState(0);

  // User Portfolios
  const [portfolio, setPortfolio] = useState<UserPortfolio>({
    shares: {
      's-sleep': 2,
      's-dsgn': 0,
      's-fab': 1,
      's-conn': 0,
      's-avoc': 0
    },
    etfShares: {
      'etf-school': 0,
      'etf-cozy': 0,
      'etf-lost': 0
    }
  });

  // ETFs definitions
  const initialETFs: ETF[] = [
    {
      id: 'etf-school',
      nameJa: 'スクールライフ・テーマ指数',
      nameEn: 'Jimi Highschool Life ETF',
      descriptionJa: '勉強机の配置ドットを極める「ジミ・デザイン」と、デバイス電源を差す「ジミ・コネクト」を統合したアセット。',
      descriptionEn: 'A highschool life index tracking the combination of Jimi Creative Design and Jimi Connection Systems.',
      holdings: ['J-DSGN', 'J-CONN'],
      price: 180,
      changePercent: 0
    },
    {
      id: 'etf-cozy',
      nameJa: 'ウィンター・レジャー温もり指数',
      nameEn: 'Cozy Winter Hearth ETF',
      descriptionJa: 'こたつ二度寝推奨の「ジミ・スリープ」と、解放感抜群ウール長靴下の「ジミ・ファブリケーション」から成る安定資産。',
      descriptionEn: 'Cozy seasonal asset packing napping specialist Jimi Sleep Tech alongside Jimi Premium Fabricators.',
      holdings: ['J-SLEEP', 'J-FAB'],
      price: 270,
      changePercent: 0
    },
    {
      id: 'etf-lost',
      nameJa: 'ロスト・アボカド創造指数',
      nameEn: 'Avocado Lost Projects Index',
      descriptionJa: '実験農業開発の「ジミ・アボカド」と、レトロインターフェイス開拓者の「ジミ・デザイン」が織りなす大穴投信。',
      descriptionEn: 'Experimental venture basket holding Golden Avocado farming and low-frequency creative design layouts.',
      holdings: ['J-AVOC', 'J-DSGN'],
      price: 295,
      changePercent: 0
    }
  ];

  const [etfs, setEtfs] = useState<ETF[]>(initialETFs);

  // Active Trade Log
  const [tradeLogs, setTradeLogs] = useState<JseTradeLog[]>([
    { id: 'log-1', time: '10:15', username: 'Tanaka77', type: 'buy', targetSymbolOrName: 'J-SLEEP', amount: 3, price: 120 },
    { id: 'log-2', time: '10:20', username: 'Ken_USB', type: 'sell', targetSymbolOrName: 'J-CONN', amount: 5, price: 95 },
    { id: 'log-3', time: '10:24', username: 'Minimi', type: 'buy', targetSymbolOrName: 'J-FAB', amount: 8, price: 150 }
  ]);

  // Order Volume input
  const [tradeAmount, setTradeAmount] = useState<number>(1);

  // 3. ORGANIC SENTIMENT AI HUB
  // Evaluates frequency of keywords in all posts and derives sentiment
  const sentimentScore = useMemo(() => {
    const scores: { [symbol: string]: number } = {
      'J-SLEEP': 1,
      'J-DSGN': 1,
      'J-FAB': 1,
      'J-CONN': 1,
      'J-AVOC': 1
    };

    // Parse all active posts
    posts.forEach(p => {
      const text = (p.contentJa + ' ' + p.contentEn).toLowerCase();
      
      // J-SLEEP
      if (text.includes('二度寝') || text.includes('布団') || text.includes('スヌーズ') || text.includes('アラーム') || text.includes('睡眠') || text.includes('sleep') || text.includes('futon') || text.includes('alarm')) {
        scores['J-SLEEP'] += 2.5;
      }
      // J-DSGN
      if (text.includes('デザイン') || text.includes('ドット') || text.includes('ピクセル') || text.includes('pixel') || text.includes('design') || text.includes('creative') || text.includes('ドット絵')) {
        scores['J-DSGN'] += 2.0;
      }
      // J-FAB
      if (text.includes('靴下') || text.includes('裸足') || text.includes('スライディング') || text.includes('socks') || text.includes('barefoot')) {
        scores['J-FAB'] += 2.0;
      }
      // J-CONN
      if (text.includes('コンセント') || text.includes('usb') || text.includes('一発') || text.includes('charger') || text.includes('plug') || text.includes('ポート')) {
        scores['J-CONN'] += 2.2;
      }
      // J-AVOC
      if (text.includes('アボカド') || text.includes('食費') || text.includes('アブラ') || text.includes('avocado')) {
        scores['J-AVOC'] += 3.0;
      }
    });

    return scores;
  }, [posts]);

  // Generate dynamic funny AI report based on highest sentiment stock
  const aiAnalystReport = useMemo(() => {
    const highestStock = (Object.entries(sentimentScore) as [string, number][]).reduce((a, b) => a[1] > b[1] ? a : b);
    const sym = highestStock[0];
    const scoreVal = highestStock[1];

    if (scoreVal <= 1) {
      return {
        titleJa: '【AI警告】全お茶の間株、完全横這いの虚無相場',
        titleEn: '【AI Advisory】Complete Static Horizon in Trading Hub',
        contentJa: '現在、お茶の間の凡人たちの書き込みに偏りが見られません。市場は完璧な凪状態です。少しぬるい緑茶を飲んで、動きを待つべきでしょう。',
        contentEn: 'Mundane expressions are perfectly balanced. The entire exchange operates in serene silence. Sip tepid green tea.'
      };
    }

    switch (sym) {
      case 'J-SLEEP':
        return {
          titleJa: '【AI分析】極限スヌーズ警報！二度寝需要の圧倒的高まり、空売りを焼き尽くすか',
          titleEn: '【AI Advisory】Snooze Storm Alert! Extreme Futon Holdouts Threaten Shorters',
          contentJa: 'ユーザーからの「二度寝エピソード」の投稿が集中したため、J-SLEEP株に温かいセンチメントが流入しています。市場調査によると「布団の吸引力」が前営業日比4.2%上昇。アナリストは「売り手は即座に眠りに就くべきだ」と警告しています。',
          contentEn: 'Spike in bed-laziness posts has pushed Jimi Sleep Tech into orbit. Analysts report gravity of cozy blankets rose 4.2% today.'
        };
      case 'J-DSGN':
        return {
          titleJa: '【AI分析】ドット絵への執念！オレンジ配色とピクセルの一致により、極小マージンが最適化',
          titleEn: '【AI Advisory】Creative Pixel Boom! Pixel Alignment Satisfies perfectionists',
          contentJa: 'タイムライン上で「完璧なピクセル」「温和なライトベージュ」への言及が検知されました。これを受けJ-DSGNの美的流動性が高まっています。AI予測モデルによると「完璧なドット絵を前にして買い意欲を失う凡人はいない」とのこと。',
          contentEn: 'Perfect CSS offsets and beige hexcodes spotted in user logs, lifting J-DSGN design credibility.'
        };
      case 'J-FAB':
        return {
          titleJa: '【AI分析】脱ぎ捨てられた靴下に、自由の天使が舞い降りる！繊維セクターに大量の暖気',
          titleEn: '【AI Advisory】Barefoot Revolution! Sock Release Fuels Volatility',
          contentJa: '「帰宅直後に靴下をスライディング脱ぎした」という解放感が市場エネルギーを点火。J-FABの開発する「玄関摩擦ゼロソックス」に対して、お茶の間機関投資家が買いを入れており、繊維温度の上昇がチャートに反映されています。',
          contentEn: 'Sublime reports of sliding socks off at doorways have sparked buying waves in fabric sector warmth logs.'
        };
      case 'J-CONN':
        return {
          titleJa: '【AI分析】奇跡の一発挿入！背面USBコンセントのフィット率、脅威の100%を維持',
          titleEn: '【AI Advisory】Blind Connect Miracle! Connection Efficiencies Peak Globally',
          contentJa: '暗闇でのUSB差込成功率「100%」という奇跡の書き込みがネットセンチメントを圧倒。J-CONNに投機的人流が集まっています。AIアナリストは「引っ掛かることなく完璧に挿さる感触は、ビットコインを超える確実性を持つ」と評価。',
          contentEn: '100% blind USB connector insertion reports have catalyzed heavy speculative buybacks in connection hardware.'
        };
      case 'J-AVOC':
        return {
          titleJa: '【AI分析】熟れすぎない極上の緑！黄金アボカド農業組合に「買い」が殺到',
          titleEn: '【AI Advisory】Optimal Avocado Ripeness Spurs Grocery Buying Wave',
          contentJa: '完璧な食べ頃（黒みがかりつつ柔らかな緑）のアボカドに対する執着が、お茶の間のセンチメントインデックスを最大に刺激。アブラ指数の調和により、J-AVOCのインプライド・ボラティリティはアボカドの種ほどの頑丈さです。',
          contentEn: 'Perfect dark green avocado skins found in household diaries have hardened J-AVOC support margins.'
        };
      default:
        return {
          titleJa: '【AI分析】地味っち流動性のなだらかな拡大観測',
          titleEn: '【AI Advisory】Gentle Expansion Process Observed',
          contentJa: 'お茶の間に穏やかな空気が満ちており、すべての株が均一に微細な上昇プレッシャーを感じています。',
          contentEn: 'A balanced calm fills the air, pushing quiet pressure waves across all sectors.'
        };
    }
  }, [sentimentScore]);

  // 3. TICKING SYSTEM: Organic Random Walk & Real-time Global Ticker Sim
  useEffect(() => {
    // Tick every 1.5 seconds to represent "ウニウニと波打つ" real-time high-order jitter
    const interval = setInterval(() => {
      setTickerTick(prev => prev + 1);

      // Perform random-walk & organic integration updates on stocks
      setStocks(prevStocks => {
        return prevStocks.map((s, index) => {
          // Dynamic sentiment multiplier from general user posts
          const sentimentMultiplier = sentimentScore[s.symbol] || 1.0;
          
          // Organic drift based on high-order trigonometric wave
          const phase = (tickerTick + index * 10) * 0.12;
          const trigJitter = Math.sin(phase) * 1.5 + Math.cos(phase * 2.5) * 0.8;
          
          // Small standard brownian motion step
          const brownianDrift = (Math.random() - 0.5) * 2;
          
          // Pulling towards a trending drift based on sentiment multiplier
          const trendFactor = (sentimentMultiplier - 1.0) * 0.9;

          // Merge together
          let newPrice = s.price + trigJitter + brownianDrift + trendFactor;
          
          // Hard safety limit: avoid turning negative, keep stocks healthy!
          if (newPrice < 5) newPrice = 5;
          newPrice = Math.round(newPrice * 10) / 10; // keep one decimal for micro-jitter precision!

          // Update stock history with new price (keep size 50 max)
          const newHistory = [...s.history];
          newHistory.push(newPrice);
          if (newHistory.length > 50) {
            newHistory.shift();
          }

          const changePercent = Math.round(((newPrice - s.prevPrice) / s.prevPrice) * 1000) / 10;

          return {
            ...s,
            price: newPrice,
            history: newHistory,
            changePercent
          };
        });
      });

      // Simulate occasional global orders from other cozy characters to satisfy synchronized environment
      // Happens ~25% of ticks
      if (Math.random() < 0.28) {
        const bots = ['Tanaka77', 'Minimi', 'Ken_USB', 'SnoozyPanda', 'DoraCat', 'ShibaShiba', 'BarefootFancier'];
        const randomBot = bots[Math.floor(Math.random() * bots.length)];
        const randomStockIndex = Math.floor(Math.random() * initialStocks.length);
        const actionType = Math.random() > 0.4 ? 'buy' : 'sell';
        const amount = Math.floor(Math.random() * 6) + 1;
        const targetStock = initialStocks[randomStockIndex];
        
        // Push simulated order impact immediately onto the active stock!
        setStocks(prevStocks => {
          return prevStocks.map(s => {
            if (s.id === targetStock.id) {
              const impact = actionType === 'buy' ? amount * 1.3 : -amount * 1.3;
              let updatedPrice = Math.max(5, s.price + impact);
              updatedPrice = Math.round(updatedPrice * 10) / 10;

              const updHistory = [...s.history];
              updHistory[updHistory.length - 1] = updatedPrice; // override last tick with impact!
              
              return {
                ...s,
                price: updatedPrice,
                history: updHistory,
                changePercent: Math.round(((updatedPrice - s.prevPrice) / s.prevPrice) * 1000) / 10
              };
            }
            return s;
          });
        });

        // Log the order
        const timeNow = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const newLog: JseTradeLog = {
          id: `trade-log-${Date.now()}`,
          time: timeNow.split(' ')[0],
          username: randomBot,
          type: actionType,
          targetSymbolOrName: targetStock.symbol,
          amount,
          price: targetStock.price
        };

        setTradeLogs(prev => [newLog, ...prev.slice(0, 7)]);
      }

    }, 1500);

    return () => clearInterval(interval);
  }, [tickerTick, sentimentScore, initialStocks]);

  // Maintain ETF prices linked mathematically to weights of underlying holdings!
  // School Life thematic: 60% s-dsgn + 40% s-conn
  // Winter Leisure: 50% s-sleep + 50% s-fab
  // Lost Projects: 70% s-avoc + 30% s-dsgn
  const calculatedETFs = useMemo(() => {
    const sleep = stocks.find(s => s.id === 's-sleep')?.price || 120;
    const dsgn = stocks.find(s => s.id === 's-dsgn')?.price || 85;
    const fab = stocks.find(s => s.id === 's-fab')?.price || 150;
    const conn = stocks.find(s => s.id === 's-conn')?.price || 95;
    const avoc = stocks.find(s => s.id === 's-avoc')?.price || 210;

    return etfs.map(e => {
      let linkedPrice = 100;
      if (e.id === 'etf-school') {
        linkedPrice = Math.round((dsgn * 1.2 + conn * 0.8) * 10) / 10;
      } else if (e.id === 'etf-cozy') {
        linkedPrice = Math.round((sleep * 1.0 + fab * 1.0) * 10) / 10;
      } else if (e.id === 'etf-lost') {
        linkedPrice = Math.round((avoc * 1.0 + dsgn * 0.5) * 10) / 10;
      }

      // Base previous was roughly etf-school: 180, etf-cozy: 270, etf-lost: 295
      let baseVal = 100;
      if (e.id === 'etf-school') baseVal = 180;
      if (e.id === 'etf-cozy') baseVal = 270;
      if (e.id === 'etf-lost') baseVal = 295;

      const changePercent = Math.round(((linkedPrice - baseVal) / baseVal) * 1000) / 10;

      return {
        ...e,
        price: linkedPrice,
        changePercent
      };
    });

  }, [stocks, etfs]);

  // Selected Stock record
  const selectedStock = stocks.find(s => s.id === selectedStockId) || stocks[0];

  // 4. CHART SCALING ENGINES (Auto-scaling with smart ±15% padding bound)
  // Ensures standard SVG paths fit beautifully to the SVG dimensions
  const chartWidth = 520;
  const chartHeight = 150;

  const chartSVGData = useMemo(() => {
    const historicalPoints = selectedStock.history;
    if (historicalPoints.length === 0) return { path: '', minVal: 0, maxVal: 100, points: [] };

    // Auto-Scaling range lookup
    let minVal = Math.min(...historicalPoints);
    let maxVal = Math.max(...historicalPoints);

    // Apply smart auto-padding boundary (at least ±15%)
    const diff = maxVal - minVal;
    if (diff === 0) {
      minVal -= 15;
      maxVal += 15;
    } else {
      minVal = Math.max(0, Math.floor(minVal - diff * 0.15));
      maxVal = Math.ceil(maxVal + diff * 0.15);
    }

    const pointsLen = historicalPoints.length;
    const points = historicalPoints.map((val, i) => {
      const x = Math.round((i / (pointsLen - 1)) * (chartWidth - 20) + 10);
      // Flip Y axis inside SVG viewbox
      const y = Math.round(chartHeight - 10 - ((val - minVal) / (maxVal - minVal)) * (chartHeight - 20));
      return { x, y, value: val };
    });

    const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    
    // Create soft gradient fill path
    const areaPath = points.length > 0
      ? `${path} L ${points[points.length - 1].x} ${chartHeight - 5} L ${points[0].x} ${chartHeight - 5} Z`
      : '';

    return { path, areaPath, minVal, maxVal, points };
  }, [selectedStock.history]);

  // User interactive trading handlers
  const handleBuyStock = (stock: Stock, count: number) => {
    if (count <= 0) return;
    const cost = Math.round(stock.price * count);
    if (coins < cost) {
      alert(
        isJa
          ? `地味コイン(JCoin / GC)が足りません！（必要: 🪙 ${cost} / 所持: 🪙 ${coins}）`
          : `Insufficient JCoins! Required: 🪙 ${cost} / Owned: 🪙 ${coins}`
      );
      return;
    }

    // Spend coins
    onSpendCoins(cost);

    // Update shares ownership
    setPortfolio(prev => {
      const currentShares = prev.shares[stock.id] || 0;
      return {
        ...prev,
        shares: {
          ...prev.shares,
          [stock.id]: currentShares + count
        }
      };
    });

    // Directly impact stock price upward for buy order to emulate demand integration!
    setStocks(prevStocks => {
      return prevStocks.map(s => {
        if (s.id === stock.id) {
          const upwardImpact = count * 2.2;
          const updatedPrice = Math.round((s.price + upwardImpact) * 10) / 10;
          const updHistory = [...s.history];
          updHistory[updHistory.length - 1] = updatedPrice;
          return {
            ...s,
            price: updatedPrice,
            history: updHistory,
            changePercent: Math.round(((updatedPrice - s.prevPrice) / s.prevPrice) * 1000) / 10
          };
        }
        return s;
      });
    });

    // Record transaction log
    const timeNow = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newLog: JseTradeLog = {
      id: `trade-log-${Date.now()}`,
      time: timeNow,
      username: isJa ? 'あなた（投資家）' : 'You (Investor)',
      type: 'buy',
      targetSymbolOrName: stock.symbol,
      amount: count,
      price: stock.price
    };
    setTradeLogs(prev => [newLog, ...prev]);
  };

  const handleSellStock = (stock: Stock, count: number) => {
    const ownedShares = portfolio.shares[stock.id] || 0;
    if (count <= 0) return;
    if (ownedShares < count) {
      alert(
        isJa
          ? `売却可能株数が足りません！（所有株数: ${ownedShares}株 / 要求数: ${count}株）`
          : `Insufficient shares in portfolio! Owned: ${ownedShares} / Tried selling: ${count}`
      );
      return;
    }

    const earnings = Math.round(stock.price * count);
    onAddCoins(earnings);

    setPortfolio(prev => {
      const currentShares = prev.shares[stock.id] || 0;
      return {
        ...prev,
        shares: {
          ...prev.shares,
          [stock.id]: Math.max(0, currentShares - count)
        }
      };
    });

    // Directly depress stock price downward for sell order integration!
    setStocks(prevStocks => {
      return prevStocks.map(s => {
        if (s.id === stock.id) {
          const downwardImpact = -count * 2.2;
          const updatedPrice = Math.max(5, Math.round((s.price + downwardImpact) * 10) / 10);
          const updHistory = [...s.history];
          updHistory[updHistory.length - 1] = updatedPrice;
          return {
            ...s,
            price: updatedPrice,
            history: updHistory,
            changePercent: Math.round(((updatedPrice - s.prevPrice) / s.prevPrice) * 1000) / 10
          };
        }
        return s;
      });
    });

    const timeNow = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newLog: JseTradeLog = {
      id: `trade-log-${Date.now()}`,
      time: timeNow,
      username: isJa ? 'あなた（投資家）' : 'You (Investor)',
      type: 'sell',
      targetSymbolOrName: stock.symbol,
      amount: count,
      price: stock.price
    };
    setTradeLogs(prev => [newLog, ...prev]);
  };

  // ETF Interactive buy/sell
  const handleBuyETF = (etf: ETF, count: number) => {
    if (count <= 0) return;
    const cost = Math.round(etf.price * count);
    if (coins < cost) {
      alert(
        isJa
          ? `JCoinが足りません！（必要: 🪙 ${cost}）`
          : `Insufficient JCoins! Required: 🪙 ${cost}`
      );
      return;
    }

    onSpendCoins(cost);

    setPortfolio(prev => {
      const cur = prev.etfShares[etf.id] || 0;
      return {
        ...prev,
        etfShares: {
          ...prev.etfShares,
          [etf.id]: cur + count
        }
      };
    });

    // Log ETF order
    const timeNow = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newLog: JseTradeLog = {
      id: `trade-log-${Date.now()}`,
      time: timeNow,
      username: isJa ? 'あなた（投資家）' : 'You (Investor)',
      type: 'etf_buy',
      targetSymbolOrName: etf.nameJa,
      amount: count,
      price: etf.price
    };
    setTradeLogs(prev => [newLog, ...prev]);
  };

  const handleSellETF = (etf: ETF, count: number) => {
    const ownedShares = portfolio.etfShares[etf.id] || 0;
    if (count <= 0) return;
    if (ownedShares < count) {
      alert(
        isJa
          ? `売却可能なETF口数がありません！`
          : `Insufficient ETF shares!`
      );
      return;
    }

    const earnings = Math.round(etf.price * count);
    onAddCoins(earnings);

    setPortfolio(prev => {
      const cur = prev.etfShares[etf.id] || 0;
      return {
        ...prev,
        etfShares: {
          ...prev.etfShares,
          [etf.id]: Math.max(0, cur - count)
        }
      };
    });

    const timeNow = new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newLog: JseTradeLog = {
      id: `trade-log-${Date.now()}`,
      time: timeNow,
      username: isJa ? 'あなた（投資家）' : 'You (Investor)',
      type: 'etf_sell',
      targetSymbolOrName: etf.nameJa,
      amount: count,
      price: etf.price
    };
    setTradeLogs(prev => [newLog, ...prev]);
  };

  return (
    <div className="bg-warm-50 rounded-3xl border border-warm-200 p-6 sm:p-8 shadow-sm space-y-6" id="jse-stock-exchange-container">
      
      {/* HEADER SECTION WITH TICKER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-warm-250 pb-5">
        <div>
          <span className="text-[10px] font-bold text-orange-600 tracking-wider font-mono bg-orange-100 px-2.5 py-0.5 rounded-full uppercase">
            📈 Dynamic Simulation Space
          </span>
          <h3 className="text-xl font-bold text-warm-900 font-display flex items-center gap-1.5 mt-1">
            <span>地味株式市場『JSE』</span>
            <span className="text-xs bg-warm-200 text-warm-700 px-2 py-0.5 rounded-full font-mono">Jimi Stock Exchange</span>
          </h3>
          <p className="text-xs text-warm-500 mt-1 max-w-xl">
            {isJa
              ? 'お茶の間全体の投稿ワード（センチメント）や世界中の注文で完全にリアルタイム同期する、世界で最も平和で刺激的なエコシステム。'
              : 'Our interactive organic stock board. Shares shift instantly based on timeline posts and user trades.'}
          </p>
        </div>

        {/* Trade Balance Display */}
        <div className="bg-amber-100/50 p-3 rounded-2xl border border-amber-200 flex items-center space-x-3 self-start sm:self-center">
          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white text-base">
            🪙
          </div>
          <div>
            <span className="text-[9px] text-amber-700 block font-mono font-bold uppercase leading-none">
              {isJa ? '取引資金 (JCoin / GC)' : 'AVAILABLE JCOINS'}
            </span>
            <span className="text-sm font-black text-amber-900 font-mono">
              {coins} GC
            </span>
          </div>
        </div>
      </div>

      {/* TOP LIVE JSE SCROLLING BULLETINS */}
      <div className="bg-warm-950 text-warm-100 py-2.5 px-4 rounded-xl text-xs font-mono overflow-hidden relative shadow-inner">
        <div className="flex space-x-6 animate-ticker whitespace-nowrap">
          {stocks.map(s => {
            const isUp = s.changePercent >= 0;
            return (
              <span key={s.id} className="inline-flex items-center gap-1.5">
                <span className="font-bold text-warm-200">{s.symbol}</span>
                <span className="font-semibold text-white">🪙{s.price}</span>
                <span className={`text-[10px] font-bold flex items-center leading-none ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isUp ? '▲' : '▼'}{Math.abs(s.changePercent)}%
                </span>
                <span className="text-warm-500">|</span>
              </span>
            );
          })}
          {/* Duplicate to satisfy infinite loop */}
          {stocks.map(s => {
            const isUp = s.changePercent >= 0;
            return (
              <span key={`${s.id}-dup`} className="inline-flex items-center gap-1.5">
                <span className="font-bold text-warm-200">{s.symbol}</span>
                <span className="font-semibold text-white">🪙{s.price}</span>
                <span className={`text-[10px] font-bold flex items-center leading-none ${isUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isUp ? '▲' : '▼'}{Math.abs(s.changePercent)}%
                </span>
                <span className="text-warm-500">|</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* DETAILED INTERACTIVE MULTI-MODAL TERMINAL AREA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* STOCK SELECTOR SECTOR (Left Column - 4 cols) */}
        <div className="lg:col-span-4 space-y-2.5">
          <span className="text-[10px] text-warm-400 font-bold block uppercase font-mono tracking-wider">
            🏛️ {isJa ? '上場銘柄リスト' : 'Listed Cozy Companies'}
          </span>

          <div className="space-y-2 bg-warm-100 p-2.5 rounded-2xl border border-warm-250">
            {stocks.map(s => {
              const isSelected = selectedStockId === s.id;
              const isUp = s.changePercent >= 0;
              const userOwned = portfolio.shares[s.id] || 0;

              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedStockId(s.id)}
                  className={`w-full p-3 rounded-xl border text-left cursor-pointer transition-all flex justify-between items-center ${
                    isSelected
                      ? 'bg-white border-orange-500 ring-1 ring-orange-200 shadow-sm'
                      : 'bg-warm-50/50 hover:bg-white border-warm-200 hover:scale-101'
                  }`}
                >
                  <div className="min-w-0 pr-1">
                    <div className="flex items-center gap-1.5 font-mono mb-0.5">
                      <span className="font-black text-xs text-warm-900">{s.symbol}</span>
                      {userOwned > 0 && (
                        <span className="bg-orange-100 text-orange-850 px-1 py-0.2 rounded text-[8px] font-bold leading-none">
                          {userOwned}{isJa ? '株所持' : 'owned'}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] font-bold text-warm-650 truncate">
                      {isJa ? s.nameJa : s.nameEn}
                    </div>
                  </div>

                  <div className="text-right text-xs">
                    <div className="font-mono font-black text-warm-950">🪙{s.price}</div>
                    <div className={`font-mono text-[9px] font-bold ${isUp ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {isUp ? '+' : ''}{s.changePercent}%
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* INTERACTIVE GRAPH & CORE TRADE DESK (Middle / Right Section - 8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Main Visual SVG Panel */}
          <div className="bg-white p-4.5 sm:p-5 rounded-2xl border border-warm-250 shadow-sm space-y-3.5">
            
            {/* Active Header */}
            <div className="flex justify-between items-start border-b border-warm-150 pb-3">
              <div>
                <h4 className="font-extrabold text-warm-950 text-sm font-display flex items-center gap-1.5">
                  <span className="bg-warm-900 text-white rounded text-[10px] px-1 py-0.5 font-mono">{selectedStock.symbol}</span>
                  <span>{isJa ? selectedStock.nameJa : selectedStock.nameEn}</span>
                </h4>
                <p className="text-[10px] text-warm-500 leading-relaxed mt-1 max-w-sm">
                  {isJa ? selectedStock.descriptionJa : selectedStock.descriptionEn}
                </p>
              </div>

              <div className="text-right">
                <span className="text-[8px] text-warm-400 font-mono uppercase block">{isJa ? 'リアルタイム現在値' : 'LIVE PRICE'}</span>
                <span className="text-lg font-black text-warm-950 tracking-tight font-mono">🪙 {selectedStock.price}</span>
                <span className={`block font-mono text-xs font-bold ${selectedStock.changePercent >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {selectedStock.changePercent >= 0 ? '▲ +' : '▼ '}{Math.abs(selectedStock.changePercent)}%
                </span>
              </div>
            </div>

            {/* Dynamic Scaled SVG Chart Canvas (Self-Sized Auto-scaling) */}
            <div className="relative bg-warm-50 rounded-xl p-2.5 border border-warm-200">
              
              {/* Dynamic Scaling Boundary Labels */}
              <div className="absolute left-2.5 top-1.5 text-[8px] text-warm-400 font-mono font-bold">
                MAX 🪙{chartSVGData.maxVal}
              </div>
              <div className="absolute left-2.5 bottom-1.5 text-[8px] text-warm-400 font-mono font-bold">
                MIN 🪙{chartSVGData.minVal}
              </div>
              
              <div className="absolute right-2.5 top-1.5 text-[8px] text-orange-600 font-mono font-bold flex items-center gap-1 animate-pulse">
                <Activity className="w-2.5 h-2.5" />
                <span>{isJa ? 'AUTO-目盛追従' : 'DYNAMIC AUTO-SCALE'}</span>
              </div>

              {/* The SVG element */}
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="w-full h-full text-warm-900"
                style={{ maxHeight: '150px' }}
              >
                {/* Horizontal reference dashed lines */}
                <line x1="3" y1={chartHeight / 2} x2={chartWidth - 3} y2={chartHeight / 2} stroke="#eae2da" strokeDasharray="4 3" strokeWidth="1" />
                <line x1="3" y1="10" x2={chartWidth - 3} y2="10" stroke="#f5eeea" strokeDasharray="4 3" strokeWidth="1" />
                <line x1="3" y1={chartHeight - 10} x2={chartWidth - 3} y2={chartHeight - 10} stroke="#f5eeea" strokeDasharray="4 3" strokeWidth="1" />

                {/* Soft gradient background area */}
                {chartSVGData.areaPath && (
                  <path
                    d={chartSVGData.areaPath}
                    fill="url(#chartGrad)"
                    opacity="0.32"
                  />
                )}

                {/* Main Stocks Line Path */}
                {chartSVGData.path && (
                  <path
                    d={chartSVGData.path}
                    fill="none"
                    stroke={selectedStock.changePercent >= 0 ? '#ea580c' : '#2563eb'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {/* Glow Node on Latest Ticked Value */}
                {chartSVGData.points.length > 0 && (
                  <circle
                    cx={chartSVGData.points[chartSVGData.points.length - 1].x}
                    cy={chartSVGData.points[chartSVGData.points.length - 1].y}
                    r="4"
                    fill={selectedStock.changePercent >= 0 ? '#ea580c' : '#2563eb'}
                    className="animate-ping"
                  />
                )}

                {/* Gradient Definition block */}
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#ffffff" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* ACTION FORMS desk (Buy/Sell controls) */}
            <div className="bg-warm-100 p-4 rounded-xl border border-warm-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Asset hold statement */}
              <div>
                <span className="text-[9px] text-warm-400 font-bold block uppercase font-mono tracking-wider mb-2">
                  💼 {isJa ? 'あなたのポートフォリオ' : 'Your Holdings'}
                </span>

                <div className="space-y-1.5 bg-white p-3 rounded-lg border border-warm-200">
                  <div className="flex justify-between text-xs">
                    <span className="text-warm-500">{isJa ? '所有株数' : 'Owned Shares'}</span>
                    <span className="font-extrabold font-mono text-warm-900">{portfolio.shares[selectedStock.id] || 0} 株</span>
                  </div>
                  <div className="flex justify-between text-xs border-t border-warm-150 pt-2">
                    <span className="text-warm-500">{isJa ? '評価総額' : 'Estimated Value'}</span>
                    <span className="font-bold text-orange-950 font-mono">
                      🪙 {Math.round((portfolio.shares[selectedStock.id] || 0) * selectedStock.price)} GC
                    </span>
                  </div>
                </div>

                {/* Tip */}
                <span className="text-[8px] text-warm-400 leading-none mt-2 block">
                  {isJa
                    ? '※ あなたが 買い・注文 を入れると株価がさらに上昇し、他の誰かが売ると低下する、完全に生きた国際需給連動メカニズムです。'
                    : '※ High-fidelity order synchronization shifts parameters based on individual transaction orders.'}
                </span>
              </div>

              {/* Order Submission Desk */}
              <div className="space-y-3">
                <span className="text-[9px] text-warm-400 font-bold block uppercase font-mono tracking-wider">
                  🛒 {isJa ? '即時売買オーダーを発注' : 'Submit Instant Orders'}
                </span>

                <div className="flex gap-1.5">
                  <button
                    onClick={() => setTradeAmount(Math.max(1, tradeAmount - 1))}
                    className="w-10 h-10 bg-white border border-warm-300 hover:bg-orange-50 text-warm-800 rounded-xl font-bold font-mono flex items-center justify-center cursor-pointer transition-transform duration-100 text-xs"
                  >
                    -
                  </button>
                  <div className="flex-1 bg-white border border-warm-320 rounded-xl flex items-center justify-center font-mono font-bold text-xs">
                    {tradeAmount} 株 (Share)
                  </div>
                  <button
                    onClick={() => setTradeAmount(tradeAmount + 1)}
                    className="w-10 h-10 bg-white border border-warm-300 hover:bg-orange-50 text-warm-800 rounded-xl font-bold font-mono flex items-center justify-center cursor-pointer transition-transform duration-100 text-xs"
                  >
                    +
                  </button>
                </div>

                {/* Preset quick buttons */}
                <div className="flex gap-1 font-mono text-[9px] font-bold">
                  <button
                    onClick={() => setTradeAmount(5)}
                    className="flex-1 py-1 rounded bg-white hover:bg-warm-150 text-warm-700 border border-warm-250 cursor-pointer"
                  >
                    5株
                  </button>
                  <button
                    onClick={() => setTradeAmount(10)}
                    className="flex-1 py-1 rounded bg-white hover:bg-warm-150 text-warm-700 border border-warm-250 cursor-pointer"
                  >
                    10株
                  </button>
                  <button
                    onClick={() => setTradeAmount(portfolio.shares[selectedStock.id] || 1)}
                    className="flex-1 py-1 rounded bg-white hover:bg-warm-150 text-warm-700 border border-warm-250 cursor-pointer"
                  >
                    MAX売口
                  </button>
                </div>

                {/* Final execute buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleBuyStock(selectedStock, tradeAmount)}
                    className="bg-orange-500 hover:bg-orange-600 active:scale-97 text-white py-2.5 rounded-xl font-bold font-sans text-xs cursor-pointer shadow-sm transition-transform duration-100 block text-center"
                  >
                    🚀 {isJa ? '株式を買う' : 'BUY'}
                  </button>
                  <button
                    onClick={() => handleSellStock(selectedStock, tradeAmount)}
                    disabled={(portfolio.shares[selectedStock.id] || 0) <= 0}
                    className={`py-2.5 rounded-xl font-bold font-sans text-xs cursor-pointer text-center block ${
                      (portfolio.shares[selectedStock.id] || 0) > 0
                        ? 'bg-warm-900 border border-warm-950 text-white hover:bg-warm-950 active:scale-97 shadow-sm transition-transform duration-100'
                        : 'bg-warm-200 text-warm-400 border border-warm-300 cursor-not-allowed'
                    }`}
                  >
                    📉 {isJa ? '株式を売る' : 'SELL'}
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* THEMATIC ETFs DESK */}
          <div className="bg-warm-100 p-5 rounded-2xl border border-warm-250 space-y-3.5">
            <div>
              <h4 className="font-extrabold text-warm-950 text-xs font-display tracking-widest uppercase flex items-center gap-1.5 font-mono">
                <Layers className="w-4 h-4 text-orange-600 animate-pulse" />
                <span>🏛️ {isJa ? 'テーマ特化型 AI 投資信託 (Jimi ETFs)' : 'AI Theme-based ETFs Basket'}</span>
              </h4>
              <p className="text-[10px] text-warm-500 leading-relaxed mt-1">
                {isJa
                  ? '個別株の注文が苦手なあなたへ。スクールライフやこたつ温もりなど、お茶の間特定テーマ株のバスケットインデックスに一括分散投資できます（JCoin/GC利用）。'
                  : 'Sip tea and invest in complete conceptual baskets of multiple companies in one tap.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {calculatedETFs.map(e => {
                const isPriceUp = e.changePercent >= 0;
                const ownedETF = portfolio.etfShares[e.id] || 0;

                return (
                  <div key={e.id} className="bg-white p-3 rounded-xl border border-warm-200 flex flex-col justify-between shadow-xs">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[9px] bg-warm-200 text-warm-700 px-1.5 rounded font-mono font-bold leading-none">
                          {e.id === 'etf-school' ? 'J-SCHOOL' : e.id === 'etf-cozy' ? 'J-COZY' : 'J-LOST'}
                        </span>
                        
                        <span className={`text-[10px] font-mono font-bold ${isPriceUp ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {isPriceUp ? '+' : ''}{e.changePercent}%
                        </span>
                      </div>

                      <h5 className="text-[11px] font-extrabold text-warm-900 mt-2 font-display leading-tight">
                        {isJa ? e.nameJa : e.nameEn}
                      </h5>
                      <p className="text-[8.5px] text-warm-500 mt-1 leading-normal">
                        {isJa ? e.descriptionJa : e.descriptionEn}
                      </p>

                      {/* Basket contents */}
                      <div className="mt-2 text-[8px] bg-warm-50 p-1.5 rounded text-warm-600 font-mono">
                        <span className="font-bold">{isJa ? '組入銘柄: ' : 'Components: '}</span>
                        <span>{e.holdings.join(', ')}</span>
                      </div>

                      {/* User statement */}
                      <div className="flex justify-between items-center text-[9px] bg-orange-100/30 p-1 rounded font-bold text-orange-900 mt-2">
                        <span>{isJa ? '所有口数: ' : 'Owned: '}</span>
                        <span>{ownedETF} 口 (Unit)</span>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-warm-150 space-y-2">
                      <div className="flex justify-between items-center font-mono font-black text-warm-900 text-[10px]">
                        <span>INDEX VALUE</span>
                        <span>🪙 {e.price}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 text-[10.5px] font-bold">
                        <button
                          onClick={() => handleBuyETF(e, 1)}
                          className="w-full py-1 bg-amber-500 hover:bg-amber-600 text-white rounded cursor-pointer transition-colors shadow-xs"
                        >
                          {isJa ? '買付 +1' : 'Buy +1'}
                        </button>
                        <button
                          onClick={() => handleSellETF(e, 1)}
                          disabled={ownedETF <= 0}
                          className={`w-full py-1 rounded transition-colors ${
                            ownedETF > 0
                              ? 'bg-warm-900 hover:bg-warm-950 text-white cursor-pointer shadow-xs'
                              : 'bg-warm-200 text-warm-400 cursor-not-allowed'
                          }`}
                        >
                          {isJa ? '解約 -1' : 'Sell -1'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ORGANIC SENTIMENT DIAGNOSTICS & AI INVESTOR REPORT (Post Sentiment) */}
          <div className="bg-white p-4.5 sm:p-5 rounded-2xl border border-warm-250 shadow-sm space-y-4">
            
            <div className="flex items-center gap-1.5 pb-2 border-b border-warm-200">
              <Sparkles className="w-4.5 h-4.5 text-orange-500 animate-pulse" />
              <h4 className="font-extrabold text-xs text-warm-900 uppercase tracking-widest font-mono">
                🤖 AI Sentiment report (AI投資報告書)
              </h4>
            </div>

            <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-300 text-warm-900">
              <h5 className="text-xs font-extrabold text-orange-950 font-display flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-orange-600" />
                <span>{isJa ? aiAnalystReport.titleJa : aiAnalystReport.titleEn}</span>
              </h5>
              <p className="text-[11px] leading-relaxed text-warm-800 mt-2 font-serif italic">
                {isJa ? aiAnalystReport.contentJa : aiAnalystReport.contentEn}
              </p>
            </div>

            {/* Micro keyword logs */}
            <div>
              <span className="text-[9px] text-warm-400 font-bold block uppercase font-mono tracking-wider mb-2">
                📡 お茶の間の投稿コンテキスト検出パラメータ
              </span>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                {stocks.map(s => {
                  const matches = sentimentScore[s.symbol] - 1;
                  return (
                    <span key={s.id} className="bg-warm-100 border border-warm-200 px-2 py-0.5 rounded text-warm-800">
                      <strong>{s.symbol}</strong>: {matches > 0 ? `🔥 +${matches} matches` : '💤 scan clean'}
                    </span>
                  );
                })}
              </div>
              <span className="text-[9px] text-warm-500 block leading-none mt-2">
                ※ タイムラインに「二度寝」「布団」「靴下」「USB」「アボカド」等のキーワードが含まれた投稿を行ったり、誰かが発言したりすると自動で検知され、数時間単位のAIポピュラー指数（株価底上げ）に直結します。
              </span>
            </div>

          </div>

          {/* REALTIME GLOBAL TRADE Ticker logs */}
          <div className="bg-white p-4.5 rounded-2xl border border-warm-250 shadow-sm">
            <span className="text-[9px] text-warm-400 font-bold block uppercase font-mono tracking-wider mb-2.5">
              📋 JSE 実時間歩み値 (Cloud Order Ledger Ticker)
            </span>

            <div className="max-h-[120px] overflow-y-auto space-y-1.5 scrollbar-thin">
              {tradeLogs.map((log, idx) => {
                const isBuy = log.type === 'buy' || log.type === 'etf_buy';
                return (
                  <div key={log.id} className="flex justify-between items-center text-[10.5px] font-mono bg-warm-50 p-1.5 rounded border border-warm-200/50">
                    <div className="flex items-center gap-1.5">
                      <span className="text-warm-400 font-bold">{log.time}</span>
                      <span className="font-extrabold text-warm-800">{log.username}</span>
                      <span className={`px-1 py-0.2 rounded text-[8px] font-bold leading-none ${isBuy ? 'bg-orange-100 text-orange-900' : 'bg-blue-100 text-blue-900'}`}>
                        {isBuy ? 'BUY' : 'SELL'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-bold text-warm-700">{log.targetSymbolOrName}</span>
                      <span className="font-extrabold text-warm-900">{log.amount} 口/株</span>
                      <span className="text-orange-900 font-bold">@ 🪙{log.price}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
