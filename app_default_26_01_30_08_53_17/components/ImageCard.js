import Image from 'next/image';
import { Download, ExternalLink, Share2 } from 'lucide-react';

export default function ImageCard({ image, onShare }) {
  const handleDownload = async () => {
    try {
      const response = await fetch(image.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `ai-gen-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Download failed', err);
    }
  };

  return (
    <div className="group relative glass-morphism rounded-3xl overflow-hidden transition-transform hover:scale-[1.02]">
      <div className="relative aspect-square">
        <Image
          src={image.url}
          alt={image.prompt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
          <p className="text-sm line-clamp-3 mb-4 text-white/90 italic font-light">
            "{image.prompt}"
          </p>
          
          <div className="flex gap-2">
            <button 
              onClick={handleDownload}
              className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md"
              title="Download"
            >
              <Download className="w-5 h-5" />
            </button>
            <button 
              onClick={() => window.open(image.url, '_blank')}
              className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md"
              title="Open Original"
            >
              <ExternalLink className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onShare(image)}
              className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-md"
              title="Share"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      <div className="p-4 border-t border-white/5">
        <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold">Generated AI Art</span>
        <p className="text-xs text-white/40 mt-1 truncate">{new Date(image.timestamp).toLocaleDateString()}</p>
      </div>
    </div>
  );
}
