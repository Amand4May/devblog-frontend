import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Image as ImageIcon, Send, Loader2 } from 'lucide-react';
import { api } from '../services/api';

export function CreateArticlePage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (image) {
      formData.append('image', image);
    }

    try {
      // Pega o token JWT salvo no login
      const token = localStorage.getItem('@TechBlog:token');

      await api.post('/articles', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });

      alert('Artigo publicado com sucesso!');
      navigate('/artigos');
    } catch (error) {
      console.error('Erro ao criar artigo:', error);
      alert('Erro ao publicar o artigo. Verifique se você está logado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
          Publicar Novo Artigo
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Compartilhe suas ideias, códigos e notas de engenharia com a comunidade.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-brand-card border border-slate-200 dark:border-brand-border rounded-2xl p-8 shadow-sm space-y-6">
        
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Título do Artigo</label>
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Integrando IoT com React..."
            className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
            required 
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Capa do Artigo (Imagem)</label>
          <div className="relative flex items-center gap-4">
            <label className="flex items-center gap-2 px-4 py-3 rounded-xl border border-dashed border-slate-300 dark:border-brand-border bg-slate-50 dark:bg-brand-bg text-sm text-slate-600 dark:text-slate-300 hover:border-[#ff0055] cursor-pointer transition-colors w-full">
              <ImageIcon size={18} className="text-slate-400" />
              <span className="truncate">{image ? image.name : 'Selecionar arquivo de imagem...'}</span>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => e.target.files && setImage(e.target.files[0])}
                className="hidden" 
              />
            </label>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Conteúdo Completo</label>
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escreva o conteúdo do seu artigo em detalhes..."
            className="w-full border rounded-xl p-4 text-sm focus:outline-none focus:border-[#ff0055] transition-colors resize-none h-48 bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
            required 
          />
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-brand-border/50">
          <button 
            type="submit"
            disabled={loading}
            className="bg-[#ff0055] hover:bg-[#e0004c] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-[0_0_15px_rgba(255,0,85,0.3)] transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />} 
            {loading ? 'Publicando...' : 'Publicar Artigo'}
          </button>
        </div>

      </form>
    </div>
  );
}