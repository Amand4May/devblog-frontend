import { useState } from 'react';
import { Search, LayoutGrid, List, Clock, Eye, Heart, Calendar } from 'lucide-react';

interface ArticlesPageProps {
  darkMode: boolean;
}

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  views: number;
  likes: number;
  author: string;
  image: string;
}

const mockArticles: Article[] = [
  {
    id: 1,
    title: 'Integrando IoT com React: O caso prático do controle via Web',
    excerpt: 'Como arquitetar o front-end perfeito para se comunicar em tempo real com microcontroladores ESP32 e criar interfaces responsivas.',
    category: 'Desenvolvimento web',
    date: '21 Jul 2026',
    readTime: '12 min',
    views: 1240,
    likes: 48,
    author: 'Amanda S.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'O desafio da calibração de sensores em chicotes elétricos',
    excerpt: 'Relatos práticos sobre montagem de chicotes e confiabilidade de telemetria em veículos de competição da Fórmula SAE.',
    category: 'Engenharia Automotiva',
    date: '18 Jul 2026',
    readTime: '8 min',
    views: 950,
    likes: 32,
    author: 'Amanda S.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Automatizando manipulação de dados pesados usando SQL e VBA',
    excerpt: 'Estratégias de back-office para otimizar processos logísticos e manipulação de planilhas complexas com alta performance.',
    category: 'Back-office & Dados',
    date: '15 Jul 2026',
    readTime: '6 min',
    views: 780,
    likes: 29,
    author: 'Amanda S.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'Por que o Tailwind v4 está mudando a criação de componentes',
    excerpt: 'Explorando as novas diretivas de configuração em CSS puro e ganhos de velocidade no desenvolvimento front-end moderno.',
    category: 'Design de UI',
    date: '10 Jul 2026',
    readTime: '5 min',
    views: 1420,
    likes: 65,
    author: 'Amanda S.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'Desenvolvendo SmartBite: O alimentador pet com IoT',
    excerpt: 'Bastidores da criação do projeto integrado com ESP32, painel web responsivo e automação completa de comedouros.',
    category: 'Embedded Systems',
    date: '04 Jul 2026',
    readTime: '10 min',
    views: 2100,
    likes: 112,
    author: 'Amanda S.',
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'Otimizando performance de fTPM em processadores Ryzen',
    excerpt: 'Soluções práticas e testes de estabilidade para resolver engasgos e micro-travamentos em sistemas operacionais modernos.',
    category: 'Hardware & PC',
    date: '01 Jul 2026',
    readTime: '7 min',
    views: 1650,
    likes: 84,
    author: 'Amanda S.',
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=800&auto=format&fit=crop'
  }
];

export function ArticlesPage({ darkMode }: ArticlesPageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const filteredArticles = mockArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todas' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      
      {/* Cabeçalho da Seção */}
      <div className="mb-10">
        <h1 className={`text-4xl font-extrabold tracking-tight mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Todos os Artigos</h1>
        <p className={`text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Explore nossa coleção completa de artigos técnicos, tutoriais e notas de engenharia.</p>
      </div>

      {/* Barra de Filtros, Busca e Alternância de Visualização */}
      <div className={`border p-4 rounded-xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 mb-10 transition-colors ${
        darkMode ? 'bg-brand-card border-brand-border' : 'bg-white border-slate-200'
      }`}>
        
        {/* Input de Busca */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar artigos..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full border rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#ff0055] transition-colors ${
              darkMode ? 'bg-brand-bg border-brand-border text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
            }`}
          />
        </div>

        {/* Filtro de Categoria e Alternador de Layout */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          
          {/* Select de Categoria */}
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className={`border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#ff0055] transition-colors cursor-pointer ${
              darkMode ? 'bg-brand-bg border-brand-border text-slate-300' : 'bg-slate-50 border-slate-300 text-slate-800'
            }`}
          >
            <option value="Todas">Todas as categorias</option>
            <option value="Desenvolvimento web">Desenvolvimento web</option>
            <option value="Engenharia Automotiva">Engenharia Automotiva</option>
            <option value="Back-office & Dados">Back-office & Dados</option>
            <option value="Design de UI">Design de UI</option>
            <option value="Embedded Systems">Embedded Systems</option>
          </select>

          {/* Botões de Alternância (Grid vs Lista) */}
          <div className={`border p-1 rounded-lg flex items-center gap-1 ${darkMode ? 'bg-brand-bg border-brand-border' : 'bg-slate-50 border-slate-300'}`}>
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewMode === 'grid' 
                  ? 'bg-[#ff0055] text-white shadow-[0_0_10px_rgba(255,0,85,0.4)]' 
                  : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Visualização em Grid"
            >
              <LayoutGrid size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors cursor-pointer ${
                viewMode === 'list' 
                  ? 'bg-[#ff0055] text-white shadow-[0_0_10px_rgba(255,0,85,0.4)]' 
                  : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
              title="Visualização em Lista"
            >
              <List size={18} />
            </button>
          </div>

        </div>

      </div>

      {/* Renderização condicional: Grid ou Lista */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <article key={article.id} className={`border rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-xl group cursor-pointer ${
              darkMode ? 'bg-brand-card border-brand-border hover:border-[#ff0055]' : 'bg-white border-slate-200 hover:border-[#ff0055]'
            }`}>
              <div>
                <div className="w-full h-52 overflow-hidden relative border-b border-brand-border">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 left-3 bg-[#ff0055] text-white font-bold text-xs uppercase px-2.5 py-1 rounded shadow">
                    {article.category}
                  </span>
                </div>
                
                <div className="p-6">
                  <div className={`flex items-center gap-2 text-xs font-mono mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    <Calendar size={13} />
                    <span>{article.date}</span>
                  </div>
                  <h3 className={`text-xl font-bold mb-3 group-hover:text-[#ff3377] transition-colors leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {article.title}
                  </h3>
                  <p className={`text-sm leading-relaxed line-clamp-3 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className={`px-6 pb-6 pt-4 border-t flex items-center justify-between text-xs font-mono ${
                darkMode ? 'border-brand-border text-slate-400' : 'border-slate-200 text-slate-500'
              }`}>
                <span className={darkMode ? 'text-white font-semibold' : 'text-slate-900 font-semibold'}>{article.author}</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><Clock size={12} /> {article.readTime}</span>
                  <span className="flex items-center gap-1"><Eye size={12} /> {article.views}</span>
                  <span className="flex items-center gap-1"><Heart size={12} /> {article.likes}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {filteredArticles.map((article) => (
            <article key={article.id} className={`border rounded-xl overflow-hidden transition-all duration-300 flex flex-col md:flex-row items-center shadow-xl group cursor-pointer ${
              darkMode ? 'bg-brand-card border-brand-border hover:border-[#ff0055]' : 'bg-white border-slate-200 hover:border-[#ff0055]'
            }`}>
              <div className="w-full md:w-80 h-52 md:h-auto self-stretch overflow-hidden relative shrink-0 border-r border-brand-border">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 bg-[#ff0055] text-white font-bold text-xs uppercase px-2.5 py-1 rounded shadow">
                  {article.category}
                </span>
              </div>

              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className={`flex items-center gap-2 text-xs font-mono mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    <Calendar size={13} />
                    <span>{article.date}</span>
                  </div>
                  <h3 className={`text-xl md:text-2xl font-bold mb-3 group-hover:text-[#ff3377] transition-colors leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {article.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-4 line-clamp-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {article.excerpt}
                  </p>
                </div>

                <div className={`flex flex-wrap items-center justify-between gap-4 pt-4 border-t text-xs font-mono ${
                  darkMode ? 'border-brand-border text-slate-400' : 'border-slate-200 text-slate-500'
                }`}>
                  <span className={darkMode ? 'text-white font-semibold' : 'text-slate-900 font-semibold'}>{article.author}</span>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1"><Clock size={13} /> {article.readTime}</span>
                    <span className="flex items-center gap-1"><Eye size={13} /> {article.views}</span>
                    <span className="flex items-center gap-1"><Heart size={13} /> {article.likes}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

    </div>
  );
}