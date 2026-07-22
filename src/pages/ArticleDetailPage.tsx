import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Eye, Heart, MessageSquare, Send, Loader2 } from 'lucide-react';
import { api } from '../services/api';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  date: string;
  content: string;
}

interface Article {
  id: number;
  title: string;
  content: string;
  imageUrl?: string;
  category?: string;
  author?: string;
  authorAvatar?: string; // Adicionado aqui
  authorBio?: string;    // Adicionado aqui
  created_at: string;
  views?: number;
  likes?: number;
  readTime?: string;
}

export function ArticleDetailPage() {
  const { id } = useParams();

  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  // Estado para os comentários da tela
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'Carlos Eduardo',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop',
      date: 'Há 2 horas',
      content: 'Excelente artigo! Consegui aplicar essa mesma lógica de comunicação com o ESP32 no meu projeto da faculdade.'
    },
    {
      id: '2',
      author: 'Mariana Souza',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
      date: 'Ontem',
      content: 'Muito bom ver detalhes práticos sobre essa stack. Parabéns pela iniciativa!'
    }
  ]);

  const [newCommentText, setNewCommentText] = useState('');
  
  // O likesCount agora começa em 0 (será preenchido no useEffect)
  const [likesCount, setLikesCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    api.get(`/articles/${id}`)
      .then(response => {
        const fetchedArticle = response.data;

        console.log("NOME DA IMAGEM NO BANCO:", fetchedArticle.imageUrl);

        setArticle(fetchedArticle);
        
        // Define o número inicial de likes baseado no banco OU na fórmula (igual ao card)
        const initialLikes = fetchedArticle.likes || ((fetchedArticle.id * 42) % 150 + 15);
        setLikesCount(initialLikes);
      })
      .catch(error => {
        console.error('Erro ao buscar detalhes do artigo:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment: Comment = {
      id: Date.now().toString(),
      author: 'Amanda S. (Você)',
      avatar: 'https://github.com/shadcn.png',
      date: 'Agora mesmo',
      content: newCommentText
    };

    setComments([newComment, ...comments]);
    setNewCommentText('');
  };

  const handleLike = () => {
    if (!hasLiked) {
      setLikesCount(prev => prev + 1);
      setHasLiked(true);
    } else {
      setLikesCount(prev => prev - 1);
      setHasLiked(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32 flex-1">
        <Loader2 className="animate-spin text-[#ff0055]" size={36} />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="text-center py-32 flex-1">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Artigo não encontrado</h2>
        <Link to="/artigos" className="text-[#ff0055] hover:underline font-medium">Voltar para artigos</Link>
      </div>
    );
  }

  // --- MÁGICA DOS NÚMEROS (Igual ao Card) ---
  const displayViews = article.views || ((article.id * 123) % 800 + 100);
  const displayReadTime = article.readTime || `${(article.id % 5) + 3} min`;
  
  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12 flex-1 flex flex-col">
      
      {/* Botão Voltar */}
      <div className="mb-8">
        <Link 
          to="/artigos" 
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Voltar para artigos
        </Link>
      </div>

      {/* Cabeçalho do Artigo */}
      <article className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="bg-[#ff0055]/10 text-[#ff0055] text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider font-mono">
            {article.category || 'Tecnologia'}
          </span>
          <span className="text-slate-300 dark:text-brand-border">•</span>
          <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Calendar size={14} /> {new Date(article.created_at).toLocaleDateString('pt-BR')}
          </span>
          <span className="text-slate-300 dark:text-brand-border">•</span>
          <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
            {/* Aplicando a variável de tempo de leitura */}
            <Clock size={14} /> {displayReadTime} de leitura
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-6 leading-tight text-slate-900 dark:text-white">
          {article.title}
        </h1>

        <div className="flex items-center justify-between py-6 border-y border-slate-200 dark:border-brand-border mb-8">
          <div className="flex items-center gap-3">
            {/* Avatar do Autor Dinâmico */}
            <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-brand-border bg-slate-100 dark:bg-brand-bg shrink-0">
              <img 
                src={article.authorAvatar || "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"} 
                alt={article.author || 'Usuário'} 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{article.author || 'Amanda May'}</p>
              {/* Biografia do Autor Dinâmica */}
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                {article.authorBio || 'Engenheira de Computação'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
            {/* Aplicando a variável de views */}
            <span className="flex items-center gap-1.5"><Eye size={16} /> {displayViews} views</span>
            <button 
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                hasLiked 
                  ? 'bg-[#ff0055]/10 border-[#ff0055] text-[#ff0055]' 
                  : 'bg-white border-slate-200 dark:bg-brand-card dark:border-brand-border hover:border-[#ff0055]'
              }`}
            >
              {/* O likesCount já foi inicializado com a fórmula no useEffect */}
              <Heart size={16} className={hasLiked ? 'fill-[#ff0055]' : ''} /> {likesCount}
            </button>
          </div>
        </div>

        {/* Imagem de Capa */}
        {article.imageUrl && (
          <div className="w-full h-[380px] rounded-2xl overflow-hidden mb-10 border border-slate-200 dark:border-brand-border shadow-lg">
            <img 
              src={article.imageUrl.startsWith('http') 
                ? article.imageUrl 
                : `http://localhost:3000${article.imageUrl}`} 
              alt={article.title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Corpo do Artigo */}
        <div className="prose dark:prose-invert max-w-none space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-base md:text-lg whitespace-pre-wrap">
          <p>{article.content}</p>
        </div>
      </article>

      {/* Seção de Comentários */}
      <section className="border-t border-slate-200 dark:border-brand-border pt-12">
        <h3 className="text-2xl font-black mb-8 flex items-center gap-3 text-slate-900 dark:text-white">
          <MessageSquare size={22} className="text-[#ff0055]" />
          Discussão ({comments.length})
        </h3>

        <form onSubmit={handleAddComment} className="mb-10">
          <div className="border rounded-2xl p-4 bg-white border-slate-200 dark:bg-brand-card dark:border-brand-border shadow-sm">
            <textarea 
              value={newCommentText}
              onChange={(e) => setNewCommentText(e.target.value)}
              placeholder="Deixe seu comentário ou dúvida sobre o artigo..." 
              className="w-full bg-transparent resize-none focus:outline-none text-sm text-slate-900 dark:text-white placeholder-slate-400 h-24"
              required
            />
            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-brand-border/50">
              <span className="text-xs font-mono text-slate-400">Padrão Markdown suportado</span>
              <button 
                type="submit"
                className="bg-[#ff0055] hover:bg-[#e0004c] text-white px-5 py-2 rounded-xl text-sm font-bold shadow-[0_0_12px_rgba(255,0,85,0.3)] transition-all flex items-center gap-2 cursor-pointer"
              >
                <Send size={14} /> Comentar
              </button>
            </div>
          </div>
        </form>

        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="p-6 rounded-2xl border bg-white border-slate-200 dark:bg-brand-card dark:border-brand-border shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-brand-border">
                <img src={comment.avatar} alt={comment.author} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{comment.author}</h4>
                  <span className="text-xs font-mono text-slate-400">{comment.date}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {comment.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}