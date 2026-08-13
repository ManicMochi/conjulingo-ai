import Flashcard from './Flashcard.jsx';
import QuizMode from './QuizMode.jsx';
import CardNavigation from './CardNavigation.jsx';

export default function PracticePanel({
    tense,
    practiceMode,
    onSetPracticeMode,
    score,
    apiError,
    onRetry,
    isLoadingCards,
    cards,
    cardIndex,
    currentCard,
    isFlipped,
    onFlipCard,
    onAskAiCoach,
    userAnswer,
    onAnswerChange,
    onQuizSubmit,
    quizFeedback,
    onPrevCard,
    onNextCard
}) {
    return (
        <div className="flex flex-col gap-4">
            {/* Mode Toggle Bar */}
            <div className="flex items-center justify-between bg-white rounded-2xl p-3 shadow-sm border border-slate-100">
                <div className="flex gap-2">
                    <button
                        onClick={() => onSetPracticeMode('cards')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                            practiceMode === 'cards' ? 'bg-purple-100 text-purple-800 border border-purple-200' : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        🎴 Interactive Flashcards
                    </button>
                    <button
                        onClick={() => onSetPracticeMode('quiz')}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                            practiceMode === 'quiz' ? 'bg-purple-100 text-purple-800 border border-purple-200' : 'text-slate-500 hover:text-slate-800'
                        }`}
                    >
                        ✏️ Exam Typing Quiz
                    </button>
                </div>

                {practiceMode === 'quiz' && (
                    <div className="text-xs font-semibold text-slate-600 bg-slate-50 px-3 py-1 rounded-xl border border-slate-200">
                        Score: <span className="text-purple-600 font-bold">{score.correct}</span> / {score.total}
                    </div>
                )}
            </div>

            {apiError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl text-xs flex items-center justify-between">
                    <span>{apiError}</span>
                    <button onClick={onRetry} className="px-3 py-1 bg-rose-600 text-white font-semibold rounded-lg">Retry</button>
                </div>
            )}

            {isLoadingCards ? (
                <div className="bg-white rounded-3xl min-h-[380px] p-8 shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3">
                    <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                    <p className="text-xs font-semibold text-slate-500">Generating fresh AI practice cards for {tense.name}...</p>
                </div>
            ) : currentCard ? (
                <div className="flex flex-col gap-4">
                    {practiceMode === 'cards' ? (
                        <Flashcard
                            card={currentCard}
                            tense={tense}
                            isFlipped={isFlipped}
                            onFlip={onFlipCard}
                            onAskAiCoach={onAskAiCoach}
                        />
                    ) : (
                        <QuizMode
                            card={currentCard}
                            userAnswer={userAnswer}
                            onAnswerChange={onAnswerChange}
                            onSubmit={onQuizSubmit}
                            feedback={quizFeedback}
                        />
                    )}

                    <CardNavigation
                        cardIndex={cardIndex}
                        totalCards={cards.length}
                        onPrev={onPrevCard}
                        onNext={onNextCard}
                    />
                </div>
            ) : null}
        </div>
    );
}
