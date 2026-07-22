import { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Menu, LogIn, UserPlus, LayoutDashboard, Settings, LogOut, ChevronDown } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '../contexts/ThemeContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export function Header() {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation(); 
  const navigate = useNavigate();
  
  // Verifica se o token existe no LocalStorage para definir se está logado
  const isAuthenticated = !!localStorage.getItem('@TechBlog:token'); 

  // Pega os dados do usuário salvos no navegador
  const userData = localStorage.getItem('@TechBlog:user');
  const user = userData ? JSON.parse(userData) : null;
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // Referência para fechar o menu ao clicar fora dele
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Função real de logout
  const handleLogout = () => {
    localStorage.removeItem('@TechBlog:token'); 
    localStorage.removeItem('@TechBlog:user'); // Limpa os dados ao sair
    setIsDropdownOpen(false); 
    navigate('/'); 
  };

  return (
    <header className="w-full border-b sticky top-0 z-50 transition-colors bg-white border-slate-200 dark:bg-[#0f0709] dark:border-brand-border">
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

          {/* Área de Autenticação / Perfil */}
          <div className="flex items-center gap-3">
            {!isAuthenticated ? (
              <>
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
                  <UserPlus size={16} /> Cadastrar
                </Link>
              </>
            ) : (
              <div className="relative" ref={dropdownRef}>
                {/* Botão do Avatar (Aqui estava o primeiro Amanda S.) */}
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-3 p-1 pr-3 rounded-full border transition-colors hover:bg-slate-50 bg-white border-slate-200 dark:bg-[#100508] dark:border-brand-border dark:hover:bg-[#1a0f14] cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 dark:border-brand-border bg-slate-100 dark:bg-brand-bg">
                    <img src="https://github.com/shadcn.png" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {user?.name || 'Usuário'}
                  </span>
                  <ChevronDown size={14} className={`text-slate-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-56 rounded-xl border shadow-2xl overflow-hidden bg-white border-slate-200 dark:bg-[#180c10] dark:border-brand-border">
                    <div className="p-4 border-b border-slate-100 dark:border-brand-border/50">
                      {/* Aqui estava o segundo Amanda S. e o e-mail fixo */}
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{user?.name || 'Usuário'}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono truncate">{user?.email || 'email@exemplo.com'}</p>
                    </div>
                    
                    <div className="p-2 flex flex-col gap-1">
                      <Link 
                        to="/dashboard"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-[#25131a]"
                      >
                        <LayoutDashboard size={16} /> Meu Dashboard
                      </Link>
                      <Link 
                        to="/dashboard/perfil"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-[#25131a]"
                      >
                        <Settings size={16} /> Configurações
                      </Link>
                    </div>
                    
                    <div className="p-2 border-t border-slate-100 dark:border-brand-border/50">
                      <button 
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                      >
                        <LogOut size={16} /> Sair da conta
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>

        {/* Menu Mobile */}
        <button className="md:hidden p-2 text-slate-600 dark:text-slate-300">
          <Menu size={24} />
        </button>

      </div>
    </header>
  );
}