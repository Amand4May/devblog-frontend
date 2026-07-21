import { Plus, FileText, Eye, Heart, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

// Dados simulados do usuário logado
const userStats = {
  totalArticles: 4,
  totalViews: 1276,
  totalLikes: 194
};

const userArticles = [
  { id: '1', title: 'Integrando IoT com React: O caso prático do controle via Web', status: 'Publicado', date: '21 Jul 2026', views: 342, likes: 45 },
  { id: '4', title: 'Desenvolvendo SmartBite: O alimentador pet com IoT', status: 'Publicado', date: '10 Jun 2026', views: 530, likes: 89 },
  { id: '5', title: 'Rascunho: Otimizando fTPM no Ryzen', status: 'Rascunho', date: 'Hoje', views: 0, likes: 0 },
];

export function DashboardPage() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12 flex-1 flex flex-col">
      
      {/* Cabeçalho do Dashboard */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">
            Meu Dashboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Gerencie suas publicações e acompanhe suas métricas.
          </p>
        </div>
        
        <Link 
          to="/dashboard/novo-artigo"
          className="bg-[#ff0055] hover:bg-[#e0004c] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-[0_0_15px_rgba(255,0,85,0.3)] transition-all flex items-center justify-center gap-2 w-full md:w-auto cursor-pointer"
        >
          <Plus size={18} /> Novo Artigo
        </Link>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white dark:bg-brand-card border border-slate-200 dark:border-brand-border rounded-2xl p-6 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">Total de Artigos</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{userStats.totalArticles}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-brand-card border border-slate-200 dark:border-brand-border rounded-2xl p-6 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center">
            <Eye size={24} />
          </div>
          <div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">Visualizações</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{userStats.totalViews}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-brand-card border border-slate-200 dark:border-brand-border rounded-2xl p-6 flex items-center gap-4 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-[#ff0055]/10 text-[#ff0055] flex items-center justify-center">
            <Heart size={24} />
          </div>
          <div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">Curtidas Recebidas</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{userStats.totalLikes}</p>
          </div>
        </div>
      </div>

      {/* Lista de Artigos */}
      <div className="bg-white dark:bg-brand-card border border-slate-200 dark:border-brand-border rounded-2xl overflow-hidden shadow-sm flex-1">
        <div className="px-6 py-5 border-b border-slate-200 dark:border-brand-border flex items-center justify-between bg-slate-50 dark:bg-[#100508]">
          <h2 className="font-bold text-slate-900 dark:text-white">Meus Artigos</h2>
        </div>
        
        <div className="divide-y divide-slate-100 dark:divide-brand-border/50">
          {userArticles.map((article) => (
            <div key={article.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-[#1a0f14] transition-colors">
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${
                    article.status === 'Publicado' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400' 
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400'
                  }`}>
                    {article.status}
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{article.date}</span>
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-lg">{article.title}</h3>
              </div>

              <div className="flex items-center gap-6 text-sm text-slate-500 dark:text-slate-400 font-mono">
                <span className="flex items-center gap-1.5" title="Visualizações"><Eye size={16} /> {article.views}</span>
                <span className="flex items-center gap-1.5" title="Curtidas"><Heart size={16} /> {article.likes}</span>
                
                <div className="flex items-center gap-2 ml-4">
                  <Link 
                    to={`/dashboard/artigos/${article.id}/editar`}
                    className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-600 transition-colors dark:bg-[#25131a] dark:text-slate-300 dark:hover:bg-blue-500/20 dark:hover:text-blue-400 cursor-pointer"
                    title="Editar"
                  >
                    <Edit size={16} />
                  </Link>
                  <button 
                    className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-red-100 hover:text-red-600 transition-colors dark:bg-[#25131a] dark:text-slate-300 dark:hover:bg-red-500/20 dark:hover:text-red-400 cursor-pointer"
                    title="Excluir"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}