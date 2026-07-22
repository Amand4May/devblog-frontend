import { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Menu, X, LogIn, UserPlus, LayoutDashboard, Settings, LogOut, ChevronDown, PlusCircle } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '../contexts/ThemeContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export function Header() {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation(); 
  const navigate = useNavigate();
  
  const isAuthenticated = !!localStorage.getItem('@TechBlog:token'); 
  
  // Transformamos o 'user' em um estado para a tela poder reagir e atualizar sozinha!
  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem('@TechBlog:user');
    return userData ? JSON.parse(userData) : null;
  });
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Escuta os cliques fora do dropdown para fechá-lo
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fecha o menu mobile sempre que trocar de rota
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // NOVO: Este Hook escuta aquele "aviso" que mandamos do ProfileSettingsPage para atualizar a foto na hora!
  useEffect(() => {
    const handleStorageChange = () => {
      const userData = localStorage.getItem('@TechBlog:user');
      setUser(userData ? JSON.parse(userData) : null);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('@TechBlog:token'); 
    localStorage.removeItem('@TechBlog:user'); 
    setIsDropdownOpen(false); 
    setIsMobileMenuOpen(false);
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

          {/* Área de Autenticação / Perfil (Desktop) */}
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
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-3 p-1 pr-3 rounded-full border transition-colors hover:bg-slate-50 bg-white border-slate-200 dark:bg-[#100508] dark:border-brand-border dark:hover:bg-[#1a0f14] cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 dark:border-brand-border bg-slate-100 dark:bg-brand-bg">
                    <img 
                      src={user?.avatar || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"} 
                      alt="Avatar" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {user?.name || 'Usuário'}
                  </span>
                  <ChevronDown size={14} className={`text-slate-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-56 rounded-xl border shadow-2xl overflow-hidden bg-white border-slate-200 dark:bg-[#180c10] dark:border-brand-border">
                    <div className="p-4 border-b border-slate-100 dark:border-brand-border/50">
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
                        to="/dashboard/novo-artigo"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-colors text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-[#25131a]"
                      >
                        <PlusCircle size={16} /> Novo Artigo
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

        {/* Controles Mobile (Tema + Botão Sanduíche) */}
        <div className="flex items-center gap-2 md:hidden">
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-lg transition-colors text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-brand-card cursor-pointer"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-brand-card cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Menu Dropdown Mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-brand-border bg-white dark:bg-[#0f0709] px-6 py-6 space-y-4 shadow-xl">
          <nav className="flex flex-col space-y-3">
            <Link 
              to="/" 
              className={`text-base font-medium py-2 transition-colors ${location.pathname === '/' ? 'text-[#ff0055]' : 'text-slate-600 dark:text-slate-300'}`}
            >
              Home
            </Link>
            <Link 
              to="/artigos" 
              className={`text-base font-medium py-2 transition-colors ${location.pathname === '/artigos' ? 'text-[#ff0055]' : 'text-slate-600 dark:text-slate-300'}`}
            >
              Artigos
            </Link>
          </nav>

          <div className="pt-4 border-t border-slate-100 dark:border-brand-border/50 flex flex-col gap-3">
            {!isAuthenticated ? (
              <>
                <Link 
                  to="/login"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-300 dark:border-brand-border text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  <LogIn size={16} /> Entrar
                </Link>
                <Link 
                  to="/cadastro"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#ff0055] text-white text-sm font-bold shadow-[0_0_12px_rgba(255,0,85,0.4)]"
                >
                  <UserPlus size={16} /> Cadastrar
                </Link>
              </>
            ) : (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-brand-card border border-slate-200 dark:border-brand-border">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{user?.name || 'Usuário'}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono truncate">{user?.email}</p>
                </div>
                <Link 
                  to="/dashboard"
                  className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-brand-card"
                >
                  <LayoutDashboard size={16} /> Meu Dashboard
                </Link>
                <Link 
                  to="/dashboard/perfil"
                  className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-brand-card"
                >
                  <Settings size={16} /> Configurações de Perfil
                </Link>
                <button 
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-3 py-2.5 text-sm rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                >
                  <LogOut size={16} /> Sair da conta
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}