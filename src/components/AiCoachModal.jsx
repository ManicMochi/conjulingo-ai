export default function AiCoachModal({ modalState, onClose }) {
    if (!modalState.isOpen) return null;

    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-xl border border-slate-100 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                        <span className="text-lg">✨</span>
                        <h3 className="text-base font-bold font-serif text-slate-800">AI Grammar Coach: {modalState.verb}</h3>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-lg font-bold">
                        ✕
                    </button>
                </div>

                {modalState.loading ? (
                    <div className="py-8 text-center flex flex-col items-center justify-center gap-2">
                        <div className="w-8 h-8 border-3 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                        <p className="text-xs text-slate-500 font-medium">Analyzing stem changes and exam tips...</p>
                    </div>
                ) : (
                    <div className="text-xs text-slate-700 space-y-3 leading-relaxed whitespace-pre-line bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
                        {modalState.content}
                    </div>
                )}

                <button
                    onClick={onClose}
                    className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl transition"
                >
                    Got it!
                </button>
            </div>
        </div>
    );
}
