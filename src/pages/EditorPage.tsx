import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, Image as ImageIcon, Loader2 } from 'lucide-react';
import { api } from '../services/api';

export function EditorPage() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const isEditing = !!id;

  // Estados do formulário
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Desenvolvimento Web');
  const [excerpt, setExcerpt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  // 1. O useEffect agora busca os dados reais do banco de dados!
  useEffect(() => {
    if (isEditing) {
      setLoading(true); // Mostra o status de carregamento no botão
      
      api.get(`/articles/${id}`)
        .then(response => {
          const article = response.data;
          // Preenche os inputs com os dados que vieram do banco
          setTitle(article.title || '');
          setCategory(article.category || 'Desenvolvimento Web');
          setExcerpt(article.excerpt || ''); // Se seu banco não tiver excerpt, pode adaptar aqui
          setImageUrl(article.imageUrl || '');
          setContent(article.content || '');
        })
        .catch(error => {
          console.error('Erro ao carregar o artigo para edição:', error);
          alert('Erro ao carregar os dados do artigo. Verifique se ele existe.');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [isEditing, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('@TechBlog:token'); // Ajuste a chave do token se necessário

      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      if (category) formData.append('category', category);
      if (excerpt) formData.append('excerpt', excerpt);
      
      // Se o usuário selecionou um arquivo de imagem, envia ele. Se digitou URL, envia a URL.
      if (imageFile) {
        formData.append('image', imageFile);
      } else if (imageUrl) {
        formData.append('imageUrl', imageUrl);
      }

      if (isEditing) {
        await api.put(`/articles/${id}`, { title, content, category, excerpt }, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert('Artigo atualizado com sucesso!');
      } else {
        await api.post('/articles', formData, {
          headers: { 
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}` 
          }
        });
        alert('Artigo criado com sucesso!');
      }

      navigate('/dashboard');
    } catch (error: any) {
      console.error('Erro ao salvar artigo:', error);
      alert(`Erro ao salvar: ${error.response?.data?.error || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-10 flex-1 flex flex-col">
      
      {/* Top Bar do Editor */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-200 dark:border-brand-border">
        <div className="flex items-center gap-4">
          <Link 
            to="/dashboard" 
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors dark:hover:bg-[#1a0f14] dark:text-slate-400 cursor-pointer"
          >
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            {isEditing ? 'Editar Artigo' : 'Novo Artigo'}
          </h1>
        </div>
        
        <button 
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="bg-[#ff0055] hover:bg-[#e0004c] text-white px-6 py-2.5 rounded-xl font-bold shadow-[0_0_15px_rgba(255,0,85,0.3)] transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} 
          {loading ? 'Processando...' : 'Publicar'}
        </button>
      </div>

      {/* Área do Formulário */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 flex-1">
        
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 space-y-1.5">
            <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Título Principal</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Como otimizar queries no banco de dados..." 
              className="w-full border rounded-xl px-4 py-3 text-lg font-bold focus:outline-none focus:border-[#ff0055] transition-colors bg-white border-slate-300 text-slate-900 placeholder-slate-300 dark:bg-[#100508] dark:border-brand-border dark:text-white dark:placeholder-slate-700"
              required 
            />
          </div>

          <div className="md:w-64 space-y-1.5">
            <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Categoria</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#ff0055] transition-colors appearance-none bg-white border-slate-300 text-slate-900 dark:bg-[#100508] dark:border-brand-border dark:text-white cursor-pointer"
            >
              <option value="Desenvolvimento Web">Desenvolvimento Web</option>
              <option value="IoT & Hardware">IoT & Hardware</option>
              <option value="Engenharia Automotiva">Engenharia Automotiva</option>
              <option value="Back-office & Dados">Back-office & Dados</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Resumo (Aparece nos cards)</label>
          <textarea 
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Um breve resumo sobre o que o leitor vai aprender neste artigo..." 
            className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors resize-none h-20 bg-white border-slate-300 text-slate-900 placeholder-slate-300 dark:bg-[#100508] dark:border-brand-border dark:text-white dark:placeholder-slate-700"
            maxLength={160}
            required 
          />
          <div className="text-right text-[10px] font-mono text-slate-400">{excerpt.length}/160</div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">URL ou Arquivo da Imagem de Capa</label>
          <div className="relative flex items-center gap-3">
            <div className="relative flex-1">
              <ImageIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/... ou selecione um arquivo ao lado" 
                className="w-full border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-white border-slate-300 text-slate-900 placeholder-slate-300 dark:bg-[#100508] dark:border-brand-border dark:text-white dark:placeholder-slate-700"
              />
            </div>
            <label className="cursor-pointer bg-slate-100 dark:bg-brand-border hover:opacity-80 px-4 py-3 rounded-xl text-xs font-medium text-slate-700 dark:text-white flex items-center gap-2 whitespace-nowrap">
              <ImageIcon size={16} />
              {imageFile ? 'Arquivo escolhido' : 'Escolher arquivo'}
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => e.target.files && setImageFile(e.target.files[0])}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="space-y-1.5 flex-1 flex flex-col min-h-[300px]">
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">Conteúdo do Artigo</label>
          <textarea 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escreva seu artigo aqui..." 
            className="w-full flex-1 border rounded-xl p-6 text-base focus:outline-none focus:border-[#ff0055] transition-colors resize-none bg-white border-slate-300 text-slate-900 placeholder-slate-300 dark:bg-[#100508] dark:border-brand-border dark:text-white dark:placeholder-slate-700"
            required 
          />
        </div>
      </form>

    </div>
  );
}