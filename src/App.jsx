import { useState, useEffect } from 'react';
import { TENSES } from './data/tenses.js';
import { fetchGeminiConjugations, fetchAiCoachExplanation } from './utils/geminiApi.js';
import Sidebar from './components/Sidebar.jsx';
import RulesPanel from './components/RulesPanel.jsx';
import PracticePanel from './components/PracticePanel.jsx';
import AiCoachModal from './components/AiCoachModal.jsx';

export default function App() {
    // Selected tense state
    const [selectedTense, setSelectedTense] = useState(TENSES[0]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [activeTab, setActiveTab] = useState('practice'); // 'rules', 'practice'

    // Practice deck & state
    const [cards, setCards] = useState([]);
    const [cardIndex, setCardIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isLoadingCards, setIsLoadingCards] = useState(false);
    const [apiError, setApiError] = useState(null);

    // User session verb tracking memory
    const [sessionVerbs, setSessionVerbs] = useState([]);

    // Quiz / Typing Mode state
    const [practiceMode, setPracticeMode] = useState('cards'); // 'cards' | 'quiz'
    const [userAnswer, setUserAnswer] = useState('');
    const [quizFeedback, setQuizFeedback] = useState(null); // { isCorrect, message }
    const [score, setScore] = useState({ correct: 0, total: 0 });

    // Custom verb generator input
    const [customVerbInput, setCustomVerbInput] = useState('');
    const [isGeneratingCustom, setIsGeneratingCustom] = useState(false);

    // AI Coach explainer modal state
    const [aiCoachModal, setAiCoachModal] = useState({ isOpen: false, loading: false, content: null, verb: '' });

    // Speech synthesis voice preloading
    useEffect(() => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.getVoices();
            window.speechSynthesis.onvoiceschanged = () => {
                window.speechSynthesis.getVoices();
            };
        }
    }, []);

    // Fetch new card batch whenever selected tense or category changes
    useEffect(() => {
        loadCardsForCurrentSelection();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedTense.id, selectedCategory]);

    const loadCardsForCurrentSelection = async (overrideVerb = null) => {
        setIsLoadingCards(true);
        setApiError(null);
        setIsFlipped(false);
        setCardIndex(0);
        setUserAnswer('');
        setQuizFeedback(null);

        try {
            const targetTopic = overrideVerb || selectedCategory;
            const fetchedCards = await fetchGeminiConjugations(
                selectedTense.name,
                targetTopic,
                6,
                sessionVerbs
            );

            if (fetchedCards && fetchedCards.length > 0) {
                setCards(fetchedCards);
                // Track newly loaded verbs into session memory
                const newVerbs = fetchedCards.map((c) => c.verb.toLowerCase());
                setSessionVerbs((prev) => Array.from(new Set([...prev, ...newVerbs])));
            } else {
                throw new Error('Could not fetch cards.');
            }
        } catch (err) {
            console.error('Error fetching conjugation cards:', err);
            setApiError('Unable to load AI practice cards. Please check your network connection and try again.');
        } finally {
            setIsLoadingCards(false);
        }
    };

    const handleNextCard = () => {
        if (cardIndex < cards.length - 1) {
            if (isFlipped) {
                // Flip back first to avoid spoiling the answer before transitioning
                setIsFlipped(false);
                setTimeout(() => {
                    setCardIndex((prev) => prev + 1);
                    setUserAnswer('');
                    setQuizFeedback(null);
                }, 250);
            } else {
                setCardIndex((prev) => prev + 1);
                setUserAnswer('');
                setQuizFeedback(null);
            }
        } else {
            // Refetch new batch seamlessly when reaching end of deck
            loadCardsForCurrentSelection();
        }
    };

    const handlePrevCard = () => {
        if (cardIndex > 0) {
            if (isFlipped) {
                setIsFlipped(false);
                setTimeout(() => {
                    setCardIndex((prev) => prev - 1);
                    setUserAnswer('');
                    setQuizFeedback(null);
                }, 250);
            } else {
                setCardIndex((prev) => prev - 1);
                setUserAnswer('');
                setQuizFeedback(null);
            }
        }
    };

    const handleQuizSubmit = (e) => {
        e.preventDefault();
        if (!cards[cardIndex] || !userAnswer.trim()) return;

        const currentCard = cards[cardIndex];
        const cleanUser = userAnswer.trim().toLowerCase();
        const cleanAnswer = currentCard.answer.trim().toLowerCase();

        const isCorrect = cleanUser === cleanAnswer;
        setQuizFeedback({
            isCorrect,
            userSubmitted: userAnswer,
            correctAnswer: currentCard.answer
        });

        setScore((prev) => ({
            correct: prev.correct + (isCorrect ? 1 : 0),
            total: prev.total + 1
        }));
    };

    const handleCustomVerbSubmit = async (e) => {
        e.preventDefault();
        if (!customVerbInput.trim()) return;

        const verbToSearch = customVerbInput.trim().toLowerCase();
        setIsGeneratingCustom(true);
        await loadCardsForCurrentSelection(verbToSearch);
        setIsGeneratingCustom(false);
        setCustomVerbInput('');
    };

    const handleResetVerbMemory = () => {
        setSessionVerbs([]);
        loadCardsForCurrentSelection();
    };

    const handleAskAiCoach = async (card) => {
        setAiCoachModal({ isOpen: true, loading: true, content: null, verb: card.verb });

        try {
            const text = await fetchAiCoachExplanation(card, selectedTense.name);
            setAiCoachModal((prev) => ({ ...prev, loading: false, content: text }));
        } catch (err) {
            setAiCoachModal((prev) => ({ ...prev, loading: false, content: 'Could not retrieve AI Coach breakdown.' }));
        }
    };

    const currentCard = cards[cardIndex];

    return (
        <div className="min-h-screen flex flex-col md:flex-row max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
            <Sidebar
                selectedTense={selectedTense}
                onSelectTense={setSelectedTense}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                customVerbInput={customVerbInput}
                onCustomVerbChange={setCustomVerbInput}
                onCustomVerbSubmit={handleCustomVerbSubmit}
                isGeneratingCustom={isGeneratingCustom}
                sessionVerbCount={sessionVerbs.length}
                onResetVerbMemory={handleResetVerbMemory}
            />

            <main className="flex-1 flex flex-col gap-5">
                {/* Tab Switcher & Tense Header */}
                <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${selectedTense.badgeColor}`}>
                                {selectedTense.tag}
                            </span>
                            <span className="text-xs text-slate-400 font-medium">College Exam Module</span>
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-slate-800 mt-1">{selectedTense.name}</h2>
                    </div>

                    <div className="flex bg-slate-100 p-1 rounded-2xl gap-1 self-stretch sm:self-auto">
                        <button
                            onClick={() => setActiveTab('rules')}
                            className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-semibold transition ${
                                activeTab === 'rules' ? 'bg-white text-purple-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            📖 Step 1: Normal Rules
                        </button>
                        <button
                            onClick={() => setActiveTab('practice')}
                            className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-semibold transition ${
                                activeTab === 'practice' ? 'bg-white text-purple-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            ⚡ Step 2: Practice Cards
                        </button>
                    </div>
                </div>

                {activeTab === 'rules' && <RulesPanel tense={selectedTense} />}

                {activeTab === 'practice' && (
                    <PracticePanel
                        tense={selectedTense}
                        practiceMode={practiceMode}
                        onSetPracticeMode={setPracticeMode}
                        score={score}
                        apiError={apiError}
                        onRetry={() => loadCardsForCurrentSelection()}
                        isLoadingCards={isLoadingCards}
                        cards={cards}
                        cardIndex={cardIndex}
                        currentCard={currentCard}
                        isFlipped={isFlipped}
                        onFlipCard={() => setIsFlipped(!isFlipped)}
                        onAskAiCoach={handleAskAiCoach}
                        userAnswer={userAnswer}
                        onAnswerChange={setUserAnswer}
                        onQuizSubmit={handleQuizSubmit}
                        quizFeedback={quizFeedback}
                        onPrevCard={handlePrevCard}
                        onNextCard={handleNextCard}
                    />
                )}
            </main>

            <AiCoachModal
                modalState={aiCoachModal}
                onClose={() => setAiCoachModal({ ...aiCoachModal, isOpen: false })}
            />
        </div>
    );
}
