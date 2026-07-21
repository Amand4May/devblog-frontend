import { Logo } from './Logo';
import { useTheme } from '../contexts/ThemeContext';
import { Link } from 'react-router-dom';

export function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className="w-full border-t relative overflow-hidden py-16 px-6 mt-20 transition-colors bg-slate-100 border-slate-200 text-slate-900 dark:bg-brand-card dark:border-brand-border dark:text-white">
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="mb-4">
            <Logo darkMode={isDark} />
          </div>
          <p className="text-sm leading-relaxed max-w-sm text-slate-600 dark:text-slate-400">
            Plataforma de compartilhamento de conhecimento em engenharia, desenvolvimento web e hardware.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-slate-900 dark:text-white">Navegação</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/" className="hover:text-[#ff0055] transition-colors">Home</Link></li>
            <li><Link to="/artigos" className="hover:text-[#ff0055] transition-colors">Artigos</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-slate-900 dark:text-white">Área do Membro</h4>
          <p className="text-sm mb-4 text-slate-600 dark:text-slate-400">Entre ou cadastre-se para interagir com a comunidade.</p>
          
          <Link 
            to="/login"
            className="block text-center w-full bg-[#ff0055] hover:bg-[#e0004c] text-white py-2.5 rounded-lg font-bold text-sm transition-colors shadow-[0_0_10px_rgba(255,0,85,0.4)] cursor-pointer"
          >
            Acessar Conta
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 border-t mt-12 pt-6 text-center text-xs font-mono transition-colors border-slate-200 text-slate-500 dark:border-brand-border dark:text-slate-500">
        &copy; {new Date().getFullYear()} DevBlog. Todos os direitos reservados.
      </div>
    </footer>
  );
}