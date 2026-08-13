import CustomVerbForm from './CustomVerbForm.jsx';
import CategoryFilter from './CategoryFilter.jsx';
import TenseSelector from './TenseSelector.jsx';

export default function Sidebar({
    selectedTense,
    onSelectTense,
    selectedCategory,
    onSelectCategory,
    customVerbInput,
    onCustomVerbChange,
    onCustomVerbSubmit,
    isGeneratingCustom,
    sessionVerbCount,
    onResetVerbMemory
}) {
    return (
        <aside className="w-full md:w-80 flex-shrink-0 bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex flex-col gap-5">
            {/* Header Branding */}
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-400 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-purple-200">
                    🇫🇷
                </div>
                <div>
                    <h1 className="text-xl font-bold font-serif text-slate-800 tracking-tight">ConjuLingo AI</h1>
                    <p className="text-xs text-slate-500 font-medium">College Exemption Exam Prep • Master All 15 French Tenses</p>
                </div>
            </div>

            <CustomVerbForm
                value={customVerbInput}
                onChange={onCustomVerbChange}
                onSubmit={onCustomVerbSubmit}
                isGenerating={isGeneratingCustom}
            />

            <CategoryFilter selectedCategory={selectedCategory} onChange={onSelectCategory} />

            <TenseSelector selectedTense={selectedTense} onSelect={onSelectTense} />

            {/* Session Verb Counter & Reset Controls */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="font-medium flex items-center gap-1.5">
                    <span>📚 Verbs in Memory:</span>
                    <strong className="text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100 font-bold">{sessionVerbCount}</strong>
                </span>
                {sessionVerbCount > 0 && (
                    <button
                        onClick={onResetVerbMemory}
                        className="text-[11px] font-semibold text-rose-500 hover:text-rose-700 hover:bg-rose-50 px-2 py-1 rounded-lg transition"
                        title="Clear exclusion history to allow previously tested verbs to appear again"
                    >
                        Reset Memory
                    </button>
                )}
            </div>
        </aside>
    );
}
