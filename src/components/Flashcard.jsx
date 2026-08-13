import { speakFrench } from '../utils/speech.js';

export default function Flashcard({ card, tense, isFlipped, onFlip, onAskAiCoach }) {
    return (
        <div onClick={onFlip} className="perspective-1000 cursor-pointer w-full">
            <div className={`relative w-full min-h-[360px] md:min-h-[380px] rounded-3xl shadow-sm border border-purple-100/80 transition-transform duration-500 transform-style-3d ${
                isFlipped ? 'rotate-y-180' : ''
            }`}>
                {/* CARD FRONT */}
                <div className={`absolute inset-0 w-full h-full rounded-3xl p-6 sm:p-8 backface-hidden bg-gradient-to-br ${tense.cardAccent} flex flex-col justify-between border border-purple-100`}>
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-100/80 px-3 py-1 rounded-full border border-purple-200/60">
                            {card.verb} ({card.englishVerb})
                        </span>
                        <span className="text-xs text-slate-400 font-medium">Click to flip 🔄</span>
                    </div>

                    <div className="my-auto text-center py-4">
                        <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 block mb-2">Conjugate for:</span>
                        <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-800 tracking-tight break-words">
                            {card.pronoun} <span className="text-purple-600 font-sans">_______</span>
                        </h3>
                    </div>

                    <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-slate-100 text-xs text-slate-600 flex items-center justify-between">
                        <span>💡 <strong>Hint:</strong> {card.hint}</span>
                        <button
                            onClick={(e) => { e.stopPropagation(); speakFrench(`${card.pronoun} ${card.verb}`); }}
                            className="text-purple-600 hover:text-purple-800 font-bold px-2 py-1 rounded-lg bg-purple-50"
                            title="Listen to verb pronunciation"
                        >
                            🔊 Listen
                        </button>
                    </div>
                </div>

                {/* CARD BACK */}
                <div className="absolute inset-0 w-full h-full rounded-3xl p-6 sm:p-8 backface-hidden rotate-y-180 bg-gradient-to-br from-purple-50 via-white to-pink-50/60 border-2 border-purple-200 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-100 px-3 py-1 rounded-full border border-purple-200">
                            Answer Revealed
                        </span>
                        <button
                            onClick={(e) => { e.stopPropagation(); onAskAiCoach(card); }}
                            className="text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-800 px-3 py-1 rounded-full transition border border-amber-200 flex items-center gap-1"
                        >
                            <span>✨ Ask AI Coach</span>
                        </button>
                    </div>

                    <div className="my-auto text-center py-4">
                        <div className="flex items-center justify-center gap-2">
                            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-purple-900 tracking-tight break-words">
                                {card.pronoun} {card.answer}
                            </h3>
                            <button
                                onClick={(e) => { e.stopPropagation(); speakFrench(`${card.pronoun} ${card.answer}`); }}
                                className="p-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-full transition"
                                title="Listen to full conjugated form"
                            >
                                🔊
                            </button>
                        </div>
                    </div>

                    {/* Contextual Example Sentence */}
                    <div className="bg-white/90 p-4 rounded-2xl border border-purple-100 max-h-32 overflow-y-auto">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Example Sentence:</span>
                        <p className="text-sm font-medium text-slate-800 italic">"{card.exampleFr}"</p>
                        <p className="text-xs text-slate-500 mt-0.5">({card.exampleEn})</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
