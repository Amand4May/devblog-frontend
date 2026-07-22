import { Link, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';
import { useTheme } from '../contexts/ThemeContext';
import { LogIn, LayoutDashboard, Globe } from 'lucide-react';

export function Footer() {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  // Verifica se existe token ativo no navegador
  const token = localStorage.getItem('@TechBlog:token');

  const handleAuthClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (token) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  return (
    <footer className="w-full border-t transition-colors bg-white border-slate-200 dark:bg-[#0f0709] dark:border-brand-border relative overflow-hidden">
      
      {/* Marca d'água de Background (No canto inferior direito e visível no modo claro) */}
      <div className="absolute -bottom-16 -right-10 md:-bottom-6 md:-right-4 pointer-events-none select-none z-0">
        <span className="text-[12rem] md:text-[22rem] font-black text-[#ff0055] opacity-10 dark:opacity-5 leading-none">
          {`</>`}
        </span>
      </div>

      {/* Conteúdo do Footer (z-10 para ficar em cima da marca d'água) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        
        {/* Lado Esquerdo: Logo e Descrição */}
        <div className="flex flex-col gap-4 max-w-sm">
          <Link to="/" className="hover:opacity-80 transition-opacity">
            <Logo darkMode={isDark} />
          </Link>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Seu portal de tecnologia com artigos, tutoriais e novidades do mundo tech.
          </p>
        </div>

        {/* Centro/Direita: Links e Botão de Acesso */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-12">
          <div className="flex gap-16">
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-4">Navegação</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="text-slate-600 hover:text-[#ff0055] dark:text-slate-400 dark:hover:text-[#ff0055] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/artigos" className="text-slate-600 hover:text-[#ff0055] dark:text-slate-400 dark:hover:text-[#ff0055] transition-colors">
                    Artigos
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-4">Conecte-se</h4>
              <div className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
                <a href="https://github.com/Amand4May" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#ff0055] dark:hover:text-[#ff0055] transition-colors">
                   GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#ff0055] dark:hover:text-[#ff0055] transition-colors">
                  <Globe size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Botão de Acesso / Login Dinâmico */}
          <div className="bg-slate-50/80 dark:bg-[#180c10]/80 backdrop-blur-sm border border-slate-200 dark:border-brand-border p-6 rounded-2xl flex flex-col gap-3 min-w-[200px]">
            <div>
              <h5 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white">Área do Membro</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {token ? 'Você está conectado.' : 'Entre ou cadastre-se para interagir.'}
              </p>
            </div>
            <button 
              onClick={handleAuthClick}
              className="bg-[#ff0055] hover:bg-[#e0004c] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-[0_0_12px_rgba(255,0,85,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              {token ? (
                <>
                  <LayoutDashboard size={14} /> Acessar Dashboard
                </>
              ) : (
                <>
                  <LogIn size={14} /> Acessar Conta
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Direitos Autorais na Direita */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-6 border-t border-slate-100 dark:border-brand-border/50 text-center text-xs font-mono text-slate-500 dark:text-slate-500">
        © {currentYear} DevBlog. Todos os direitos reservados.
      </div>
    </footer>
  );
}