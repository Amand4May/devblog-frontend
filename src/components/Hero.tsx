import { ArrowRight, Users, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="w-full relative overflow-hidden pt-12 pb-20 px-6 flex flex-col items-center text-center">
      
      {/* Luz de fundo difusa */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#ff0055]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center">
        
        {/* Título Principal */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 leading-tight mt-4 text-slate-900 dark:text-white">
          Conhecimento técnico <br />
          para{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff0055] to-[#ff3377]">
            mentes curiosas.
          </span>
        </h1>

        <p className="text-base md:text-xl max-w-2xl mb-8 leading-relaxed text-slate-600 dark:text-slate-400">
          Um espaço dedicado a explorar o futuro do desenvolvimento, hardware e ideias que moldam a próxima geração de produtos.
        </p>

        {/* Botão Principal agora usa o Link do React Router */}
        <div className="mb-14">
          <Link 
            to="/login"
            className="bg-[#ff0055] hover:bg-[#e0004c] text-white px-8 py-3.5 rounded-xl font-bold text-base shadow-[0_0_20px_rgba(255,0,85,0.4)] transition-all flex items-center gap-2 group cursor-pointer"
          >
            Começar a Explorar
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Bloco do Editor de Código */}
        <div className="w-full max-w-3xl relative">
          
          <div className="absolute -left-6 md:-left-18 top-8 backdrop-blur-md border p-4 rounded-xl shadow-2xl hidden sm:flex items-center gap-3 z-20 bg-white/90 border-slate-200 text-slate-900 dark:bg-[#180c10]/90 dark:border-brand-border dark:text-white">
            <div className="p-2.5 rounded-lg bg-[#ff0055]/10 text-[#ff0055]">
              <Users size={20} />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 font-mono">Membros Ativos</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">+1.250 membros</p>
            </div>
          </div>

          <div className="absolute -right-6 md:-right-12 bottom-12 backdrop-blur-md border p-4 rounded-xl shadow-2xl hidden sm:flex items-center gap-3 z-20 bg-white/90 border-slate-200 text-slate-900 dark:bg-[#180c10]/90 dark:border-brand-border dark:text-white">
            <div className="p-2.5 rounded-lg bg-cyan-400/10 text-cyan-400">
              <BookOpen size={20} />
            </div>
            <div className="text-left">
              <p className="text-xs text-slate-400 font-mono">Artigos & Cases</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Publicação Semanal</p>
            </div>
          </div>

          <div className="border rounded-xl overflow-hidden relative z-10 text-left bg-white border-slate-200 dark:bg-[#180c10] dark:border-brand-border shadow-[0_0_50px_rgba(255,0,85,0.15)] dark:shadow-[0_0_60px_rgba(255,0,85,0.25)]">
            <div className="px-4 py-3 border-b flex items-center justify-between bg-slate-100 border-slate-200 dark:bg-[#100508] dark:border-brand-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="text-xs font-mono text-slate-500">painel-admin.tsx</span>
              <div className="w-10"></div>
            </div>

            <div className="p-6 font-mono text-xs md:text-sm overflow-x-auto leading-relaxed dark:text-slate-300">
              <p><span className="text-purple-500 dark:text-purple-400">import</span> &#123; <span className="text-yellow-600 dark:text-yellow-500">Article</span> &#125; <span className="text-purple-500 dark:text-purple-400">from</span> <span className="text-green-600">'@/types'</span>;</p>
              <br />
              <p><span className="text-purple-500 dark:text-purple-400">const</span> <span className="text-cyan-600">draft</span> = &#123;</p>
              <p className="pl-4">title: <span className="text-green-600">'Integrando React e Tailwind'</span>,</p>
              <p className="pl-4">status: <span className="text-[#ff0055]">'in-progress'</span>,</p>
              <p className="pl-4">metrics: &#123; <span className="text-slate-400">/* calculando */</span> &#125;</p>
              <p>&#125;;</p>
              <p className="text-[#ff0055] mt-2 animate-pulse">_</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}