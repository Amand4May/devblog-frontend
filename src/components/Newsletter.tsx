import { Mail } from 'lucide-react';

export function Newsletter() {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-16">
      <div className="border-2 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden transition-colors shadow-2xl bg-white border-slate-200 dark:bg-brand-card dark:border-brand-border dark:shadow-none">
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-[#ff0055]/20 blur-[80px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 bg-[#ff0055]/10 text-[#ff0055] rounded-2xl flex items-center justify-center mb-6">
            <Mail size={24} />
          </div>
          
          <h3 className="text-2xl md:text-3xl font-black mb-4 tracking-tight text-slate-900 dark:text-white">Newsletter Semanal</h3>
          <p className="text-sm md:text-base mb-8 max-w-md mx-auto text-slate-600 dark:text-slate-400">
            Receba os melhores artigos de tecnologia diretamente no seu e-mail. Sem spam, apenas conteúdo de qualidade.
          </p>

          <form className="w-full max-w-md flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="email@exemplo.com" 
              className="flex-1 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 dark:bg-brand-bg dark:border-brand-border dark:text-white dark:placeholder-slate-600"
              required
            />
            <button 
              type="submit"
              className="bg-[#ff0055] hover:bg-[#e0004c] text-white font-bold py-3 px-6 rounded-xl shadow-[0_0_15px_rgba(255,0,85,0.4)] transition-all cursor-pointer whitespace-nowrap"
            >
              Inscrever
            </button>
          </form>
          <p className="text-xs mt-4 font-mono text-slate-500 dark:text-slate-500">
            Você pode cancelar a inscrição a qualquer momento.
          </p>
        </div>
      </div>
    </section>
  );
}