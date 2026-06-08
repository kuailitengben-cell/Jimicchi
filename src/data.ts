/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CollectibleItem, Post, Survey, CoopQuest, DiaryEntry, BunkoLine, HaikuEntry, DajareEntry } from './types';

export const INITIAL_COLLECTIBLES: CollectibleItem[] = [
  // Prefixes
  { id: 'p1', nameJa: '布団の', nameEn: 'Futon\'s', type: 'prefix', rarity: 'Common' },
  { id: 'p2', nameJa: '二度寝の', nameEn: 'Double-Snoozing', type: 'prefix', rarity: 'Common' },
  { id: 'p3', nameJa: '目覚まし', nameEn: 'Alarm-clock', type: 'prefix', rarity: 'Common' },
  { id: 'p4', nameJa: 'USBの', nameEn: 'USB First-try', type: 'prefix', rarity: 'Rare' },
  { id: 'p5', nameJa: '靴下を脱いだ瞬間の', nameEn: 'Barefoot-Liberated', type: 'prefix', rarity: 'Legendary' },
  { id: 'p6', nameJa: 'コンセント一発', nameEn: 'Perfect Outlet Plugger', type: 'prefix', rarity: 'Rare' },
  { id: 'p7', nameJa: 'アラーム1分前の', nameEn: '1-Min-Pre-Alarm', type: 'prefix', rarity: 'Epic' },
  { id: 'p8', nameJa: '奇跡の', nameEn: 'Miraculous', type: 'prefix', rarity: 'Cosmic' },
  { id: 'p9', nameJa: '電子レンジ連打の', nameEn: 'Microwave-Watching', type: 'prefix', rarity: 'Epic' },
  { id: 'p10', nameJa: 'お茶をすする', nameEn: 'Tea-Sipping', type: 'prefix', rarity: 'Common' },
  { id: 'p11', nameJa: 'ドット絵の', nameEn: '8-Bit Pixelated', type: 'prefix', rarity: 'Pixel' },
  { id: 'p12', nameJa: '地味極まりし', nameEn: 'Sublimely Jimi', type: 'prefix', rarity: 'Mythic' },
  { id: 'p13', nameJa: '黄金のアボカドを愛す', nameEn: 'Golden-Avocado Loving', type: 'prefix', rarity: 'Mythic' },
  { id: 'p14', nameJa: '靴下スライディング', nameEn: 'Socks Sliding', type: 'prefix', rarity: 'Uncommon' },

  // Suffixes
  { id: 's1', nameJa: '魔術師', nameEn: 'Mage', type: 'suffix', rarity: 'Common' },
  { id: 's2', nameJa: '支配者', nameEn: 'Ruler', type: 'suffix', rarity: 'Epic' },
  { id: 's3', nameJa: '達人', nameEn: 'Expert', type: 'suffix', rarity: 'Common' },
  { id: 's4', nameJa: 'スナイパー', nameEn: 'Sniper', type: 'suffix', rarity: 'Rare' },
  { id: 's5', nameJa: '見習い', nameEn: 'Apprentice', type: 'suffix', rarity: 'Common' },
  { id: 's6', nameJa: '大師匠', nameEn: 'Grandmaster', type: 'suffix', rarity: 'Legendary' },
  { id: 's7', nameJa: '超越者', nameEn: 'Celestial One', type: 'suffix', rarity: 'Cosmic' },
  { id: 's8', nameJa: 'ヒーロー', nameEn: 'Hero', type: 'suffix', rarity: 'Pixel' },
  { id: 's9', nameJa: '愛好家', nameEn: 'Enthusiast', type: 'suffix', rarity: 'Rare' },
  { id: 's10', nameJa: '神話級の凡人', nameEn: 'Mythic Average Joe', type: 'suffix', rarity: 'Mythic' },
  { id: 's11', nameJa: 'の神', nameEn: 'Deity of Jimicchi', type: 'suffix', rarity: 'Mythic' },
  { id: 's12', nameJa: '居眠り魔神', nameEn: 'Napping Fiend', type: 'suffix', rarity: 'Uncommon' },

  // Borders
  { id: 'b1', nameJa: '暖かな木漏れ日', nameEn: 'Amber Soft Frame', type: 'border', rarity: 'Common', value: 'border-amber-200 ring-4 ring-amber-100' },
  { id: 'b2', nameJa: '抹茶オーレの温もり', nameEn: 'Matcha Brew', type: 'border', rarity: 'Rare', value: 'border-emerald-300 ring-4 ring-emerald-100' },
  { id: 'b3', nameJa: 'レトロラベンダー', nameEn: 'Vintage Lavender', type: 'border', rarity: 'Epic', value: 'border-purple-300 ring-4 ring-purple-100' },
  { id: 'b4', nameJa: '夕暮れの波打ち際', nameEn: 'Sunset Tide', type: 'border', rarity: 'Legendary', value: 'border-orange-400 ring-4 ring-orange-200 animate-pulse' },
  { id: 'b5', nameJa: '超時空ネビュラ', nameEn: 'Cosmic Nebula', type: 'border', rarity: 'Cosmic', value: 'border-pink-500 ring-4 ring-indigo-400 border-dashed animate-spin-slow' },
  { id: 'b6', nameJa: 'ピクセルグリッド', nameEn: 'Pixel Grid', type: 'border', rarity: 'Pixel', value: 'border-4 border-double border-yellow-600 ring-2 ring-yellow-800 bg-neutral-900 text-yellow-300' },
  { id: 'b7', nameJa: '神話・黄金アボカドオーラ', nameEn: 'Mythic Avocado Aura', type: 'border', rarity: 'Mythic', value: 'border-yellow-400 ring-8 ring-amber-400 animate-pulse shadow-[0_0_15px_rgba(242,125,38,0.6)]' },

  // Badges
  { id: 'dg1', nameJa: '夜更かしの証', nameEn: 'Night Owl Badge', type: 'badge', rarity: 'Common', value: '🌙' },
  { id: 'dg2', nameJa: 'カフェイン中毒', nameEn: 'Caffeine Addict', type: 'badge', rarity: 'Rare', value: '☕' },
  { id: 'dg3', nameJa: '猫派', nameEn: 'Pro-Cat', type: 'badge', rarity: 'Common', value: '🐱' },
  { id: 'dg4', nameJa: 'ミニマリスト', nameEn: 'Minimalist', type: 'badge', rarity: 'Epic', value: '📦' },
  { id: 'dg5', nameJa: '靴下の解放神', nameEn: 'Sock Liberator', type: 'badge', rarity: 'Legendary', value: '🧦' },
  { id: 'dg6', nameJa: 'USB一発達人', nameEn: 'USB First-try', type: 'badge', rarity: 'Legendary', value: '🔌' },
  { id: 'dg7', nameJa: '地味っち親衛隊', nameEn: 'Jimicchi Fan Medal', type: 'badge', rarity: 'Cosmic', value: '🍊' },
  { id: 'dg8', nameJa: '二度寝キング', nameEn: 'Dreamer King', type: 'badge', rarity: 'Pixel', value: '🛌' },
  { id: 'dg9', nameJa: '地味っちの神', nameEn: 'God of Jimicchi', type: 'badge', rarity: 'Mythic', value: '🌟' },
  { id: 'dg10', nameJa: '黄金のアボカド', nameEn: 'Golden Avocado', type: 'badge', rarity: 'Mythic', value: '🥑' },
  { id: 'dg11', nameJa: '寝不足スライム', nameEn: 'Sleep-deprived Slime', type: 'badge', rarity: 'Uncommon', value: '💧' }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    username: 'Poco (開発者)',
    avatarSeed: 'poco',
    prefix: 'お茶をすする',
    suffix: '大師匠',
    borderClass: 'border-orange-400 ring-4 ring-amber-200',
    contentJa: '「地味っち」を作っている高校生のPocoです！誰にもマウントをとられない、実家のお茶の間で靴下を脱ぎ捨ててまったりしているような、そんな世界一平和なSNSを創りたかったです。あなたの「極小の幸せ」を、ぜひ教えてくださいね！🍵',
    contentEn: 'Hello! I\'m Poco, a high schooler and the developer of "Jimicchi". I wanted to create the world\'s most peaceful SNS where no one boasts or brags, feeling just like relaxing in a comfy living room and taking off your socks after a long day. Please share your tiny everyday moments here! 🍵',
    timestamp: '5分前',
    empathyCount: 142,
    hasEmpathized: false,
    badges: ['🍊', '🧦', '☕']
  },
  {
    id: 'post-2',
    username: 'Tanaka77',
    avatarSeed: 'tanaka',
    prefix: '二度寝の',
    suffix: '魔術師',
    borderClass: 'border-amber-200 ring-4 ring-amber-100',
    contentJa: 'アラームが鳴るきっかり1分前にパッと目が覚めたので、速攻でアラームを切って、あたかも「機械に睡眠を支配されていない」という勝利感をじっくり味わってから二度寝しました。至高。🌟',
    contentEn: 'I woke up exactly 1 minute before my alarm rang, so I turned it off instantly to enjoy a feeling of absolute victory over machines controlling my sleep, then drifted back into a double-snooze. Utter bliss. 🌟',
    timestamp: '15分前',
    empathyCount: 89,
    hasEmpathized: false,
    badges: ['🛌', '🌙']
  },
  {
    id: 'post-3',
    username: 'Ken_USB',
    avatarSeed: 'ken',
    prefix: 'USBの',
    suffix: 'スナイパー',
    borderClass: 'border-purple-300 ring-4 ring-purple-100',
    contentJa: '暗闇の中に手探りでPCの背面のUSBポートにケーブルを差し込んだら、1回目で全く引っかかることなくぬるっとピタッと完璧に挿さりました。これはノーベル賞ものの奇跡。🔌',
    contentEn: 'Plugging my USB cable into the back of my PC in complete pitch dark... and it slid in perfectly on the very first try without any catching. This constitutes a Nobel-prize level miracle. 🔌',
    timestamp: '1時間前',
    empathyCount: 231,
    hasEmpathized: false,
    badges: ['🔌', '☕']
  },
  {
    id: 'post-4',
    username: 'Minimi',
    avatarSeed: 'mint',
    prefix: '靴下を脱いだ瞬間の',
    suffix: '達人',
    borderClass: 'border-emerald-300 ring-4 ring-emerald-100',
    contentJa: '一日中革靴を履いて仕事をした後、帰宅して玄関先で靴下をスライディング脱ぎしたときの、足の甲がふんわり空気に触れるあの解放感。これを愛してやまない。👣',
    contentEn: 'After a whole day of working in leather shoes, getting home and sliding my socks off... that rush of fresh air hitting your instep. Absolutely undefeated feeling. 👣',
    timestamp: '3時間前',
    empathyCount: 178,
    hasEmpathized: false,
    badges: ['🧦', '📦']
  }
];

export const INITIAL_SURVEYS: Survey[] = [
  {
    id: 'survey-1',
    questionJa: '【地味っち人類調査班】ポテトチップスを食べた後の指はどうする？',
    questionEn: '[Jimi Survey] What do you do with your messy fingers after eating potato chips?',
    optionAJa: 'ティッシュなどで拭く派',
    optionAEn: 'Wipe with client tissue/napkin',
    optionBJa: '余すことなく吸って綺麗にする派',
    optionBEn: 'Lick them clean without leaving a trace',
    votesA: 342,
    votesB: 507,
    userVoted: undefined
  },
  {
    id: 'survey-2',
    questionJa: '【地味っち人類調査班】トイレットペーパーの引き出し方向は？',
    questionEn: '[Jimi Survey] Which way does your toilet paper roll face?',
    optionAJa: '手前に引き出す（表出し）派',
    optionAEn: 'Over (facing outwards)',
    optionBJa: '奥から回す（裏出し）派',
    optionBEn: 'Under (facing inwards)',
    votesA: 620,
    votesB: 211,
    userVoted: undefined
  },
  {
    id: 'survey-3',
    questionJa: '【地味っち人類調査班】傘を持ち歩くかどうか問題',
    questionEn: '[Jimi Survey] The umbrella dilemma on cloudy days:',
    optionAJa: '降水確率30%でも念のため傘を持っていく派',
    optionAEn: 'Take one just in case even at 30% rain chance',
    optionBJa: '本降りになるまで自分の直感を信じる派',
    optionBEn: 'Trust my gut until the skies actually open up',
    votesA: 412,
    votesB: 395,
    userVoted: undefined
  }
];

export const INITIAL_DIARY: DiaryEntry[] = [
  { id: 'diary-1', time: '10:14', username: 'GohanLover', textJa: '今日の卵焼き、焦げ目なしできれいに巻けた。小さなガッツポーズ。🍳', textEn: 'Today\'s sweet omelet rolled up completely clean without any burnt spots. Little victory! 🍳' },
  { id: 'diary-2', time: '11:45', username: 'NekoPanchi', textJa: '野良猫と3秒間、目が合って平和。逃げられなかった！🐈', textEn: 'Locking eyes with a stray cat for a solid 3 seconds. He didn\'t run! Peaceful. 🐈' },
  { id: 'diary-3', time: '14:20', username: 'SuperSleeper', textJa: '信号全部が青で渡れた奇跡。今日は良い日になりそう。🌱', textEn: 'Every single traffic light on my walk was green. Feels like a lucky day. 🌱' }
];

export const INITIAL_BUNKO: BunkoLine[] = [
  { id: 'b-1', username: 'Muffin', textJa: '自動朝霜がおりた月曜日の朝、私はいつもより深く布団をかぶった。', textEn: 'On a frosty Monday morning, I pulled my blanket tighter than usual.' },
  { id: 'b-2', username: 'TeaDrinker', textJa: 'やかんでお湯が沸く静かな音だけが、部屋に優しく満ちている。', textEn: 'Only the gentle rustling sound of water boiling in the kettle filled the room.' },
  { id: 'b-3', username: 'Dormouse', textJa: 'ふとカレンダーを見ると、祝日が土曜日に重なっていて、小さくため息が出た。', textEn: 'Looking at the calendar, I realized the national holiday fell on a Saturday, giving a tiny sigh.' }
];

export const INITIAL_HAIKUS: HaikuEntry[] = [
  {
    id: 'haiku-1',
    username: 'Tanaka77',
    textJa: 'アラームの　1分前に　目が覚める',
    textEn: 'Waking up / one minute before / the alarm rings',
    votes: 318,
    hasVoted: false
  },
  {
    id: 'haiku-2',
    username: 'Minimi',
    textJa: '靴下を　脱いで解放　足の甲',
    textEn: 'Sliding socks off / feet feel the breeze / dynamic release',
    votes: 247,
    hasVoted: false
  },
  {
    id: 'haiku-3',
    username: 'GohanLover',
    textJa: '探すキー　すでに右手に　握られて',
    textEn: 'Searching for keys / though they are already / in my right hand',
    votes: 189,
    hasVoted: false
  }
];

export const INITIAL_DAJARES: DajareEntry[] = [
  {
    id: 'dajare-1',
    username: 'Ken_USB',
    textJa: 'アルミ缶の上にあるみかん',
    textEn: 'An orange resting on top of an aluminum can.',
    votes: 124,
    hasVoted: false
  },
  {
    id: 'dajare-2',
    username: 'SuperSleeper',
    textJa: '布団がふっとんだ',
    textEn: 'The futon blew far, far away into the sky.',
    votes: 98,
    hasVoted: false
  },
  {
    id: 'dajare-3',
    username: 'TeaDrinker',
    textJa: 'ココアはここにああいいココア',
    textEn: 'The rich cocoa is here, ah, what a lovely cocoa.',
    votes: 72,
    hasVoted: false
  }
];

