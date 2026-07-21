import type { Article } from '../types/article';
import { Calendar, Clock, Eye, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ArticleCardProps {
  article: Article;
  viewMode?: 'grid' | 'list';
}

export function ArticleCard({ article, viewMode = 'grid' }: ArticleCardProps) {
  const isList = viewMode === 'list';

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
          src={article.imageUrl} 
          alt={article.title} 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
        {!isList && (
          <span className="absolute top-4 left-4 bg-[#ff0055] text-white text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider z-10 shadow-lg">
            {article.category}
          </span>
        )}
      </div>
      
      {/* Conteúdo do Card */}
      <div className="p-6 md:p-8 flex flex-col flex-1">
        
        {/* Header: Categoria e Data */}
        {isList ? (
          <div className="flex items-center justify-between mb-4">
            <span className="bg-slate-100 text-slate-600 dark:bg-[#1a0f14] dark:text-slate-300 text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-wider border border-slate-200 dark:border-brand-border">
              {article.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Calendar size={14}/> {article.date}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 mb-4">
            <span className="flex items-center gap-1.5"><Calendar size={14}/> {article.date}</span>
          </div>
        )}
        
        {/* Título e Resumo */}
        <div className="mb-6">
          <h3 className={`font-extrabold text-slate-900 dark:text-white group-hover:text-[#ff0055] transition-colors ${
            isList ? 'text-2xl mb-3 leading-tight' : 'text-xl mb-3 line-clamp-2'
          }`}>
            {article.title}
          </h3>
          
          <p className={`text-sm text-slate-600 dark:text-slate-400 leading-relaxed ${
            isList ? 'line-clamp-3' : 'line-clamp-3'
          }`}>
            {article.excerpt}
          </p>
        </div>

        {/* Footer do Card (Com ícones de métricas) */}
        {isList && (
          <div className="flex items-center justify-between mt-auto pt-5 border-t border-slate-100 dark:border-brand-border/50 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">{article.author}</span>
            <div className="flex items-center gap-4 md:gap-5">
              <span className="flex items-center gap-1.5"><Clock size={14} /> {article.readTime}</span>
              <span className="flex items-center gap-1.5"><Eye size={14} /> {article.views}</span>
              <span className="flex items-center gap-1.5 group-hover:text-[#ff0055] transition-colors"><Heart size={14} /> {article.likes}</span>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}