import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Edit, Trash2, Eye, Heart, Loader2 } from 'lucide-react';
import { api } from '../services/api';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  created_at: string;
  views?: number;
  likes?: number;
}

export function DashboardPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserArticles();
  }, []);

  const fetchUserArticles = async () => {
    try {
      const token = localStorage.getItem('@TechBlog:token');
      const response = await api.get('/articles/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setArticles(response.data);
    } catch (error) {
      console.error('Erro ao buscar artigos do dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este artigo?')) return;

    try {
      const token = localStorage.getItem('@TechBlog:token');
      await api.delete(`/articles/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setArticles(articles.filter(article => article.id !== id));
      alert('Artigo excluído com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir artigo:', error);
      alert('Erro ao excluir o artigo.');
    }
  };

  // 1. Calculando a soma total das métricas dinamicamente
  const totalViews = articles.reduce((acc, article) => acc + (article.views || 0), 0);
  const totalLikes = articles.reduce((acc, article) => acc + (article.likes || 0), 0);

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-10 flex-1 flex flex-col">
      {/* Topo do Dashboard */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Meu Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Gerencie suas publicações e acompanhe suas métricas.</p>
        </div>
        <Link 
          to="/dashboard/novo-artigo" 
          className="bg-[#ff0055] hover:bg-[#e0004c] text-white px-5 py-2.5 rounded-xl font-bold shadow-[0_0_15px_rgba(255,0,85,0.3)] transition-all flex items-center gap-2 cursor-pointer"
        >
          <PlusCircle size={18} /> Novo Artigo
        </Link>
      </div>

      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white dark:bg-[#100508] border border-slate-200 dark:border-brand-border p-6 rounded-2xl">
          <div className="text-xs font-mono text-slate-400 mb-1">Total de Artigos</div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">{articles.length}</div>
        </div>
        <div className="bg-white dark:bg-[#100508] border border-slate-200 dark:border-brand-border p-6 rounded-2xl">
          <div className="text-xs font-mono text-slate-400 mb-1">Visualizações</div>
          {/* 2. Usando a variável calculada */}
          <div className="text-3xl font-black text-slate-900 dark:text-white">{totalViews}</div>
        </div>
        <div className="bg-white dark:bg-[#100508] border border-slate-200 dark:border-brand-border p-6 rounded-2xl">
          <div className="text-xs font-mono text-slate-400 mb-1">Curtidas Recebidas</div>
          {/* 2. Usando a variável calculada */}
          <div className="text-3xl font-black text-slate-900 dark:text-white">{totalLikes}</div>
        </div>
      </div>

      {/* Lista de Artigos */}
      <div className="bg-white dark:bg-[#100508] border border-slate-200 dark:border-brand-border rounded-2xl p-6 flex-1">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Meus Artigos</h2>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-[#ff0055]" size={32} />
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <p>Você ainda não publicou nenhum artigo.</p>
            <Link to="/dashboard/novo-artigo" className="text-[#ff0055] font-bold mt-2 inline-block hover:underline">
              Criar meu primeiro artigo agora
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {articles.map((article) => (
              <div 
                key={article.id} 
                className="flex items-center justify-between p-4 border border-slate-100 dark:border-brand-border rounded-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all"
              >
                <div className="space-y-1 flex-1 pr-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold">
                      PUBLICADO
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {new Date(article.created_at).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    {article.title}
                  </h3>
                </div>

                <div className="flex items-center gap-6">
                  <div className="hidden md:flex items-center gap-4 text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-1"><Eye size={14} /> {article.views || 0}</span>
                    <span className="flex items-center gap-1"><Heart size={14} /> {article.likes || 0}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link 
                      to={`/dashboard/editar/${article.id}`} 
                      className="p-2 rounded-lg bg-slate-100 dark:bg-brand-border text-slate-600 dark:text-slate-300 hover:text-[#ff0055] transition-colors"
                    >
                      <Edit size={16} />
                    </Link>
                    <button 
                      onClick={() => handleDelete(article.id)}
                      className="p-2 rounded-lg bg-slate-100 dark:bg-brand-border text-slate-600 dark:text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}