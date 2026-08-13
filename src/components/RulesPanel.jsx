export default function RulesPanel({ tense }) {
    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col gap-6">
            <div>
                <h3 className="text-lg font-bold font-serif text-slate-800 mb-2">Conjugation Rule Summary</h3>
                <p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-100 leading-relaxed">
                    {tense.ruleSummary}
                </p>
            </div>

            {/* Usage & Exam Differentiator Box */}
            <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-800 mb-2 flex items-center gap-1.5">
                    <span>🎯 Exam Usage & Differentiator Guide</span>
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line font-medium">
                    {tense.usage}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-purple-50/60 border border-purple-100 rounded-2xl p-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-800 block mb-1">Standard Formula</span>
                    <code className="text-sm font-semibold text-purple-900 bg-purple-100/80 px-2.5 py-1 rounded-lg inline-block">
                        {tense.formula}
                    </code>
                </div>
                <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">Pro Tip</span>
                    <p className="text-xs text-amber-900 font-medium leading-relaxed">
                        {tense.tip}
                    </p>
                </div>
            </div>

            {/* Tense Endings Breakdown */}
            <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Tense Endings Reference</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {Object.entries(tense.endings).map(([key, value]) => (
                        <div key={key} className="bg-pastel-cream p-3 rounded-2xl border border-slate-200/60">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                                {key.toUpperCase()} Group
                            </span>
                            <span className="text-xs font-mono font-bold text-purple-700 bg-white px-2 py-1 rounded-lg border border-slate-100 block text-center">
                                {value}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
