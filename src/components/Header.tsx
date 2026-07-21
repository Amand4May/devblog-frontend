import React from 'react';
import { Logo } from './Logo';
import { Sun, Moon, User, LogIn } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  currentTab: string;
  setCurrentTab: (tab: 'home' | 'articles' | 'login' | 'register') => void;
}

export function Header({ darkMode, setDarkMode, currentTab, setCurrentTab }: HeaderProps) {
  return (
    <header className={`w-full border-b sticky top-0 z-50 backdrop-blur-md transition-colors ${
      darkMode ? 'bg-[#0f0709]/80 border-brand-border' : 'bg-white/80 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo passando o darkMode para alternar o texto entre branco e preto */}
        <div onClick={() => setCurrentTab('home')} className="cursor-pointer">
          <Logo darkMode={darkMode} />
        </div>

        {/* Navegação */}
        <nav className="flex items-center gap-6">
          <button 
            onClick={() => setCurrentTab('home')}
            className={`font-medium transition-colors cursor-pointer ${
              currentTab === 'home' 
                ? 'text-[#ff0055]' 
                : darkMode ? 'text-white hover:text-[#ff0055]' : 'text-slate-700 hover:text-[#ff0055]'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => setCurrentTab('articles')}
            className={`font-medium transition-colors cursor-pointer ${
              currentTab === 'articles' 
                ? 'text-[#ff0055]' 
                : darkMode ? 'text-slate-300 hover:text-[#ff0055]' : 'text-slate-600 hover:text-[#ff0055]'
            }`}
          >
            Artigos
          </button>

          <div className={`h-6 w-[1px] mx-1 ${darkMode ? 'bg-brand-border' : 'bg-slate-200'}`}></div>

          {/* Botão de Tema (Sol / Lua) */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              darkMode ? 'bg-[#180c10] border-brand-border text-slate-300 hover:text-[#ff0055]' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-[#ff0055]'
            }`}
            title="Alternar Tema"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Botões de Acesso */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setCurrentTab('login')}
              className={`flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                currentTab === 'login' ? 'text-[#ff0055]' : darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              <LogIn size={16} /> Entrar
            </button>
            <button 
              onClick={() => setCurrentTab('register')}
              className="flex items-center gap-2 bg-[#ff0055] hover:bg-[#e0004c] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-[0_0_12px_rgba(255,0,85,0.4)] transition-all cursor-pointer"
            >
              <User size={16} /> Cadastrar
            </button>
          </div>
        </nav>

      </div>
    </header>
  );
}