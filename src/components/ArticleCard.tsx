interface ArticleCardProps {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  imageUrl?: string; // Opcional: se passar imagem, vira card de destaque
}

export function ArticleCard({ title, excerpt, category, date, author, imageUrl }: ArticleCardProps) {
  return (
    <article className="bg-brand-card border border-brand-border rounded-lg overflow-hidden hover:border-brand-500 transition-all duration-300 group cursor-pointer flex flex-col h-full shadow-lg">
      
      {imageUrl && (
        <div className="h-48 w-full bg-brand-bg overflow-hidden relative">
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90" 
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-center mb-4">
          <span className="bg-brand-bg text-brand-400 text-xs font-semibold px-2.5 py-1 rounded border border-brand-border font-mono">
            {category}
          </span>
          <span className="text-slate-500 text-xs font-mono">{date}</span>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors leading-snug">
          {title}
        </h3>
        
        <p className="text-slate-400 text-sm mb-6 flex-1 leading-relaxed">
          {excerpt}
        </p>
        
        <div className="flex justify-between items-center pt-4 border-t border-brand-border text-slate-500 text-xs font-medium">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-brand-bg border border-brand-border flex items-center justify-center text-white font-bold text-[10px]">
              {author.charAt(0)}
            </div>
            <span className="text-slate-300">{author}</span>
          </div>
          <div className="flex gap-4 font-mono text-[11px]">
            <span>⏳ 5 min</span>
            <span>👁️ 1.2k</span>
          </div>
        </div>
      </div>
    </article>
  );
}