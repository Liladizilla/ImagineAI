import { useState, useEffect } from 'react';
import Head from 'next/head';
import Header from '../components/Header';
import ImageCard from '../components/ImageCard';
import { ImageOff } from 'lucide-react';

export default function Gallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('ai-gallery') || '[]');
    setImages(history);
  }, []);

  const handleClear = () => {
    if (confirm('Are you sure you want to clear your gallery?')) {
      localStorage.removeItem('ai-gallery');
      setImages([]);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <Head>
        <title>Gallery | IMAGINE AI</title>
      </Head>

      <Header />

      <main className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">My <span className="gradient-text">Gallery</span></h1>
            <p className="text-white/40">Persistent history of your AI creations.</p>
          </div>
          {images.length > 0 && (
            <button 
              onClick={handleClear}
              className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors uppercase tracking-widest"
            >
              Clear History
            </button>
          )}
        </div>

        {images.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-40 text-white/20">
            <ImageOff className="w-16 h-16 mb-4" />
            <p className="text-xl">Your gallery is empty</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((img) => (
              <ImageCard 
                key={img.id} 
                image={img} 
                onShare={() => alert('Shared!')}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
