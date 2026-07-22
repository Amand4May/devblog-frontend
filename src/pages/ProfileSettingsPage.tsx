import { useState } from 'react';
import { User, Mail, Image as ImageIcon, Save, Check } from 'lucide-react';
import { api } from '../services/api'; 

export function ProfileSettingsPage() {
  const userData = localStorage.getItem('@TechBlog:user');
  const user = userData ? JSON.parse(userData) : null;

  // AGORA SIM: Puxando as informações reais do usuário (se não tiver, fica vazio)
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar || '');
  
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // 1. Salva no banco de dados
      await api.put('/users/me', {
        name,
        bio,
        avatarUrl
      });

      // 2. Salva no armazenamento do navegador (AGORA COM A BIO E O AVATAR!)
      if (user) {
        const updatedUser = { 
          ...user, 
          name, 
          email, 
          bio, 
          avatar: avatarUrl // Salvando a foto nova no cache do navegador
        };
        localStorage.setItem('@TechBlog:user', JSON.stringify(updatedUser));
        
        // 3. Força um pequeno "aviso" para o Header atualizar a foto na hora
        window.dispatchEvent(new Event("storage"));
      }

      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
      
      window.location.reload();
      
    } catch (error) {
      console.error('Erro ao salvar no back-end:', error);
      alert('Erro ao salvar o perfil. Verifique o console.');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12 flex-1 flex flex-col">
      
      <div className="mb-10">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
          Configurações de Perfil
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Atualize suas informações pessoais e como você aparece para a comunidade.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-brand-card border border-slate-200 dark:border-brand-border rounded-2xl p-8 shadow-sm space-y-6">
        
        <div className="flex items-center gap-6 pb-6 border-b border-slate-100 dark:border-brand-border/50">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#ff0055] shrink-0 bg-slate-100 dark:bg-brand-bg">
            <img src={avatarUrl || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"} alt="Avatar Preview" className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Sua Foto de Perfil</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Insira o link direto de uma imagem válida (URL) para atualizar seu avatar.</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Nome completo</label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
              required 
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">E-mail de acesso</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
              required 
              disabled
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">URL do Avatar</label>
          <div className="relative">
            <ImageIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="url" 
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              className="w-full border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Biografia / Sobre você</label>
          <textarea 
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full border rounded-xl p-4 text-sm focus:outline-none focus:border-[#ff0055] transition-colors resize-none h-28 bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
            maxLength={250}
          />
        </div>

        <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-100 dark:border-brand-border/50">
          {saved && (
            <span className="flex items-center gap-1.5 text-xs font-mono text-green-500 animate-fade-in">
              <Check size={16} /> Alterações salvas com sucesso!
            </span>
          )}
          <button 
            type="submit"
            className="bg-[#ff0055] hover:bg-[#e0004c] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-[0_0_15px_rgba(255,0,85,0.3)] transition-all flex items-center gap-2 cursor-pointer"
          >
            <Save size={18} /> Salvar Alterações
          </button>
        </div>

      </form>
    </div>
  );
}