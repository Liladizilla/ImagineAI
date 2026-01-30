import { useState } from 'react';
import { Sparkles, Wand2, ArrowRight } from 'lucide-react';

export default function PromptInput({ onGenerate, onEnhance, loading, enhancing }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      onGenerate(input);
    }
  };

  const handleEnhance = async () => {
    if (input.trim() && !enhancing) {
      const enhanced = await onEnhance(input);
      if (enhanced) setInput(enhanced);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe what you want to see..."
          className="w-full h-32 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all resize-none text-lg"
          disabled={loading}
        />
        
        <div className="absolute right-4 bottom-4 flex gap-2">
          <button
            type="button"
            onClick={handleEnhance}
            disabled={enhancing || loading || !input.trim()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium disabled:opacity-50"
          >
            {enhancing ? (
              <span className="flex items-center gap-2">
                <Wand2 className="w-4 h-4 animate-spin text-indigo-400" />
                Refining...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                Enhance Prompt
              </span>
            )}
          </button>

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="flex items-center gap-2 px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-all text-sm font-bold disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <span className="flex items-center gap-2">
                Generate <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </button>
        </div>
      </form>
      <p className="mt-3 text-xs text-center text-white/40">
        Tip: Use the Enhance Prompt button to turn simple ideas into masterpieces with GPT-4.
      </p>
    </div>
  );
}
