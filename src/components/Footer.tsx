import React from 'react';
import { Logo } from './Logo';

interface FooterProps {
  darkMode: boolean;
}

export function Footer({ darkMode }: FooterProps) {
  return (
    <footer className={`w-full border-t relative overflow-hidden py-16 px-6 mt-20 transition-colors ${
      darkMode ? 'bg-brand-card border-brand-border text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
    }`}>
      
      {/* Símbolo da Logo Gigante no Fundo */}
      <div className={`absolute right-[-20px] bottom-[-40px] select-none pointer-events-none z-0 transition-colors ${
        darkMode ? 'text-brand-500/5' : 'text-slate-900/5'
      }`}>
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 90 50" 
          className="w-[300px] md:w-[450px] h-auto" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="6" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M 20 12 L 5 25 L 20 38" />
          <path d="M 38 46 L 50 4" />
          <path d="M 68 12 L 83 25 L 68 38" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Coluna 1 */}
        <div>
          <div className="mb-4">
            <Logo darkMode={darkMode} />
          </div>
          <p className={`text-sm leading-relaxed max-w-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Plataforma de compartilhamento de conhecimento em engenharia, desenvolvimento web e hardware.
          </p>
        </div>

        {/* Coluna 2 */}
        <div>
          <h4 className={`font-bold text-sm uppercase tracking-wider mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Navegação</h4>
          <ul className={`space-y-2 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <li><a href="#" className="hover:text-[#ff0055] transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-[#ff0055] transition-colors">Artigos</a></li>
            <li><a href="#" className="hover:text-[#ff0055] transition-colors">Destaques</a></li>
          </ul>
        </div>

        {/* Coluna 3 */}
        <div>
          <h4 className={`font-bold text-sm uppercase tracking-wider mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Área do Membro</h4>
          <p className={`text-sm mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Entre ou cadastre-se para interagir com a comunidade.</p>
          <button className="w-full bg-[#ff0055] hover:bg-[#e0004c] text-white py-2.5 rounded-lg font-bold text-sm transition-colors shadow-[0_0_10px_rgba(255,0,85,0.4)] cursor-pointer">
            Acessar Conta
          </button>
        </div>

      </div>

      {/* Rodapé inferior */}
      <div className={`max-w-7xl mx-auto relative z-10 border-t mt-12 pt-6 text-center text-xs font-mono ${
        darkMode ? 'border-brand-border text-slate-500' : 'border-slate-200 text-slate-500'
      }`}>
        &copy; {new Date().getFullYear()} DevBlog. Todos os direitos reservados.
      </div>
    </footer>
  );
}