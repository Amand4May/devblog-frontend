export function Newsletter() {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-16">
      <div className="bg-brand-card border border-brand-border rounded-xl p-8 md:p-12 flex flex-col items-center text-center">
        
        {/* Ícone de Carta (SVG puro) */}
        <div className="mb-6 text-stone-400">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-white mb-3">Newsletter Semanal</h2>
        <p className="text-stone-400 mb-8 max-w-md">
          Receba os melhores artigos de tecnologia diretamente no seu e-mail. Sem spam, apenas conteúdo de qualidade.
        </p>

        <form className="flex flex-col sm:flex-row gap-3 w-full max-w-md" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="email@exemplo.com" 
            className="flex-1 bg-brand-bg border border-brand-border rounded-md px-4 py-3 text-white focus:outline-none focus:border-rose-500 transition-colors placeholder:text-stone-600"
            required
          />
          <button 
            type="submit" 
            className="bg-rose-500 hover:bg-rose-400 text-stone-950 font-semibold py-3 px-6 rounded-md transition-colors"
          >
            Inscrever
          </button>
        </form>
        
        <span className="text-stone-600 text-xs mt-4">
          Você pode cancelar a inscrição a qualquer momento.
        </span>
      </div>
    </section>
  );
}