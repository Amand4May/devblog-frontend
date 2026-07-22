import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';

export function EditorPage() {
  const { id } = useParams(); // Se tiver ID, estamos no modo de Edição
  const navigate = useNavigate();
  const isEditing = !!id;

  // Estados do formulário
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Desenvolvimento Web');
  const [excerpt, setExcerpt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [content, setContent] = useState('');

  // Simulando o carregamento de dados se for modo de edição
  useEffect(() => {
    if (isEditing) {
      // Em um app real, aqui faríamos um fetch() para o back-end usando o ID
      setTitle('Integrando IoT com React: O caso prático do controle via Web');
      setCategory('Desenvolvimento Web');
      setExcerpt('Como arquitetar o front-end perfeito para se comunicar em tempo real com microcontroladores ESP32 e criar interfaces responsivas.');
      setImageUrl('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop');
      setContent('Aqui entraria o conteúdo completo do artigo em Markdown ou HTML...');
    }
  }, [isEditing]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui enviaremos os dados para o back-end futuramente
    console.log('Salvando artigo:', { title, category, excerpt, imageUrl, content });
    
    // Simula salvamento e volta pro dashboard
    alert(isEditing ? 'Artigo atualizado com sucesso!' : 'Artigo criado com sucesso!');
    navigate('/dashboard');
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
          onClick={handleSubmit}
          className="bg-[#ff0055] hover:bg-[#e0004c] text-white px-6 py-2.5 rounded-xl font-bold shadow-[0_0_15px_rgba(255,0,85,0.3)] transition-all flex items-center gap-2 cursor-pointer"
        >
          <Save size={18} /> Publicar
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
          <label className="text-xs font-mono text-slate-500 dark:text-slate-400">URL da Imagem de Capa</label>
          <div className="relative">
            <ImageIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="url" 
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..." 
              className="w-full border rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-[#ff0055] transition-colors bg-white border-slate-300 text-slate-900 placeholder-slate-300 dark:bg-[#100508] dark:border-brand-border dark:text-white dark:placeholder-slate-700"
            />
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