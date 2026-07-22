import type { Article } from '../types/article';
import { Calendar, Clock, Eye, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ArticleCardProps {
  article: Article & { 
    content?: string;
    excerpt?: string; 
    created_at?: string; 
    category?: string; 
    author?: string; 
    authorAvatar?: string; 
    authorBio?: string;    
    imageUrl?: string;
    date?: string;
    readTime?: string;
  };
  viewMode?: 'grid' | 'list';
}

export function ArticleCard({ article, viewMode = 'grid' }: ArticleCardProps) {
  const isList = viewMode === 'list';

  // Tratamento da data
  const formattedDate = article.created_at 
    ? new Date(article.created_at).toLocaleDateString('pt-BR') 
    : article.date || 'Data desconhecida';

  // Tratamento do resumo
  const displayExcerpt = article.excerpt || (article.content ? article.content.substring(0, 120) + '...' : 'Leia mais sobre este assunto...');

  const displayViews = article.views || ((Number(article.id) * 123) % 800 + 100); 
  const displayLikes = article.likes || ((Number(article.id) * 42) % 150 + 15);   
  const wordsCount = article.content ? article.content.trim().split(/\s+/).length : 50;
  const calculatedMinutes = Math.ceil(wordsCount / 200);
  const displayReadTime = `${calculatedMinutes} min`;

  return (
    <Link 
      to={`/artigos/${article.id}`} 
      className={`group flex bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all dark:bg-brand-card dark:border-brand-border ${
        isList ? 'flex-col md:flex-row' : 'flex-col h-full'
      }`}
    >
      {/* Imagem e Badge */}
      <div className={`relative overflow-hidden shrink-0 border-slate-200 dark:border-brand-border ${
        isList ? 'w-full md:w-2/5 lg:w-[340px] h-52 md:h-auto border-b md:border-b-0 md:border-r' : 'w-full h-52 border-b'
      }`}>
        <img 
          src={
            article.imageUrl 
              ? (article.imageUrl.startsWith('http') 
                  ? article.imageUrl 
                  : `http://localhost:3000${article.imageUrl}`)
              : 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop'
          } 
          alt={article.title} 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
        {!isList && (
          <span className="absolute top-4 left-4 bg-[#ff0055] text-white text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider z-10 shadow-lg">
            {article.category || 'Tecnologia'}
          </span>
        )}
      </div>
      
      {/* Conteúdo do Card */}
      <div className="p-6 md:p-8 flex flex-col flex-1">
        
        {/* Header */}
        {isList ? (
          <div className="flex items-center justify-between mb-4">
            <span className="bg-slate-100 text-slate-600 dark:bg-[#1a0f14] dark:text-slate-300 text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-wider border border-slate-200 dark:border-brand-border">
              {article.category || 'Tecnologia'}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Calendar size={14}/> {formattedDate}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 mb-4">
            <span className="flex items-center gap-1.5"><Calendar size={14}/> {formattedDate}</span>
          </div>
        )}
        
        {/* Título e Resumo */}
        <div className="mb-6 flex-1">
          <h3 className={`font-extrabold text-slate-900 dark:text-white group-hover:text-[#ff0055] transition-colors ${
            isList ? 'text-2xl mb-3 leading-tight' : 'text-xl mb-3 line-clamp-2'
          }`}>
            {article.title}
          </h3>
          
          <p className={`text-sm text-slate-600 dark:text-slate-400 leading-relaxed ${
            isList ? 'line-clamp-3' : 'line-clamp-3'
          }`}>
            {displayExcerpt}
          </p>
        </div>

        {/* Footer do Card com Avatar, Nome, Bio e Estatísticas */}
        <div className="flex items-center justify-between mt-auto pt-5 border-t border-slate-100 dark:border-brand-border/50 text-xs font-mono text-slate-500 dark:text-slate-400">
          
          {/* Autor (Foto + Nome + Bio) */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 dark:border-brand-border shrink-0 bg-slate-100 dark:bg-brand-bg">
              <img 
                src={article.authorAvatar || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"} 
                alt={article.author || 'Usuário'} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-900 dark:text-white text-xs">
                {article.author || 'Autor(a)'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 max-w-[150px] md:max-w-[180px]">
                {article.authorBio || 'Membro do DevBlog'}
              </span>
            </div>
          </div>

          {/* Estatísticas (Tempo de leitura, Views, Likes) */}
          <div className="flex items-center gap-4 md:gap-5">
            <span className="flex items-center gap-1.5"><Clock size={14} /> {displayReadTime}</span>
            <span className="flex items-center gap-1.5"><Eye size={14} /> {displayViews}</span>
            <span className="flex items-center gap-1.5 group-hover:text-[#ff0055] transition-colors"><Heart size={14} /> {displayLikes}</span>
          </div>

        </div>

      </div>
    </Link>
  );
}