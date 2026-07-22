import { useState } from 'react';
import { Mail, Lock, User, LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
}

export function AuthPage({ initialMode = 'login' }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const { isDark } = useTheme();
  const navigate = useNavigate();

  // Estados dos inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Estados de feedback visual (loading e erros)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        // Dispara o POST para a rota de login do back-end
        const response = await api.post('/users/login', { email, password });
        
        // Pega o token da resposta
        const { token, user } = response.data;
        
        // Salva o token e o usuário no navegador
        localStorage.setItem('@TechBlog:token', token);
        localStorage.setItem('@TechBlog:user', JSON.stringify(user));
        
        // 🚀 AVISA O HEADER INSTANTANEAMENTE PARA TROCAR A FOTO E O NOME
        window.dispatchEvent(new Event("storage"));
        
        // Redireciona para a área logada
        navigate('/dashboard');
      } else {
        // Dispara o POST para a rota de cadastro
        await api.post('/users/register', { name, email, password });
        
        alert('Cadastro realizado com sucesso! Faça seu login.');
        setIsLogin(true); // Retorna para a aba de login
        setPassword(''); // Limpa a senha por segurança
      }
    } catch (err: any) {
      // Pega a mensagem de erro que o back-end enviou ou mostra erro genérico
      setError(err.response?.data?.error || 'Ocorreu um erro ao conectar com o servidor.');
    } finally {
      setLoading(false);
    }
  };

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
            type="button"
            onClick={() => {
              setIsLogin(true);
              setError('');
            }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              isLogin 
                ? 'bg-[#ff0055] text-white shadow-[0_0_12px_rgba(255,0,85,0.4)]' 
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Entrar
          </button>
          <button 
            type="button"
            onClick={() => {
              setIsLogin(false);
              setError('');
            }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              !isLogin 
                ? 'bg-[#ff0055] text-white shadow-[0_0_12px_rgba(255,0,85,0.4)]' 
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Criar conta
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Alerta de Erro */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-xl text-sm text-center mb-2 animate-fade-in">
              {error}
            </div>
          )}

          {!isLogin && (
            <div className="space-y-1.5">
              <label className="text-xs font-mono block text-slate-500 dark:text-slate-400">Nome completo</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                type={showPassword ? 'text' : 'password'} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********" 
                className="w-full border rounded-xl pl-11 pr-12 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 dark:bg-brand-bg dark:border-brand-border dark:text-white dark:placeholder-slate-600"
                required 
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#ff0055] transition-colors focus:outline-none cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#ff0055] hover:bg-[#e0004c] text-white font-bold py-3.5 px-4 rounded-xl shadow-[0_0_15px_rgba(255,0,85,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                'Processando...'
              ) : (
                <>
                  {isLogin ? <LogIn size={18} /> : <UserPlus size={18} />}
                  {isLogin ? 'Entrar na Conta' : 'Criar Nova Conta'}
                </>
              )}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-xs pt-4 border-t transition-colors text-slate-500 border-slate-200 dark:text-slate-400 dark:border-brand-border">
          {isLogin ? (
            <p>Não tem uma conta? <button type="button" onClick={() => { setIsLogin(false); setError(''); }} className="text-[#ff3377] font-semibold hover:underline cursor-pointer">Cadastre-se</button></p>
          ) : (
            <p>Já tem uma conta? <button type="button" onClick={() => { setIsLogin(true); setError(''); }} className="text-[#ff3377] font-semibold hover:underline cursor-pointer">Faça login</button></p>
          )}
        </div>
      </div>
    </div>
  );
}