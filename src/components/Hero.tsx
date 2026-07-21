export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center pt-24 pb-12 px-6 max-w-5xl mx-auto">
      
      {/* Título Principal estilo Linear */}
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight leading-tight max-w-3xl">
        O sistema de publicações para <span className="text-rose-400">mentes curiosas.</span>
      </h1>
      
      <p className="text-stone-400 text-lg mb-10 max-w-2xl">
        Um espaço dedicado a explorar o futuro do desenvolvimento, hardware e ideias que moldam a próxima geração de produtos.
      </p>

      {/* A "Tela de Demonstração" (Mockup Window) */}
      <div className="w-full mt-8 relative group">
        
        {/* Efeito de brilho de fundo (Glow) */}
        <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        
        {/* Janela do App */}
        <div className="relative bg-brand-bg border border-brand-border rounded-xl overflow-hidden shadow-2xl flex flex-col h-80 md:h-96 text-left">
          
          {/* Barra de Título (Estilo macOS) */}
          <div className="bg-brand-card border-b border-brand-border h-10 flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-stone-700 hover:bg-red-500 transition-colors"></div>
            <div className="w-3 h-3 rounded-full bg-stone-700 hover:bg-yellow-500 transition-colors"></div>
            <div className="w-3 h-3 rounded-full bg-stone-700 hover:bg-green-500 transition-colors"></div>
            <div className="mx-auto text-xs font-mono text-stone-500 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
              painel-admin.tsx
            </div>
          </div>

          {/* Conteúdo da Demonstração */}
          <div className="flex-1 p-6 font-mono text-sm text-stone-300 overflow-hidden flex flex-col gap-2">
            <p><span className="text-purple-400">import</span> &#123; <span className="text-yellow-200">Article</span> &#125; <span className="text-purple-400">from</span> <span className="text-green-300">'@/types'</span>;</p>
            <p className="mt-4"><span className="text-purple-400">const</span> <span className="text-blue-400">draft</span> = &#123;</p>
            <p className="ml-4">title: <span className="text-green-300">'Integrando React e Tailwind'</span>,</p>
            <p className="ml-4">status: <span className="text-rose-400">'in-progress'</span>,</p>
            <p className="ml-4">metrics: &#123; <span className="text-stone-500">/* calculando */</span> &#125;</p>
            <p>&#125;;</p>
            
            {/* Cursor piscando animado */}
            <p className="mt-2 text-rose-400 animate-pulse">_</p>
          </div>
          
        </div>
      </div>
      
    </section>
  );
}