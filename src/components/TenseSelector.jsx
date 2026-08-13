import { TENSES } from '../data/tenses.js';

const GROUPS = [
    { category: 'indicative_simple', label: 'Indicative Simple' },
    { category: 'indicative_compound', label: 'Compound & Periphrastic' },
    { category: 'moods', label: 'Moods & Imperative' }
];

function TenseButton({ tense, isSelected, onSelect }) {
    return (
        <button
            onClick={() => onSelect(tense)}
            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition flex items-center justify-between ${
                isSelected
                    ? 'bg-purple-600 text-white shadow-sm shadow-purple-200'
                    : 'text-slate-600 hover:bg-slate-100'
            }`}
        >
            <span>{tense.name}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                isSelected ? 'bg-purple-500 text-white border-purple-400' : tense.badgeColor
            }`}>
                {tense.tag}
            </span>
        </button>
    );
}

export default function TenseSelector({ selectedTense, onSelect }) {
    return (
        <div className="flex flex-col gap-3 flex-grow overflow-y-auto max-h-[460px] pr-1">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Select French Tense ({TENSES.length})</label>

            {GROUPS.map((group) => (
                <div key={group.category} className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">{group.label}</span>
                    {TENSES.filter((t) => t.category === group.category).map((tense) => (
                        <TenseButton
                            key={tense.id}
                            tense={tense}
                            isSelected={selectedTense.id === tense.id}
                            onSelect={onSelect}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}
