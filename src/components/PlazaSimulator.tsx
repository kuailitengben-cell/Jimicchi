/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Survey, CoopQuest, DiaryEntry, BunkoLine, Language, HaikuEntry, DajareEntry } from '../types';
import { HelpCircle, ChevronRight, BarChart3, Users, BookOpen, PenTool, Sparkles, Smile, Pen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PlazaSimulatorProps {
  surveys: Survey[];
  onVoteSurvey: (surveyId: string, option: 'A' | 'B') => void;
  quest: CoopQuest;
  onContributeQuest: () => void;
  diary: DiaryEntry[];
  onAddDiaryEntry: (textJa: string, textEn: string) => void;
  bunko: BunkoLine[];
  onAddBunkoLine: (textJa: string, textEn: string) => void;
  haikus: HaikuEntry[];
  onVoteHaiku: (id: string) => void;
  onAddHaiku: (textJa: string, textEn: string) => void;
  dajares: DajareEntry[];
  onVoteDajare: (id: string) => void;
  onAddDajare: (textJa: string, textEn: string) => void;
  lang: Language;
}

export default function PlazaSimulator({
  surveys,
  onVoteSurvey,
  quest,
  onContributeQuest,
  diary,
  onAddDiaryEntry,
  bunko,
  onAddBunkoLine,
  haikus,
  onVoteHaiku,
  onAddHaiku,
  dajares,
  onVoteDajare,
  onAddDajare,
  lang,
}: PlazaSimulatorProps) {
  const isJa = lang === 'ja';

  // Active Tab state
  const [activeTab, setActiveTab] = useState<'haiku' | 'dajare' | 'diary' | 'survey'>('haiku');
  const [isSurveyLoading, setIsSurveyLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [targetSurveyId, setTargetSurveyId] = useState<string | null>(null);
  const [pendingVoteOption, setPendingVoteOption] = useState<'A' | 'B' | null>(null);

  // Diary Input
  const [diaryInput, setDiaryInput] = useState('');

  // 1. Jimi Haiku Syllables Composers
  const [haikuPart1, setHaikuPart1] = useState('');
  const [haikuPart2, setHaikuPart2] = useState('');
  const [haikuPart3, setHaikuPart3] = useState('');

  // 2. Jimi Dajare Input
  const [dajareInput, setDajareInput] = useState('');

  const triggerSurveyVote = (surveyId: string, option: 'A' | 'B') => {
    setTargetSurveyId(surveyId);
    setPendingVoteOption(option);
    setIsSurveyLoading(true);
    setLoadingProgress(0);

    let prog = 0;
    const interval = setInterval(() => {
      prog += 8;
      if (prog >= 100) {
        clearInterval(interval);
        setLoadingProgress(100);
        setTimeout(() => {
          onVoteSurvey(surveyId, option);
          setIsSurveyLoading(false);
          setTargetSurveyId(null);
          setPendingVoteOption(null);
        }, 300);
      } else {
        setLoadingProgress(prog);
      }
    }, 120);
  };

  const handleAddDiary = (e: FormEvent) => {
    e.preventDefault();
    if (!diaryInput.trim()) return;
    onAddDiaryEntry(diaryInput, `[Cozy Diary Relay] ${diaryInput}`);
    setDiaryInput('');
  };

  const submitHaiku = (e: FormEvent) => {
    e.preventDefault();
    const h1 = haikuPart1.trim();
    const h2 = haikuPart2.trim();
    const h3 = haikuPart3.trim();
    if (!h1 || !h2 || !h3) return;

    const fullHaiku = `${h1}　${h2}　${h3}`;
    onAddHaiku(fullHaiku, `[Humble Haiku] ${fullHaiku}`);
    setHaikuPart1('');
    setHaikuPart2('');
    setHaikuPart3('');
  };

  const submitDajare = (e: FormEvent) => {
    e.preventDefault();
    const text = dajareInput.trim();
    if (!text) return;

    onAddDajare(text, `[Mundane Pun] ${text}`);
    setDajareInput('');
  };

  return (
    <div className="bg-warm-50 rounded-3xl border border-warm-200 p-6 sm:p-8 shadow-sm relative no-underline text-warm-900" id="plaza-sim-container">
      
      {/* Tab Selectors */}
      <div className="flex border-b border-warm-200 mb-6 font-display overflow-x-auto gap-1" id="plaza-tabs-navigator">
        <button
          onClick={() => setActiveTab('haiku')}
          className={`pb-3 text-xs sm:text-sm font-semibold px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'haiku' ? 'border-orange-500 text-orange-900' : 'border-transparent text-warm-500 hover:text-warm-700'
          }`}
          id="tab-haiku-btn"
        >
          🔮 {isJa ? '地味川柳' : 'Jimi Haiku'}
        </button>
        <button
          onClick={() => setActiveTab('dajare')}
          className={`pb-3 text-xs sm:text-sm font-semibold px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'dajare' ? 'border-orange-500 text-orange-900' : 'border-transparent text-warm-500 hover:text-warm-700'
          }`}
          id="tab-dajare-btn"
        >
          💬 {isJa ? '地味駄洒落' : 'Jimi Dajare'}
        </button>
        <button
          onClick={() => setActiveTab('diary')}
          className={`pb-3 text-xs sm:text-sm font-semibold px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'diary' ? 'border-orange-500 text-orange-900' : 'border-transparent text-warm-500 hover:text-warm-700'
          }`}
          id="tab-diary-btn"
        >
          📖 {isJa ? '地味日記・文庫' : 'Diaries'}
        </button>
        <button
          onClick={() => setActiveTab('survey')}
          className={`pb-3 text-xs sm:text-sm font-semibold px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'survey' ? 'border-orange-500 text-orange-900' : 'border-transparent text-warm-500 hover:text-warm-700'
          }`}
          id="tab-survey-btn"
        >
          📊 {isJa ? '人類調査' : 'Surveys'}
        </button>
      </div>

      {/* RENDER ACTIVE TAB */}

      {/* 1. JIMI HAIKU TAB */}
      {activeTab === 'haiku' && (
        <div className="space-y-6" id="haiku-tab-view">
          <div className="bg-amber-50/75 border border-amber-200 p-4 rounded-xl text-xs text-amber-900/95 leading-relaxed">
            💡 <strong>{isJa ? '地味川柳とは？' : 'What is Jimi Haiku?'}</strong><br />
            {isJa
              ? '日常の最高に地味な一幕を「五・七・五」の日本語リズムでそっと切り取ります。互いの「あるある」を讃え合ってお茶を飲みましょう。投稿すると 🪙 15 GC、投票するだけで 🪙 5 GC、お財布に貯まります！'
              : 'Our five-seven-five syllable diary. Gaze upon mundane moments. Composing rewards 🪙 15 GC, voting awards 🪙 5 GC.'}
          </div>

          {/* Form wrapper */}
          <form onSubmit={submitHaiku} className="bg-white p-4 sm:p-5 rounded-2xl border border-warm-250 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-warm-500 uppercase tracking-widest font-mono">
              ✍️ {isJa ? '五・七・五 でささやかに詠む' : 'Slight Composition (5-7-5 syllables)'}
            </h4>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] text-warm-400 font-mono block mb-1">初案 (五)</span>
                <input
                  type="text"
                  placeholder="アラームの"
                  value={haikuPart1}
                  onChange={(e) => setHaikuPart1(e.target.value)}
                  maxLength={10}
                  required
                  className="w-full bg-warm-50 border border-warm-300 rounded-lg p-2 text-xs text-warm-900 outline-none focus:border-amber-400 focus:bg-white text-center"
                />
              </div>
              <div>
                <span className="text-[10px] text-warm-400 font-mono block mb-1">中案 (七)</span>
                <input
                  type="text"
                  placeholder="1分前に"
                  value={haikuPart2}
                  onChange={(e) => setHaikuPart2(e.target.value)}
                  maxLength={12}
                  required
                  className="w-full bg-warm-50 border border-warm-300 rounded-lg p-2 text-xs text-warm-900 outline-none focus:border-amber-400 focus:bg-white text-center font-bold"
                />
              </div>
              <div>
                <span className="text-[10px] text-warm-400 font-mono block mb-1">結案 (五)</span>
                <input
                  type="text"
                  placeholder="目が覚める"
                  value={haikuPart3}
                  onChange={(e) => setHaikuPart3(e.target.value)}
                  maxLength={10}
                  required
                  className="w-full bg-warm-50 border border-warm-300 rounded-lg p-2 text-xs text-warm-900 outline-none focus:border-amber-400 focus:bg-white text-center"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-[10px] text-warm-400">
                {isJa ? '※ 全自動五・七・五合成システム' : 'Autorelay spacing'}
              </span>
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 active:scale-97 text-white px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center gap-1 shadow-sm"
              >
                <Pen className="w-3.5 h-3.5" />
                <span>{isJa ? '川柳を詠む (+15 GC)' : 'Publish Haiku (+15 GC)'}</span>
              </button>
            </div>
          </form>

          {/* List Tanzaku layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {haikus.map((h) => (
              <div
                key={h.id}
                className="bg-amber-50/50 hover:bg-amber-50 rounded-2xl border-l-4 border-amber-400 border-t border-r border-b border-warm-250 p-4 transition-transform flex flex-col justify-between shadow-sm hover:-translate-y-0.5"
              >
                <div className="font-serif italic text-warm-850 tracking-widest leading-loose text-center py-2 text-sm">
                  {isJa ? h.textJa : h.textEn}
                </div>
                <div className="flex items-center justify-between border-t border-warm-200/50 pt-3 text-[10px] text-warm-500">
                  <span>
                    ✍️ {h.username}
                  </span>
                  
                  <button
                    onClick={() => onVoteHaiku(h.id)}
                    className={`px-2.5 py-1 rounded-full border cursor-pointer transition-all flex items-center gap-1 ${
                      h.hasVoted
                        ? 'bg-amber-400/20 border-amber-400 text-amber-800 font-bold'
                        : 'bg-white border-warm-300 text-warm-700 hover:bg-orange-50'
                    }`}
                  >
                    <span>{h.hasVoted ? '❤️' : '👍'}</span>
                    <span>{h.votes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. JIMI DAJARE TAB */}
      {activeTab === 'dajare' && (
        <div className="space-y-6" id="dajare-tab-view">
          <div className="bg-orange-50 border border-orange-250 p-4 rounded-xl text-xs text-orange-950/90 leading-relaxed">
            💡 <strong>{isJa ? '地味駄洒落とは？' : 'What is Jimi Dajare?'}</strong><br />
            {isJa
              ? '日常に1ミリのクスリを提供します。「つまらない」と言い始める一歩手前で優しく包み込みます。駄洒落を1本追加すると 🪙 15 GC、他のお茶の間の力作に「ふふ、温まる」を投票すると 🪙 5 GC 貯まります！'
              : 'Our global pun library. Publish comfortable bad jokes. Submit to retrieve 🪙 15 GC; vote for 🪙 5 GC.'}
          </div>

          {/* Composer Form */}
          <form onSubmit={submitDajare} className="bg-white p-4 sm:p-5 rounded-2xl border border-warm-250 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-warm-500 uppercase tracking-widest font-mono">
              ✍️ {isJa ? '渾身のダジャレを投じる' : 'Cast a comfortable pun'}
            </h4>

            <input
              type="text"
              placeholder={isJa ? 'アルミ缶の上に、あるみかん。' : 'I ordered a pun, there was none...'}
              value={dajareInput}
              onChange={(e) => setDajareInput(e.target.value)}
              maxLength={40}
              required
              className="w-full bg-warm-50 border border-warm-300 rounded-xl p-2.5 text-xs text-warm-900 outline-none focus:border-orange-400 focus:bg-white"
            />

            <div className="flex justify-between items-center pt-1">
              <span className="text-[10px] text-warm-400">
                {isJa ? '※ つまらなくて大歓迎です。' : 'Bad puns welcome here.'}
              </span>
              <button
                type="submit"
                className="bg-orange-400 hover:bg-orange-500 active:scale-97 text-white px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center gap-1 shadow-sm"
              >
                <Pen className="w-3.5 h-3.5" />
                <span>{isJa ? '駄洒落を投じる (+15 GC)' : 'Publish Pun (+15 GC)'}</span>
              </button>
            </div>
          </form>

          {/* List Dajares */}
          <div className="space-y-2.5">
            {dajares.map((d) => (
              <div
                key={d.id}
                className="bg-white p-4 rounded-xl border border-warm-250 flex items-center justify-between shadow-sm hover:scale-[1.01] transition-all"
              >
                <div>
                  <p className="text-xs text-warm-500 font-mono">✍️ {d.username}</p>
                  <p className="text-sm font-semibold text-warm-900 mt-1">{isJa ? d.textJa : d.textEn}</p>
                </div>
                
                <button
                  onClick={() => onVoteDajare(d.id)}
                  className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 cursor-pointer text-xs transition-colors ${
                    d.hasVoted
                      ? 'bg-orange-100/50 border-orange-400 text-orange-950 font-bold'
                      : 'bg-warm-50 border-warm-300 text-warm-700 hover:bg-warm-100'
                  }`}
                >
                  <span>{d.hasVoted ? '😸' : '🍵'}</span>
                  <span>{d.votes}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. DIARY & NOVEL TAB */}
      {activeTab === 'diary' && (
        <div className="space-y-6" id="diary-tab-view">
          <div className="bg-warm-100 p-5 rounded-2xl border border-warm-200">
            <h4 className="text-sm font-bold text-warm-900 mb-2 font-display flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-orange-600 animate-pulse" />
              <span>{isJa ? '地味日記 (Jimicchi Public Diary)' : 'Public Shared Diary'}</span>
            </h4>
            <p className="text-xs text-warm-500 leading-relaxed mb-4">
              {isJa 
                ? 'お茶の間のメンバー全員で、1日に1行だけリレー形式で書き足していける世界一平和な共同公開日記です。'
                : 'A peaceful collective public document where users add line-by-line observations.'}
            </p>

            {/* List entries */}
            <div className="space-y-2.5 bg-warm-50 p-4 rounded-xl border border-warm-300/40 max-h-[220px] overflow-y-auto mb-4 scrollbar-thin">
              {diary.map((item) => (
                <div key={item.id} className="text-xs border-l-2 border-orange-400 pl-2.5 py-0.5">
                  <div className="flex items-center gap-1.5 text-warm-400 font-mono text-[9px]">
                    <span className="font-bold text-warm-700">{item.username}</span>
                    <span>•</span>
                    <span>{item.time}</span>
                  </div>
                  <p className="text-warm-850 font-medium font-sans mt-0.5">
                    {isJa ? item.textJa : item.textEn}
                  </p>
                </div>
              ))}
            </div>

            {/* Add diary item form */}
            <form onSubmit={handleAddDiary} className="flex gap-2" id="diary-addition-form">
              <input
                type="text"
                value={diaryInput}
                onChange={(e) => setDiaryInput(e.target.value)}
                placeholder={isJa ? '今日のささやかな一言をメンバーのために書き足そう...' : 'Append your tiny day event...'}
                maxLength={60}
                className="flex-1 bg-warm-50 text-warm-900 text-xs border border-warm-300 rounded-xl p-2.5 focus:ring-1 focus:ring-orange-500 outline-none"
                required
                id="diary-input-field"
              />
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-3.5 text-xs font-semibold cursor-pointer flex items-center gap-1 hover:scale-102 transition-transform"
                id="submit-diary-btn"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>{isJa ? '書く' : 'Add'}</span>
              </button>
            </form>
          </div>

          {/* Jimi Bunko segment */}
          <div className="bg-warm-100 p-5 rounded-2xl border border-warm-200">
            <h4 className="text-sm font-bold text-warm-900 mb-2 font-display flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-purple-600" />
              <span>📚 {isJa ? '地味文庫 (Jimicchi Anthology)' : 'The Humble Library Bundle'}</span>
            </h4>
            <p className="text-xs text-warm-500 leading-relaxed mb-3">
              {isJa
                ? 'みんなで紡ぐ一つの「地味な短編エッセイ文庫」。お茶の間の凡人たちが1文ずつ繋げ、ひとつの本になっています。'
                : 'A continuous collaborative essay written sentence-by-sentence by global visitors.'}
            </p>
            <div className="p-4 bg-amber-50/50 border border-amber-200/50 rounded-xl text-xs font-serif leading-loose text-warm-800 italic" id="jimi-bunko-text">
              {bunko.map((line) => (isJa ? line.textJa : line.textEn)).join(' ')}
            </div>
          </div>
        </div>
      )}

      {/* 4. SURVEY TAB */}
      {activeTab === 'survey' && (
        <div className="space-y-6" id="survey-tab-view">
          <div className="bg-orange-50/50 rounded-2xl p-4 border border-orange-200/50 text-xs text-orange-850">
            💡 {isJa 
              ? '「地味っち生態調査班」からのハイクオリティな究極の2択アンケート。回答すると 🪙 50 GC の高額ボーナスを獲得可能！世界中のお茶の間の生態パラメータをリアルに算出します。'
              : 'Our ultimate surveys explore tiny ecological habits. Vote to retrieve 🪙 50 GC and visualize stats.'}
          </div>

          <div className="space-y-4">
            {surveys.map((survey) => {
              const totalVotes = survey.votesA + survey.votesB;
              const percentA = totalVotes > 0 ? Math.round((survey.votesA / totalVotes) * 100) : 50;
              const percentB = 100 - percentA;

              return (
                <div key={survey.id} className="bg-warm-100 p-4 sm:p-5 rounded-2xl border border-warm-200">
                  <h4 className="text-sm font-bold text-warm-900 mb-3 flex items-start gap-2">
                    <span className="bg-orange-200 text-orange-800 rounded px-1.5 py-0.5 text-[10px] uppercase font-mono tracking-wider">survey</span>
                    <span>{isJa ? survey.questionJa : survey.questionEn}</span>
                  </h4>

                  {!survey.userVoted ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id={`voting-options-${survey.id}`}>
                      <button
                        onClick={() => triggerSurveyVote(survey.id, 'A')}
                        className="bg-warm-50 hover:bg-orange-50 text-warm-850 hover:text-orange-950 p-3 rounded-xl border border-warm-300/60 hover:border-orange-300 text-xs text-left font-medium transition-colors cursor-pointer block"
                      >
                        🔴 {isJa ? survey.optionAJa : survey.optionAEn}
                      </button>
                      <button
                        onClick={() => triggerSurveyVote(survey.id, 'B')}
                        className="bg-warm-50 hover:bg-orange-50 text-warm-850 hover:text-orange-950 p-3 rounded-xl border border-warm-300/60 hover:border-orange-300 text-xs text-left font-medium transition-colors cursor-pointer block"
                      >
                        🔵 {isJa ? survey.optionBJa : survey.optionBEn}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3" id={`statistics-display-${survey.id}`}>
                      <div className="flex justify-between text-xs font-bold text-warm-800">
                        <span>
                          {survey.userVoted === 'A' && '✅ '}
                          {isJa ? survey.optionAJa : survey.optionAEn} ({survey.votesA}人)
                        </span>
                        <span className="font-mono text-orange-700">{percentA}%</span>
                      </div>
                      
                      <div className="relative w-full h-3 bg-warm-200 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${percentA}%` }}
                          className="absolute top-0 left-0 bottom-0 bg-orange-400 rounded-full transition-all duration-1000"
                        />
                        <div
                          style={{ width: `${percentB}%` }}
                          className="absolute top-0 right-0 bottom-0 bg-amber-600 rounded-full transition-all duration-1000"
                        />
                      </div>

                      <div className="flex justify-between text-xs font-bold text-warm-800">
                        <span>
                          {survey.userVoted === 'B' && '✅ '}
                          {isJa ? survey.optionBJa : survey.optionBEn} ({survey.votesB}人)
                        </span>
                        <span className="font-mono text-amber-700">{percentB}%</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SCANNING MODAL */}
      <AnimatePresence>
        {isSurveyLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-warm-950/95 rounded-3xl z-40 flex flex-col items-center justify-center text-center p-6"
            id="survey-loading-overlay"
          >
            <div className="max-w-xs w-full">
              <div className="w-16 h-16 rounded-full border-2 border-orange-500 border-t-transparent animate-spin mx-auto mb-6" />

              <h4 className="text-orange-500 font-extrabold text-sm tracking-widest uppercase font-mono mb-2">
                📡 {isJa ? '人類生態統計、整合中...' : 'SCANNING HUMAN DATA...'}
              </h4>
              <p className="text-warm-300 text-[11px] mb-4">
                {isJa
                  ? '投票データを受託しました。お茶の間の生態系パラメータを算出してパーセンテージを適用しています。少々お待ち下さい...'
                  : 'Synthesizing ecological data logs. Perfecting percentage tables. Wait standard ms...'}
              </p>

              <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden border border-neutral-750">
                <div
                  style={{ width: `${loadingProgress}%` }}
                  className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-100"
                />
              </div>
              <span className="text-[10px] text-warm-500 font-mono mt-1 block font-bold">
                {loadingProgress}%
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
