import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Image as ImageIcon, Send, Loader2 } from 'lucide-react';
import { api } from '../services/api';

export function CreateArticlePage() {
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Desenvolvimento Web');
  const [imageUrl, setImageUrl] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Cálculos em tempo real para o conteúdo do artigo
  const characterCount = content.length;
  const wordCount = content.trim() === '' ? 0 : content.trim().split(/\s+/).length;
  const estimatedReadTime = Math.ceil(wordCount / 200);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('excerpt', excerpt);
    formData.append('content', content);
    formData.append('category', category);
    
    if (imageUrl) {
      formData.append('imageUrl', imageUrl);
    }
    if (image) {
      formData.append('image', image);
    }

    try {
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
        
        {/* Título e Categoria */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Título Principal</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Como otimizar queries no banco de dados..."
              className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
              required 
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Categoria</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white cursor-pointer"
            >
              <option value="Desenvolvimento Web">Desenvolvimento Web</option>
              <option value="IoT & Hardware">IoT & Hardware</option>
              <option value="Engenharia Automotiva">Engenharia Automotiva</option>
              <option value="Back-office & Dados">Back-office & Dados</option>
            </select>
          </div>
        </div>

        {/* Resumo (Aparece nos cards) */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Resumo (Aparece nos cards)</label>
          <textarea 
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Digite uma breve introdução que aparecerá nos cards da listagem..."
            className="w-full border rounded-xl p-4 text-sm focus:outline-none focus:border-[#ff0055] transition-colors resize-none h-24 bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
            maxLength={160}
            required 
          />
          <div className="flex justify-end text-xs font-mono text-slate-400">
            <span>{excerpt.length}/160</span>
          </div>
        </div>

        {/* URL ou Arquivo de Imagem de Capa */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">URL ou Arquivo da Imagem de Capa</label>
          <div className="flex flex-col md:flex-row gap-3">
            <input 
              type="text" 
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/... ou selecione um arquivo ao lado"
              className="flex-1 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
            />
            <label className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-dashed border-slate-300 dark:border-brand-border bg-slate-50 dark:bg-brand-bg text-sm text-slate-600 dark:text-slate-300 hover:border-[#ff0055] cursor-pointer transition-colors shrink-0">
              <ImageIcon size={18} className="text-slate-400" />
              <span className="truncate">{image ? image.name : 'Escolher arquivo'}</span>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => e.target.files && setImage(e.target.files[0])}
                className="hidden" 
              />
            </label>
          </div>
        </div>

        {/* Conteúdo do Artigo + Contador de Palavras e Tempo de Leitura */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Conteúdo do Artigo</label>
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escreva seu artigo aqui..."
            className="w-full border rounded-xl p-4 text-sm focus:outline-none focus:border-[#ff0055] transition-colors resize-none h-48 bg-slate-50 border-slate-300 text-slate-900 dark:bg-brand-bg dark:border-brand-border dark:text-white"
            required 
          />
          
          {/* Contador Exato Abaixo do Conteúdo */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 pt-1 px-1">
            <div className="flex items-center gap-3">
              <span>{characterCount} caracteres</span>
              <span>•</span>
              <span>{wordCount} palavras</span>
            </div>
            <div className="text-[#ff0055] font-medium">
              ⏱️ Aprox. {estimatedReadTime} min de leitura
            </div>
          </div>
        </div>

        {/* Botão de Envio */}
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