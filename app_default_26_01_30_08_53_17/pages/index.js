import { useState, useEffect } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import PromptInput from '../components/PromptInput';
import ImageCard from '../components/ImageCard';
import { ImageIcon, AlertCircle } from 'lucide-react';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [enhancing, setEnhancing] = useState(false);
  const [error, setError] = useState(null);
  const [generatedImage, setGeneratedImage] = useState(null);

  const enhancePrompt = async (originalPrompt) => {
    setEnhancing(true);
    setError(null);
    try {
      const res = await fetch('/api/enhance-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: originalPrompt }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      return data.enhancedPrompt;
    } catch (err) {
      setError('Failed to refine prompt. ' + err.message);
      return null;
    } finally {
      setEnhancing(false);
    }
  };

  const generateImage = async (prompt) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const newImage = {
        url: data.imageUrl,
        prompt: prompt,
        timestamp: new Date().getTime(),
        id: Math.random().toString(36).substring(7)
      };

      setGeneratedImage(newImage);

      // Save to local storage for gallery
      const history = JSON.parse(localStorage.getItem('ai-gallery') || '[]');
      localStorage.setItem('ai-gallery', JSON.stringify([newImage, ...history]));
      
    } catch (err) {
      setError('Generation failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <Head>
        <title>IMAGINE AI | Next-Gen Image Generation</title>
        <meta name="description" content="AI Image generator built with OpenAI and Next.js" />
      </Head>

      <Header />

      <main className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter">
            IMAGINE <span className="gradient-text">ANYTHING.</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-light">
            The power of GPT-4 Prompt Engineering mixed with DALL-E 3 high-fidelity imagery. 
            Create professional digital art in seconds.
          </p>
        </div>

        <PromptInput 
          onGenerate={generateImage} 
          onEnhance={enhancePrompt} 
          loading={loading}
          enhancing={enhancing}
        />

        {error && (
          <div className="mt-8 flex items-center gap-2 text-red-400 bg-red-400/10 px-4 py-2 rounded-lg border border-red-400/20">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <section className="width-full mt-16 flex flex-col items-center">
          {loading ? (
            <div className="flex flex-col items-center gap-4 py-20">
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <p className="text-indigo-400 font-medium animate-pulse">DALL-E 3 is painting your vision...</p>
            </div>
          ) : generatedImage ? (
            <div className="w-full max-w-xl animate-in zoom-in-95 duration-500">
               <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4 text-center">Your Result</h2>
               <ImageCard 
                image={generatedImage} 
                onShare={() => alert('Sharing functionality ready! URL copied to clipboard.')}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center text-white/20 py-20 pointer-events-none">
              <ImageIcon className="w-20 h-20 mb-4 opacity-10" />
              <p className="text-xl font-medium">Ready to visualize your imagination</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
