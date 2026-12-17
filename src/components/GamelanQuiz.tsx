import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { gamelanAudio, PELOG_NOTES, SLENDRO_NOTES } from '../audio/gamelanAudio';
import { QUIZ_QUESTIONS } from '../data/gamelanData';

const BEST_SCORE_STORAGE_KEY = 'gamelan_nusantara_best_score';

export function GamelanQuiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(BEST_SCORE_STORAGE_KEY);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const question = QUIZ_QUESTIONS[currentIdx];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === question.correctIndex;

  const playQuestionAudio = () => {
    if (!question.audioCue) return;
    switch (question.audioCue.action) {
      case 'gong':
        gamelanAudio.playGongAgeng();
        break;
      case 'saron-slendro':
        gamelanAudio.playScalePreview('slendro', 'javanese');
        break;
      case 'saron-pelog':
        gamelanAudio.playScalePreview('pelog', 'javanese');
        break;
      case 'kendhang':
        gamelanAudio.playKendhang('dhung');
        window.setTimeout(() => gamelanAudio.playKendhang('tak'), 200);
        break;
      case 'bonang':
        gamelanAudio.playBonang(SLENDRO_NOTES[1].freqHz, 'javanese', false);
        window.setTimeout(() => gamelanAudio.playBonang(PELOG_NOTES[4].freqHz, 'javanese', true), 200);
        break;
    }
  };

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    if (idx === question.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
      if (score > bestScore) {
        setBestScore(score);
        try {
          window.localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(score));
        } catch {
          // Ignore storage errors
        }
      }
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  return (
    <section id="quiz" className="py-16 lg:py-24 border-t border-[#E4DDD0] bg-[#F4EFE6]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-amber-800 mb-2">
              06 · Interactive Knowledge &amp; Ear Check
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight text-balance">
              Gamelan Nusantara Quiz
            </h2>
          </div>

          <div className="text-xs text-stone-600 font-mono-tabular">
            Best Score: <strong className="text-stone-900">{bestScore} / {QUIZ_QUESTIONS.length}</strong>
          </div>
        </div>

        <div className="bg-white border border-[#E4DDD0] rounded-2xl p-6 sm:p-8 shadow-sm">
          {!completed ? (
            <div>
              {/* Progress Bar */}
              <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
                <span>
                  Question <strong className="font-mono-tabular text-stone-900">{currentIdx + 1}</strong> of{' '}
                  <span className="font-mono-tabular">{QUIZ_QUESTIONS.length}</span> · {question.category}
                </span>
                <span className="font-mono-tabular">
                  Score: {score}
                </span>
              </div>
              <div className="h-1.5 w-full bg-[#EFE9DE] rounded-full overflow-hidden mb-6">
                <div
                  className="h-full bg-amber-700 transition-all duration-300"
                  style={{
                    width: `${((currentIdx + (hasAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
                  }}
                />
              </div>

              {/* Question Prompt */}
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-stone-900 leading-snug mb-5">
                {question.question}
              </h3>

              {/* Optional Audio Ear-Training Cue */}
              {question.audioCue && (
                <div className="mb-6">
                  <button
                    type="button"
                    onClick={playQuestionAudio}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1A1613] hover:bg-stone-800 text-amber-200 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>{question.audioCue.label}</span>
                  </button>
                </div>
              )}

              {/* Answer Options */}
              <div className="space-y-3">
                {question.options.map((option, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === question.correctIndex;

                  let buttonClasses =
                    'bg-[#FAF8F4] border-[#E4DDD0] text-stone-800 hover:border-amber-700/60 hover:bg-amber-50/40';
                  if (hasAnswered) {
                    if (isThisCorrect) {
                      buttonClasses = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-medium';
                    } else if (isThisSelected && !isThisCorrect) {
                      buttonClasses = 'bg-rose-50 border-rose-600 text-rose-950';
                    } else {
                      buttonClasses = 'bg-stone-50 border-stone-200 text-stone-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${buttonClasses}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tabular text-xs font-semibold opacity-70 w-5">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{option}</span>
                      </div>

                      {hasAnswered && isThisCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Correct</span>
                        </span>
                      )}
                      {hasAnswered && isThisSelected && !isThisCorrect && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-800 shrink-0">
                          <XCircle className="w-4 h-4" />
                          <span>Incorrect</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next Button */}
              {hasAnswered && (
                <div className="mt-6 pt-5 border-t border-[#E4DDD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-sm text-stone-700 leading-relaxed max-w-xl">
                    <span className="font-semibold text-stone-900">
                      {isCorrect ? 'Well done — ' : 'Cultural Note — '}
                    </span>
                    {question.explanation}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {currentIdx + 1 < QUIZ_QUESTIONS.length ? 'Next Question' : 'Finish Quiz'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6">
              <div className="w-14 h-14 mx-auto rounded-full bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                <Trophy className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900">
                Quiz Complete
              </h3>
              <p className="mt-2 text-stone-600">
                You answered{' '}
                <strong className="font-mono-tabular text-stone-900">
                  {score} out of {QUIZ_QUESTIONS.length}
                </strong>{' '}
                questions correctly.
              </p>

              <p className="mt-3 text-sm text-stone-600 max-w-md mx-auto">
                {score >= 7
                  ? 'Remarkable mastery of Indonesian gamelan instruments, scales, and colotomic cycles.'
                  : score >= 5
                    ? 'Solid foundation! Try playing the guided patterns in the Virtual Simulator to deepen your ear for Sléndro and Pélog.'
                    : 'Great start! Explore the Instrument Encyclopedia and Larasan Scale Explorer, then try the quiz again.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Quiz</span>
                </button>
                <a
                  href="#simulator"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#D8CEBC] hover:bg-stone-100 text-stone-800 text-xs font-semibold transition-colors"
                >
                  <span>Return to Simulator</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
