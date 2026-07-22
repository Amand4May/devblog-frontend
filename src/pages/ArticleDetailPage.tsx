import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Eye, Heart, MessageSquare, Send } from 'lucide-react';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  date: string;
  content: string;
}

export function ArticleDetailPage() {
  const { id } = useParams();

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
  const [likesCount, setLikesCount] = useState(45);
  const [hasLiked, setHasLiked] = useState(false);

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
            Desenvolvimento Web
          </span>
          <span className="text-slate-300 dark:text-brand-border">•</span>
          <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Calendar size={14} /> 21 Jul 2026
          </span>
          <span className="text-slate-300 dark:text-brand-border">•</span>
          <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Clock size={14} /> 12 min de leitura
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-6 leading-tight text-slate-900 dark:text-white">
          Integrando IoT com React: O caso prático do controle via Web
        </h1>

        <div className="flex items-center justify-between py-6 border-y border-slate-200 dark:border-brand-border mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 dark:border-brand-border">
              <img src="https://github.com/shadcn.png" alt="Autor" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Amanda S.</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">Engenheira de Computação</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5"><Eye size={16} /> 342 views</span>
            <button 
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                hasLiked 
                  ? 'bg-[#ff0055]/10 border-[#ff0055] text-[#ff0055]' 
                  : 'bg-white border-slate-200 dark:bg-brand-card dark:border-brand-border hover:border-[#ff0055]'
              }`}
            >
              <Heart size={16} className={hasLiked ? 'fill-[#ff0055]' : ''} /> {likesCount}
            </button>
          </div>
        </div>

        {/* Imagem de Capa */}
        <div className="w-full h-[380px] rounded-2xl overflow-hidden mb-10 border border-slate-200 dark:border-brand-border shadow-lg">
          <img 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop" 
            alt="Capa do Artigo" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Corpo do Artigo (Conteúdo simulado) */}
        <div className="prose dark:prose-invert max-w-none space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-base md:text-lg">
          <p>
            A integração entre sistemas embarcados e aplicações web modernas tem se tornado um padrão de mercado fundamental para soluções de automação e telemetria. Neste artigo, exploraremos como estruturar o front-end utilizando React.js para se comunicar de forma fluida com microcontroladores.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-4">Arquitetura de Comunicação em Tempo Real</h2>
          <p>
            Utilizando protocolos leves e eficientes, garantimos que o painel web reflita instantaneamente o estado atual do hardware, permitindo ajustes precisos e visualização de métricas críticas sem latência perceptível.
          </p>
          <div className="p-6 rounded-xl font-mono text-xs md:text-sm bg-slate-900 text-slate-200 dark:bg-[#100508] border border-slate-800 dark:border-brand-border my-6">
            <code>{`// Exemplo de payload WebSocket para o ESP32\nconst payload = {\n  device: 'ESP32_ACTUATOR_01',\n  state: 'ON',\n  timestamp: Date.now()\n};`}</code>
          </div>
          <p>
            Com essa abordagem estruturada, conseguimos escalar o projeto adicionando novos sensores e telas de controle sem comprometer a performance geral do sistema.
          </p>
        </div>
      </article>

      {/* Seção de Comentários */}
      <section className="border-t border-slate-200 dark:border-brand-border pt-12">
        <h3 className="text-2xl font-black mb-8 flex items-center gap-3 text-slate-900 dark:text-white">
          <MessageSquare size={22} className="text-[#ff0055]" />
          Discussão ({comments.length})
        </h3>

        {/* Formulário de Novo Comentário */}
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

        {/* Lista de Comentários */}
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