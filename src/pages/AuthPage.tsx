import { useState } from 'react';
import { Mail, Lock, User, LogIn, UserPlus } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useTheme } from '../contexts/ThemeContext';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
}

export function AuthPage({ initialMode = 'login' }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const { isDark } = useTheme();

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-16 flex flex-col items-center justify-center">
      <div className="flex flex-col items-center mb-10 text-center">
        <div className="scale-125 mb-4">
          <Logo darkMode={isDark} />
        </div>
        <p className="text-sm md:text-base mt-2 text-slate-600 dark:text-slate-400">
          Acesse sua conta para gerenciar seus artigos e interagir com a comunidade.
        </p>
      </div>

      <div className="w-full max-w-md border rounded-2xl p-8 shadow-2xl transition-colors bg-white border-slate-200 text-slate-900 dark:bg-brand-card dark:border-brand-border dark:text-white dark:shadow-none">
        
        <div className="flex rounded-xl p-1 mb-8 border transition-colors bg-slate-100 border-slate-200 dark:bg-brand-bg dark:border-brand-border">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              isLogin 
                ? 'bg-[#ff0055] text-white shadow-[0_0_12px_rgba(255,0,85,0.4)]' 
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Entrar
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              !isLogin 
                ? 'bg-[#ff0055] text-white shadow-[0_0_12px_rgba(255,0,85,0.4)]' 
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Criar conta
          </button>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-xs font-mono block text-slate-500 dark:text-slate-400">Nome completo</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 dark:bg-brand-bg dark:border-brand-border dark:text-white dark:placeholder-slate-600"
                  required 
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-mono block text-slate-500 dark:text-slate-400">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="email" 
                placeholder="exemplo@email.com" 
                className="w-full border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 dark:bg-brand-bg dark:border-brand-border dark:text-white dark:placeholder-slate-600"
                required 
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono block text-slate-500 dark:text-slate-400">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="password" 
                placeholder="********" 
                className="w-full border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 dark:bg-brand-bg dark:border-brand-border dark:text-white dark:placeholder-slate-600"
                required 
              />
            </div>
          </div>

          {isLogin && (
            <div className="flex justify-end text-xs pt-1">
              <a href="#" className="text-[#ff3377] hover:underline font-mono">Esqueceu a senha?</a>
            </div>
          )}

          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full bg-[#ff0055] hover:bg-[#e0004c] text-white font-bold py-3.5 px-4 rounded-xl shadow-[0_0_15px_rgba(255,0,85,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLogin ? <LogIn size={18} /> : <UserPlus size={18} />}
              {isLogin ? 'Entrar na Conta' : 'Criar Nova Conta'}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-xs pt-4 border-t transition-colors text-slate-500 border-slate-200 dark:text-slate-400 dark:border-brand-border">
          {isLogin ? (
            <p>Não tem uma conta? <button onClick={() => setIsLogin(false)} className="text-[#ff3377] font-semibold hover:underline cursor-pointer">Cadastre-se</button></p>
          ) : (
            <p>Já tem uma conta? <button onClick={() => setIsLogin(true)} className="text-[#ff3377] font-semibold hover:underline cursor-pointer">Faça login</button></p>
          )}
        </div>
      </div>
    </div>
  );
}