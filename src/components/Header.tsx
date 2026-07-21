import { Search, Moon, Sun, Menu, LogIn, User } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '../contexts/ThemeContext';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <header className="w-full border-b sticky top-0 z-50 transition-colors bg-white border-slate-200 dark:bg-brand-bg dark:border-brand-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        <Link to="/" className="hover:opacity-80 transition-opacity">
          <Logo darkMode={isDark} />
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <Link 
            to="/" 
            className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-[#ff0055]' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`}
          >
            Home
          </Link>
          <Link 
            to="/artigos" 
            className={`text-sm font-medium transition-colors ${location.pathname === '/artigos' ? 'text-[#ff0055]' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`}
          >
            Artigos
          </Link>
          
          <div className="w-px h-6 bg-slate-200 dark:bg-brand-border"></div>

          <div className="flex items-center gap-3">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-lg transition-colors text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-brand-card cursor-pointer"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <Link 
              to="/login"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white cursor-pointer"
            >
              <LogIn size={16} /> Entrar
            </Link>
            <Link 
              to="/cadastro"
              className="flex items-center gap-2 bg-[#ff0055] hover:bg-[#e0004c] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-[0_0_12px_rgba(255,0,85,0.4)] transition-all cursor-pointer"
            >
              <User size={16} /> Cadastrar
            </Link>
          </div>
        </nav>

        <button className="md:hidden p-2 text-slate-600 dark:text-slate-300">
          <Menu size={24} />
        </button>

      </div>
    </header>
  );
}