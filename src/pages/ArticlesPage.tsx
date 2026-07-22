import { useState, useMemo } from 'react';
import { Search, Grid, List, Filter } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import type { Article } from '../types/article';

const mockArticles: Article[] = [
  { id: '1', category: 'Desenvolvimento Web', title: 'Integrando IoT com React: O caso prático do controle via Web', excerpt: 'Como arquitetar o front-end perfeito para se comunicar em tempo real com microcontroladores ESP32 e criar interfaces responsivas.', date: '21 Jul 2026', imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop', author: 'Amanda S.', readTime: '12 min', views: 342, likes: 45 },
  { id: '2', category: 'Engenharia Automotiva', title: 'O desafio da calibração de sensores em chicotes elétricos', excerpt: 'Relatos práticos sobre montagem de chicotes e confiabilidade de telemetria em veículos de competição da Fórmula SAE.', date: '18 Jul 2026', imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=600&auto=format&fit=crop', author: 'Amanda S.', readTime: '8 min', views: 215, likes: 32 },
  { id: '3', category: 'Back-office & Dados', title: 'Automatizando manipulação de dados pesados usando SQL e VBA', excerpt: 'Estratégias de back-office para otimizar processos logísticos e manipulação de planilhas complexas com alta performance.', date: '15 Jul 2026', imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop', author: 'Amanda S.', readTime: '15 min', views: 189, likes: 28 },
  { id: '4', category: 'IoT & Hardware', title: 'Desenvolvendo SmartBite: O alimentador pet com IoT', excerpt: 'Bastidores da criação do projeto integrado com ESP32 e modelagem 3D focada em integração eletrônica.', date: '10 Jun 2026', imageUrl: 'https://images.unsplash.com/photo-1555664400-9118e478546b?q=80&w=600&auto=format&fit=crop', author: 'Amanda S.', readTime: '10 min', views: 530, likes: 89 },
];

export function ArticlesPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list'); // Deixei 'list' como padrão para já ver o visual novo
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Lógica Funcional: Filtra os artigos baseados na busca E na categoria selecionada
  const filteredArticles = useMemo(() => {
    return mockArticles.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || 
                              article.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      
      {/* Cabeçalho da Página */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4 text-slate-900 dark:text-white">
          Todos os Artigos
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl">
          Explore nossa coleção completa de artigos técnicos, tutoriais e notas de engenharia.
        </p>
      </div>

      {/* Barra de Ferramentas Funcional */}
      <div className="flex flex-col md:flex-row gap-4 mb-10 pb-6 border-b transition-colors border-slate-200 dark:border-brand-border">
        
        {/* Input de Busca */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar artigos..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#ff0055] transition-colors border bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 dark:bg-[#100508] dark:border-brand-border dark:text-white dark:placeholder-slate-500"
          />
        </div>

        {/* Filtros e View Toggle */}
        <div className="flex items-center gap-3">
          
          <div className="relative">
            <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="pl-10 pr-8 py-3 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#ff0055] transition-colors border appearance-none bg-slate-50 border-slate-300 text-slate-900 dark:bg-[#100508] dark:border-brand-border dark:text-white cursor-pointer"
            >
              <option value="all">Todas as categorias</option>
              <option value="Desenvolvimento Web">Desenvolvimento Web</option>
              <option value="IoT & Hardware">IoT & Hardware</option>
              <option value="Engenharia Automotiva">Engenharia Automotiva</option>
              <option value="Back-office & Dados">Back-office & Dados</option>
            </select>
          </div>

          <div className="flex items-center p-1 rounded-lg border bg-slate-50 border-slate-300 dark:bg-[#100508] dark:border-brand-border">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewMode === 'grid' 
                  ? 'bg-[#ff0055] text-white shadow-md' 
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <Grid size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewMode === 'list' 
                  ? 'bg-[#ff0055] text-white shadow-md' 
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Grid de Artigos */}
      {filteredArticles.length > 0 ? (
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 max-w-4xl'}`}>
          {filteredArticles.map(article => (
            <ArticleCard key={article.id} article={article} viewMode={viewMode} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-slate-500 dark:text-slate-400 text-lg">Nenhum artigo encontrado para a sua busca.</p>
          <button onClick={() => {setSearchQuery(''); setSelectedCategory('all')}} className="mt-4 text-[#ff0055] hover:underline font-medium">Limpar filtros</button>
        </div>
      )}
      
    </div>
  );
}