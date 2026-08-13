export default function CustomVerbForm({ value, onChange, onSubmit, isGenerating }) {
    return (
        <form onSubmit={onSubmit} className="flex flex-col gap-2 bg-pastel-cream p-3 rounded-2xl border border-amber-100/80">
            <label className="text-xs font-semibold text-amber-800 uppercase tracking-wider flex items-center justify-between">
                <span>✨ Practice Any Verb (AI)</span>
                <span className="text-[10px] text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded-md">Live Gemini</span>
            </label>
            <div className="flex gap-1.5">
                <input
                    type="text"
                    placeholder="e.g. sourdre, gésir, faire..."
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-amber-200 focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white"
                />
                <button
                    type="submit"
                    disabled={isGenerating || !value.trim()}
                    className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs font-semibold rounded-xl transition shadow-sm flex items-center justify-center"
                >
                    {isGenerating ? '...' : 'Go'}
                </button>
            </div>
        </form>
    );
}
