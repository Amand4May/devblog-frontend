import React from 'react';

interface NewsletterProps {
  darkMode: boolean;
}

export function Newsletter({ darkMode }: NewsletterProps) {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-16">
      <div className={`border rounded-xl p-8 md:p-12 flex flex-col items-center text-center transition-colors shadow-xl ${
        darkMode ? 'bg-brand-card border-brand-border text-white' : 'bg-white border-slate-200 text-slate-900 shadow-slate-200'
      }`}>
        
        {/* Ícone de Carta (SVG puro) */}
        <div className="mb-6 text-[#ff0055]">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
          </svg>
        </div>

        <h2 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Newsletter Semanal</h2>
        <p className={`mb-8 max-w-md text-sm md:text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Receba os melhores artigos de tecnologia diretamente no seu e-mail. Sem spam, apenas conteúdo de qualidade.
        </p>

        <form className="flex flex-col sm:flex-row gap-3 w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="email@exemplo.com" 
            className={`flex-1 border rounded-md px-4 py-3 focus:outline-none focus:border-[#ff0055] transition-colors text-sm ${
              darkMode ? 'bg-brand-bg border-brand-border text-white placeholder:text-slate-600' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder:text-slate-400'
            }`}
            required
          />
          <button 
            type="submit" 
            className="bg-[#ff0055] hover:bg-[#ff3377] text-white font-semibold py-3 px-6 rounded-md transition-colors shadow-[0_0_10px_rgba(255,0,85,0.4)] cursor-pointer"
          >
            Inscrever
          </button>
        </form>
        
        <span className={`text-xs mt-4 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
          Você pode cancelar a inscrição a qualquer momento.
        </span>

      </div>
    </section>
  );
}