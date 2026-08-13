import { CATEGORIES } from '../data/categories.js';

export default function CategoryFilter({ selectedCategory, onChange }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Exam Topic Category</label>
            <select
                value={selectedCategory}
                onChange={(e) => onChange(e.target.value)}
                className="w-full text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-300"
            >
                {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
            </select>
        </div>
    );
}
