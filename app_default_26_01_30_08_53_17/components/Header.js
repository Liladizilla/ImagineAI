import Link from 'next/link';
import { Palette, Layers } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 glass-morphism border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Palette className="w-8 h-8 text-indigo-500" />
          <span className="text-xl font-bold tracking-tighter">IMAGINE<span className="text-indigo-500">AI</span></span>
        </Link>
        
        <nav className="flex gap-8">
          <Link href="/" className="text-sm font-medium hover:text-indigo-400 transition-colors">Generator</Link>
          <Link href="/gallery" className="text-sm font-medium hover:text-indigo-400 transition-colors flex items-center gap-1">
            <Layers className="w-4 h-4" />
            Gallery
          </Link>
        </nav>
      </div>
    </header>
  );
}
