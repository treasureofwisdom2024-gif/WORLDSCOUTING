import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Trophy, Star, RefreshCw, CheckCircle2, XCircle, ChevronRight, Zap, Target, Award } from 'lucide-react';
import HeroSection from '../components/HeroSection';

interface Question {
  questionAr: string;
  questionEn: string;
  options: { ar: string; en: string }[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

interface Game {
  id: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  color: string;
  icon: React.ElementType;
  questions: Question[];
}

const games: Game[] = [
  {
    id: 'knots',
    titleAr: 'تحدي العقد الكشفية',
    titleEn: 'Scout Knots Challenge',
    descAr: 'اختبر معرفتك بأشهر العقد الكشفية واستخداماتها',
    descEn: 'Test your knowledge of the most famous scout knots and their uses',
    color: 'from-emerald-600 to-teal-700',
    icon: Target,
    questions: [
      {
        questionAr: 'ما هي العقدة المستخدمة لتثبيت حبل في عمود أو سارية؟',
        questionEn: 'Which knot is used to fasten a rope to a post or spar?',
        options: [{ ar: 'العقدة المسطحة', en: 'Reef Knot' }, { ar: 'العقدة الوتدية', en: 'Clove Hitch' }, { ar: 'عقدة الكابستان', en: 'Bowline' }],
        correctIndex: 1,
        explanationAr: 'العقدة الوتدية (Clove Hitch) هي الأمثل لتثبيت الحبال على الأعمدة لسرعة ربطها وفكها.',
        explanationEn: 'The Clove Hitch is ideal for fastening ropes to poles due to its quick tie and untie nature.',
      },
      {
        questionAr: 'أي عقدة تُستخدم لربط حبلين بسُمكين مختلفين؟',
        questionEn: 'Which knot joins two ropes of different thicknesses?',
        options: [{ ar: 'عقدة الربط التوصيلية', en: 'Sheet Bend' }, { ar: 'العقدة الوتدية', en: 'Clove Hitch' }, { ar: 'عقدة الكابستان', en: 'Bowline' }],
        correctIndex: 0,
        explanationAr: 'عقدة الربط التوصيلية (Sheet Bend) هي الحل الأمثل لربط حبلين بسُمكين مختلفين بشكل آمن.',
        explanationEn: 'The Sheet Bend is the perfect solution for safely joining two ropes of different thicknesses.',
      },
      {
        questionAr: 'ما العقدة التي تكوّن حلقة ثابتة لا تنزلق؟',
        questionEn: 'Which knot forms a fixed loop that does not slip?',
        options: [{ ar: 'العقدة المسطحة', en: 'Reef Knot' }, { ar: 'العقدة الوتدية', en: 'Clove Hitch' }, { ar: 'عقدة الكابستان', en: 'Bowline' }],
        correctIndex: 2,
        explanationAr: 'عقدة الكابستان (Bowline) تُكوّن حلقة ثابتة لا تنزلق وتُعدّ من أهم العقد الكشفية.',
        explanationEn: 'The Bowline forms a fixed non-slip loop and is one of the most important scout knots.',
      },
    ],
  },
  {
    id: 'survival',
    titleAr: 'بطل البقاء',
    titleEn: 'Survival Champion',
    descAr: 'اختبر مهاراتك في الحياة البرية واتخاذ القرار الصحيح',
    descEn: 'Test your wilderness survival skills and decision-making',
    color: 'from-amber-600 to-orange-700',
    icon: Zap,
    questions: [
      {
        questionAr: 'ما أول ما تفعله عند الضياع في الغابة؟',
        questionEn: 'What is the first thing to do when lost in the forest?',
        options: [{ ar: 'الركض بحثاً عن طريق', en: 'Run to find a path' }, { ar: 'التوقف والتفكير هدوءاً', en: 'Stop and think calmly' }, { ar: 'الصراخ طلباً للمساعدة', en: 'Shout for help immediately' }],
        correctIndex: 1,
        explanationAr: 'STOP: توقف، فكّر، راقب، ضع خطة. الهدوء هو أول وأهم خطوة عند الضياع.',
        explanationEn: 'STOP: Stop, Think, Observe, Plan. Staying calm is the first and most important step when lost.',
      },
      {
        questionAr: 'أي من هذه المصادر أكثر أماناً لشرب الماء في الخلاء؟',
        questionEn: 'Which water source is safest to drink in the wild?',
        options: [{ ar: 'ماء النهر مباشرة', en: 'River water directly' }, { ar: 'ماء المطر المجمّع', en: 'Collected rainwater' }, { ar: 'ماء البحيرة الراكدة', en: 'Stagnant lake water' }],
        correctIndex: 1,
        explanationAr: 'ماء المطر المجمّع في وعاء نظيف هو أكثر مصادر المياه أماناً في الخلاء.',
        explanationEn: 'Rainwater collected in a clean container is the safest water source in the wild.',
      },
      {
        questionAr: 'كم ساعة في المتوسط يمكن للإنسان البقاء بدون ماء في الصحراء؟',
        questionEn: 'How many hours can a person survive without water in the desert?',
        options: [{ ar: '3 ساعات', en: '3 hours' }, { ar: '72 ساعة (3 أيام)', en: '72 hours (3 days)' }, { ar: 'ساعة واحدة', en: '1 hour' }],
        correctIndex: 1,
        explanationAr: 'في ظروف طبيعية، يمكن البقاء حوالي 72 ساعة بدون ماء، لكن يتضاءل في الحر الشديد.',
        explanationEn: 'Under normal conditions, a person can survive about 72 hours without water, much less in extreme heat.',
      },
    ],
  },
  {
    id: 'firstaid',
    titleAr: 'منقذ الأرواح',
    titleEn: 'Life Saver',
    descAr: 'اختبر معلوماتك في الإسعافات الأولية الطارئة',
    descEn: 'Test your emergency first aid knowledge',
    color: 'from-red-600 to-rose-700',
    icon: Award,
    questions: [
      {
        questionAr: 'ما أول خطوة عند رؤية شخص فاقد للوعي؟',
        questionEn: 'What is the first step when seeing an unconscious person?',
        options: [{ ar: 'ابدأ الإنعاش القلبي الرئوي فوراً', en: 'Start CPR immediately' }, { ar: 'التحقق من الأمان والاستجابة ثم الطوارئ', en: 'Check safety, responsiveness, then call emergency' }, { ar: 'إعطاؤه الماء', en: 'Give water' }],
        correctIndex: 1,
        explanationAr: 'DRABC: الخطر، الاستجابة، التنبيه، التنفس، الدورة الدموية. أمانك أولاً ثم تقييم الوضع.',
        explanationEn: 'DRABC: Danger, Response, Airway, Breathing, Circulation. Your safety first, then assess.',
      },
      {
        questionAr: 'ما الضغط الصحيح في الإنعاش القلبي الرئوي للبالغين؟',
        questionEn: 'What is the correct compression rate in adult CPR?',
        options: [{ ar: '60 ضغطة في الدقيقة', en: '60 compressions per minute' }, { ar: '100-120 ضغطة في الدقيقة', en: '100-120 compressions per minute' }, { ar: '150 ضغطة في الدقيقة', en: '150 compressions per minute' }],
        correctIndex: 1,
        explanationAr: 'المعيار الدولي: 100-120 ضغطة في الدقيقة بعمق 5-6 سم للبالغين.',
        explanationEn: 'International standard: 100-120 compressions per minute at a depth of 5-6 cm for adults.',
      },
      {
        questionAr: 'ما القاعدة الذهبية للحروق؟',
        questionEn: 'What is the golden rule for burns?',
        options: [{ ar: 'وضع زيت أو معجون الأسنان', en: 'Apply oil or toothpaste' }, { ar: 'تبريد بالماء البارد 10-20 دقيقة', en: 'Cool with cold water for 10-20 minutes' }, { ar: 'وضع ثلج مباشرة', en: 'Apply ice directly' }],
        correctIndex: 1,
        explanationAr: 'الماء البارد (ليس الثلج) لمدة 10-20 دقيقة هو العلاج الأول والأصح للحروق.',
        explanationEn: 'Cold water (not ice) for 10-20 minutes is the correct and primary treatment for burns.',
      },
    ],
  },
];

type GameState = 'menu' | 'playing' | 'result';

const Games = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [gameState, setGameState] = useState<GameState>('menu');
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const startGame = (game: Game) => {
    setActiveGame(game);
    setCurrentQ(0);
    setScore(0);
    setSelected(null);
    setShowExplanation(false);
    setGameState('playing');
  };

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    if (idx === activeGame!.questions[currentQ].correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    const nextQ = currentQ + 1;
    if (nextQ >= activeGame!.questions.length) {
      setGameState('result');
    } else {
      setCurrentQ(nextQ);
      setSelected(null);
      setShowExplanation(false);
    }
  };

  const resetGame = () => {
    setGameState('menu');
    setActiveGame(null);
  };

  const q = activeGame?.questions[currentQ];
  const totalQ = activeGame?.questions.length || 1;
  const percentage = Math.round((score / totalQ) * 100);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-cairo" dir={isRTL ? 'rtl' : 'ltr'}>
      <HeroSection
        title={isRTL ? 'ميدان الألعاب الكشفي' : 'Scout Games Arena'}
        subtitle={isRTL ? 'اختبر مهاراتك الكشفية من خلال ألعاب تفاعلية ممتعة وهادفة.' : 'Test your scouting skills through fun and purposeful interactive games.'}
        badge={isRTL ? 'الترفيه الهادف' : 'Meaningful Entertainment'}
        images={['https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200']}
      />

      <main className="max-w-5xl mx-auto px-6 py-16 pb-32">
        <AnimatePresence mode="wait">

          {/* ─── MENU ─── */}
          {gameState === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
            >
              <div className="text-center mb-14">
                <div className="w-20 h-20 bg-primary/10 rounded-[1.5rem] flex items-center justify-center text-primary mx-auto mb-6">
                  <Gamepad2 size={42} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-3">
                  {isRTL ? 'اختر لعبتك الكشفية' : 'Choose Your Scout Game'}
                </h2>
                <p className="text-slate-500 font-bold text-lg">
                  {isRTL ? '3 ألعاب كشفية تفاعلية في انتظارك' : '3 interactive scout games await you'}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {games.map((game, i) => (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    onClick={() => startGame(game)}
                    className="cursor-pointer bg-white rounded-[3rem] overflow-hidden shadow-md border border-slate-100 hover:shadow-2xl hover:border-primary/20 transition-all"
                  >
                    <div className={`h-40 bg-gradient-to-br ${game.color} flex items-center justify-center`}>
                      <game.icon size={56} className="text-white drop-shadow-xl" />
                    </div>
                    <div className="p-8">
                      <h3 className="font-black text-xl text-slate-900 mb-2">
                        {isRTL ? game.titleAr : game.titleEn}
                      </h3>
                      <p className="text-slate-500 font-bold text-sm leading-relaxed mb-6">
                        {isRTL ? game.descAr : game.descEn}
                      </p>
                      <div className="flex items-center justify-between text-xs font-black text-primary">
                        <span>{game.questions.length} {isRTL ? 'أسئلة' : 'Questions'}</span>
                        <div className="flex items-center gap-1">
                          {isRTL ? 'العب الآن' : 'Play Now'}
                          <ChevronRight size={14} className={isRTL ? 'rotate-180' : ''} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ─── PLAYING ─── */}
          {gameState === 'playing' && activeGame && q && (
            <motion.div
              key={`q-${currentQ}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="max-w-2xl mx-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <button onClick={resetGame} className="text-slate-500 hover:text-slate-900 font-bold text-sm flex items-center gap-2 transition-colors">
                  <ChevronRight size={16} className={isRTL ? '' : 'rotate-180'} />
                  {isRTL ? 'خروج' : 'Exit'}
                </button>
                <div className={`px-5 py-2 rounded-xl bg-gradient-to-r ${activeGame.color} text-white font-black text-sm`}>
                  {isRTL ? `السؤال ${currentQ + 1} من ${totalQ}` : `Q ${currentQ + 1} of ${totalQ}`}
                </div>
                <div className="flex items-center gap-2 text-amber-500 font-black">
                  <Star size={16} fill="currentColor" />
                  {score}
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-200 rounded-full h-2 mb-10">
                <motion.div
                  className={`h-2 rounded-full bg-gradient-to-r ${activeGame.color}`}
                  initial={{ width: `${(currentQ / totalQ) * 100}%` }}
                  animate={{ width: `${((currentQ + 1) / totalQ) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              {/* Question */}
              <div className={`bg-gradient-to-br ${activeGame.color} rounded-[3rem] p-10 mb-8 text-white shadow-2xl`}>
                <h3 className="text-2xl font-black leading-relaxed">
                  {isRTL ? q.questionAr : q.questionEn}
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-4">
                {q.options.map((opt, idx) => {
                  const isCorrect = idx === q.correctIndex;
                  const isChosen = selected === idx;
                  let style = 'bg-white border-slate-200 hover:border-primary/50 hover:bg-primary/5';
                  if (selected !== null) {
                    if (isCorrect) style = 'bg-emerald-50 border-emerald-400 text-emerald-800';
                    else if (isChosen) style = 'bg-red-50 border-red-400 text-red-800';
                    else style = 'bg-white border-slate-100 opacity-60';
                  }
                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(idx)}
                      disabled={selected !== null}
                      className={`w-full p-6 rounded-2xl border-2 text-start font-bold text-lg transition-all flex justify-between items-center ${style}`}
                    >
                      <span>{isRTL ? opt.ar : opt.en}</span>
                      {selected !== null && isCorrect && <CheckCircle2 className="text-emerald-500 shrink-0" size={22} />}
                      {selected !== null && isChosen && !isCorrect && <XCircle className="text-red-500 shrink-0" size={22} />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 p-6 bg-slate-900 rounded-3xl text-white"
                  >
                    <p className="font-bold text-sm leading-relaxed text-slate-200">
                      💡 {isRTL ? q.explanationAr : q.explanationEn}
                    </p>
                    <button
                      onClick={handleNext}
                      className={`mt-6 w-full bg-gradient-to-r ${activeGame.color} text-white py-4 rounded-2xl font-black text-lg shadow-xl flex items-center justify-center gap-2`}
                    >
                      {currentQ + 1 >= totalQ
                        ? (isRTL ? 'رؤية النتيجة' : 'See Result')
                        : (isRTL ? 'السؤال التالي' : 'Next Question')}
                      <ChevronRight size={20} className={isRTL ? 'rotate-180' : ''} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ─── RESULT ─── */}
          {gameState === 'result' && activeGame && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className={`bg-gradient-to-br ${activeGame.color} rounded-[3.5rem] p-14 mb-8 text-white shadow-2xl`}>
                <Trophy size={72} className="mx-auto mb-6 drop-shadow-xl" />
                <h2 className="text-4xl font-black mb-4">
                  {percentage >= 80
                    ? (isRTL ? 'ممتاز! كشاف محترف 🌟' : 'Excellent! Pro Scout 🌟')
                    : percentage >= 50
                    ? (isRTL ? 'جيد! استمر في التعلم 👍' : 'Good! Keep Learning 👍')
                    : (isRTL ? 'حاول مرة أخرى 💪' : 'Try Again 💪')}
                </h2>
                <div className="text-7xl font-black mb-4">{score}/{totalQ}</div>
                <p className="text-white/80 font-bold text-xl">{percentage}%</p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => startGame(activeGame)}
                  className="flex-1 bg-slate-900 text-white py-5 rounded-2xl font-black text-lg shadow-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
                >
                  <RefreshCw size={20} />
                  {isRTL ? 'أعد المحاولة' : 'Try Again'}
                </button>
                <button
                  onClick={resetGame}
                  className={`flex-1 bg-gradient-to-r ${activeGame.color} text-white py-5 rounded-2xl font-black text-lg shadow-xl flex items-center justify-center gap-2`}
                >
                  <Gamepad2 size={20} />
                  {isRTL ? 'ألعاب أخرى' : 'Other Games'}
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default Games;