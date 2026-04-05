import { useState } from 'react';

const initialImages = [
  { id: 1, src: "https://picsum.photos/seed/picsumb1/800/1000", alt: "Aurora Boreal", category: "Nature" },
  { id: 2, src: "https://picsum.photos/seed/picsumb2/1000/800", alt: "Skyline Noturna", category: "City" },
  { id: 3, src: "https://picsum.photos/seed/picsumb3/800/800", alt: "Formas Abstratas", category: "Art" },
  { id: 4, src: "https://picsum.photos/seed/picsumb4/1200/800", alt: "Montanhas Nebulosas", category: "Nature" },
  { id: 5, src: "https://picsum.photos/seed/picsumb5/800/600", alt: "Ruas Neon", category: "City" },
  { id: 6, src: "https://picsum.photos/seed/picsumb6/600/800", alt: "Minimalista em Preto e Branco", category: "Art" },
  { id: 7, src: "https://picsum.photos/seed/picsumb7/800/800", alt: "Floresta Profunda", category: "Nature" },
  { id: 8, src: "https://picsum.photos/seed/picsumb8/1000/600", alt: "Metrópole", category: "City" },
  { id: 9, src: "https://picsum.photos/seed/picsumb9/600/1000", alt: "Pintura a Óleo Moderna", category: "Art" },
  { id: 10, src: "https://picsum.photos/seed/picsumb10/1200/900", alt: "Oceano Atlântico", category: "Nature" },
];

function App() {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ['All', 'Nature', 'City', 'Art'];

  const filteredImages = filter === 'All' 
    ? initialImages 
    : initialImages.filter(img => img.category === filter);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 flex flex-col font-sans selection:bg-pink-500/30 selection:text-pink-200">
      <header className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-8 border-b border-slate-800 pb-10">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 drop-shadow-sm">
            Galeria Mosaico
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            Uma exploração visual requintada utilizando o poder do <span className="font-semibold text-indigo-300">CSS Grid</span> e a flexibilidade do <span className="font-semibold text-pink-300">Flexbox</span>.
          </p>
        </div>
        
        <nav className="flex flex-wrap justify-center gap-3 md:gap-4 bg-slate-900/50 p-2 md:p-3 rounded-3xl ring-1 ring-slate-800 backdrop-blur-md">
          {categories.map(cat => (
             <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 md:px-8 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${
                  filter === cat 
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] ring-1 ring-purple-400/50' 
                  : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200 hover:ring-1 hover:ring-slate-700'
                }`}
             >
                {cat}
             </button>
          ))}
        </nav>
      </header>

      <main className="flex-grow w-full max-w-7xl mx-auto">
        {filteredImages.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[280px]">
            {filteredImages.map((img, idx) => (
              <div 
                key={img.id} 
                className={`group relative rounded-3xl overflow-hidden cursor-pointer bg-slate-900 ring-1 ring-slate-800 hover:ring-purple-500/50 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-purple-500/20 transform hover:-translate-y-1
                  ${idx % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''}
                  ${idx % 7 === 0 && idx % 5 !== 0 ? 'row-span-2' : ''}
                `}
                onClick={() => setSelectedImage(img)}
              >
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  loading="lazy"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8">
                  
                  <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <div className="flex items-center gap-3 mb-3 relative z-10">
                      <span className="inline-flex items-center justify-center px-3 py-1 bg-white/10 text-pink-300 text-xs font-bold rounded-full ring-1 ring-white/20 backdrop-blur-md uppercase tracking-wider">
                        {img.category}
                      </span>
                      <div className="h-px bg-gradient-to-r from-pink-500/50 to-transparent flex-grow"></div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white truncate drop-shadow-md">
                      {img.alt}
                    </h3>
                  </div>
                  
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center ring-1 ring-slate-700">
              <svg className="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-slate-400 text-xl font-medium tracking-wide">Nenhuma obra nesta categoria.</p>
          </div>
        )}
      </main>

      <footer className="mt-20 border-t border-slate-800/60 pb-6 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 w-full max-w-7xl mx-auto text-slate-500 text-sm">
        <p className="flex items-center gap-2">
          <span>Desenvolvido com</span>
          <span className="font-semibold text-indigo-400">React</span>
          <span>&</span>
          <span className="font-semibold text-cyan-400">Tailwind CSS</span>
        </p>
        <p className="tracking-wide">© 2026 Galeria Mosaico</p>
      </footer>

      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 bg-slate-950/95 backdrop-blur-xl transition-opacity animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button 
             className="absolute top-6 right-6 lg:top-10 lg:right-10 text-slate-400 hover:text-white transition-colors bg-slate-900/50 hover:bg-slate-800 p-3 rounded-full backdrop-blur-xl ring-1 ring-white/10 z-10 group"
             onClick={() => setSelectedImage(null)}
             aria-label="Fechar"
          >
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-hover:rotate-90 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
             </svg>
          </button>

          <div 
            className="relative w-full max-w-6xl max-h-full flex flex-col lg:flex-row bg-slate-900/80 rounded-3xl sm:rounded-[3rem] overflow-hidden ring-1 ring-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-500 ease-out"
            onClick={(e) => e.stopPropagation()}
          >
            
            <div className="w-full lg:w-2/3 lg:min-h-[70vh] flex items-center justify-center bg-slate-950/50 p-2 sm:p-4">
              <img 
                src={selectedImage.src} 
                alt={selectedImage.alt} 
                className="w-full h-auto max-h-[60vh] lg:max-h-[85vh] object-contain rounded-2xl sm:rounded-[2rem] shadow-2xl"
              />
            </div>
            
            <div className="w-full lg:w-1/3 flex flex-col justify-center p-8 lg:p-12 border-t lg:border-t-0 lg:border-l border-slate-800/60 bg-gradient-to-b from-slate-900 to-slate-950">
              <span className="inline-flex max-w-max px-4 py-1.5 mb-6 bg-indigo-500/10 text-indigo-400 text-sm font-bold uppercase tracking-widest rounded-full ring-1 ring-indigo-500/20 shadow-inner">
                {selectedImage.category}
              </span>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                {selectedImage.alt}
              </h2>
              
              <p className="text-slate-400 mb-8 leading-relaxed font-light text-lg">
                Esta obra captura a essência da categoria {selectedImage.category}, demonstrando o poder de um layout dinâmico responsivo e da estética visual.
              </p>

              <div className="mt-auto pt-8 border-t border-slate-800/60 flex items-center justify-between">
                <span className="text-slate-500 font-medium">ID da Obra: #{selectedImage.id.toString().padStart(3, '0')}</span>
                <span className="text-slate-600 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span>Alta Resol.</span>
                </span>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;
