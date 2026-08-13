const ACCENTS = ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'û', 'ù'];

export default function QuizMode({ card, userAnswer, onAnswerChange, onSubmit, feedback }) {
    return (
        <div className="bg-white rounded-3xl min-h-[360px] md:min-h-[380px] p-6 sm:p-8 shadow-sm border border-slate-100 flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
                        {card.verb} ({card.englishVerb})
                    </span>
                    <span className="text-xs text-slate-400 font-medium">Type the conjugated form</span>
                </div>

                <div className="my-6">
                    <label className="text-xs uppercase font-semibold text-slate-400 block mb-2">Subject Pronoun Prompt:</label>
                    <div className="text-3xl sm:text-4xl font-serif font-bold text-slate-800">
                        {card.pronoun} <span className="text-purple-600 underline decoration-dashed">?</span>
                    </div>
                </div>

                <form onSubmit={onSubmit} className="flex flex-col gap-3 mt-4">
                    {/* Quick Accent Toolbar */}
                    <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-semibold text-slate-400 mr-1">Accents:</span>
                        {ACCENTS.map((char) => (
                            <button
                                key={char}
                                type="button"
                                onClick={() => onAnswerChange(userAnswer + char)}
                                className="w-8 h-8 rounded-xl bg-purple-50 hover:bg-purple-600 hover:text-white text-purple-800 font-bold text-sm transition border border-purple-200/70 flex items-center justify-center active:scale-95 shadow-xs"
                                title={`Insert ${char}`}
                            >
                                {char}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                        <input
                            type="text"
                            placeholder="Type your conjugation here..."
                            value={userAnswer}
                            onChange={(e) => onAnswerChange(e.target.value)}
                            className="flex-1 px-4 py-3 text-sm rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-300 bg-slate-50"
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs rounded-2xl transition shadow-sm"
                        >
                            Check Answer
                        </button>
                    </div>
                </form>

                {/* Quiz Feedback Banner */}
                {feedback && (
                    <div className={`mt-4 p-4 rounded-2xl border text-xs leading-relaxed ${
                        feedback.isCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
                    }`}>
                        {feedback.isCorrect ? (
                            <div className="flex items-center gap-2">
                                <span className="text-lg">🎉</span>
                                <div>
                                    <strong>Excellent !</strong> Your answer <em>"{feedback.userSubmitted}"</em> is perfectly correct!
                                </div>
                            </div>
                        ) : (
                            <div>
                                <strong>Not quite.</strong> You wrote <em>"{feedback.userSubmitted}"</em>.
                                <br />
                                Correct answer: <strong className="underline">{card.pronoun} {feedback.correctAnswer}</strong>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
