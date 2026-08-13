export default function CardNavigation({ cardIndex, totalCards, onPrev, onNext }) {
    return (
        <div className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
            <button
                onClick={onPrev}
                disabled={cardIndex === 0}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-semibold text-xs rounded-xl transition"
            >
                ← Previous
            </button>

            <span className="text-xs text-slate-500 font-semibold">
                Card {cardIndex + 1} of {totalCards}
            </span>

            <button
                onClick={onNext}
                className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-xs rounded-xl transition shadow-sm"
            >
                {cardIndex === totalCards - 1 ? 'New Deck ✨' : 'Next Card →'}
            </button>
        </div>
    );
}
