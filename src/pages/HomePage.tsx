import { Hero } from '../components/Hero';
import { Newsletter } from '../components/Newsletter';
import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <>
      <Hero />

      {/* Destaques da Semana */}
      <section className="w-full max-w-7xl mx-auto px-6 py-12">
        <h2 className="font-black text-2xl uppercase tracking-widest mb-8 flex items-center gap-3 text-slate-900 dark:text-white">
          <span className="w-3.5 h-3.5 bg-[#ff0055] animate-pulse rounded-full shadow-[0_0_10px_#ff0055]"></span>
          Destaques da Semana
        </h2>

        {/* Artigo Principal */}
        <Link 
          to="/artigos"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group cursor-pointer mb-14 border-2 p-6 md:p-8 rounded-2xl transition-all duration-300 shadow-xl bg-white border-slate-200 hover:border-[#ff0055] dark:bg-brand-card dark:border-brand-border dark:hover:border-[#ff0055]"
        >
          <div className="lg:col-span-6 w-full h-[300px] md:h-[360px] overflow-hidden rounded-xl relative border border-slate-200 dark:border-brand-border">
            <img 
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop" 
              alt="Placa de circuito" 
              className="w-full h-full object-cover mix-blend-luminosity opacity-85 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-3 left-3 bg-[#ff0055] text-white font-bold text-xs uppercase px-3 py-1 tracking-wider rounded shadow">
              DESTAQUE PRINCIPAL
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-[#ff3377] font-mono text-xs mb-3 font-bold uppercase tracking-wider">IoT & Hardware</span>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4 leading-tight group-hover:text-[#ff3377] transition-colors text-slate-900 dark:text-white">
              Integrando IoT com React: O caso prático do controle via Web
            </h3>
            <p className="text-sm md:text-base mb-6 leading-relaxed text-slate-600 dark:text-slate-300">
              Como arquitetar o front-end perfeito para se comunicar em tempo real com microcontroladores ESP32 e criar interfaces responsivas para automação de hardware.
            </p>
            
            <div className="flex items-center gap-3 text-xs md:text-sm font-mono pt-4 border-t text-slate-500 border-slate-200 dark:text-slate-400 dark:border-brand-border">
              <span className="font-semibold text-slate-900 dark:text-white">Amanda S.</span>
              <span>/</span>
              <span>21 Jul 2026</span>
              <span>/</span>
              <span>12 min de leitura</span>
            </div>
          </div>
        </Link>

        {/* 3 Cards Menores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { img: "1581092160607-ee22621dd758", tag: "Engenharia Automotiva", color: "cyan-400", title: "O desafio da calibração de sensores em chicotes elétricos", time: "Há 2 horas" },
            { img: "1551288049-bebda4e38f71", tag: "Back-office & Dados", color: "purple-400", title: "Automatizando manipulação de dados pesados usando SQL e VBA", time: "Há 5 horas" },
            { img: "1507238691740-187a5b1d37b8", tag: "Design de UI", color: "green-400", title: "Por que o Tailwind v4 está mudando a forma de criar componentes", time: "Ontem" }
          ].map((item, idx) => (
            <Link key={idx} to="/artigos" className={`group cursor-pointer border p-4 rounded-xl transition-all duration-300 flex flex-col justify-between shadow-md bg-white border-slate-200 hover:border-${item.color} dark:bg-brand-card dark:border-brand-border dark:hover:border-${item.color}`}>
              <div>
                <div className="w-full h-44 rounded-lg overflow-hidden mb-4 border border-slate-200 dark:border-brand-border">
                  <img src={`https://images.unsplash.com/photo-${item.img}?q=80&w=600&auto=format&fit=crop`} alt={item.tag} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <span className={`text-${item.color} font-mono text-xs mb-2 font-semibold block uppercase`}>{item.tag}</span>
                <h4 className="text-lg font-bold mb-2 transition-colors leading-snug text-slate-900 dark:text-white group-hover:opacity-80">
                  {item.title}
                </h4>
              </div>
              <div className="flex items-center justify-between text-xs font-mono mt-4 pt-4 border-t text-slate-500 border-slate-100 dark:text-slate-400 dark:border-brand-border">
                <span>{item.time}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

        {/* Últimos Artigos (Acervo) */}
      <section className="w-full max-w-7xl mx-auto px-6 py-12 border-t transition-colors border-slate-200 dark:border-brand-border">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-extrabold tracking-tight mb-1 text-slate-900 dark:text-white">Últimos Artigos</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Navegue pelas publicações e notas técnicas mais recentes.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { date: "18 Jul 2026", color: "text-[#ff3377]", border: "hover:border-[#ff0055]", title: "Desenvolvendo SmartBite: O alimentador pet com IoT", desc: "Bastidores da criação do projeto integrado com ESP32..." },
            { date: "10 Jul 2026", color: "text-cyan-400", border: "hover:border-cyan-400", title: "Otimizando performance de fTPM em processadores Ryzen", desc: "Soluções práticas e testes de estabilidade para resolver engasgos..." },
            { date: "02 Jul 2026", color: "text-purple-400", border: "hover:border-purple-400", title: "Fórmula SAE: Eletrônica embarcada na prática", desc: "Relatos sobre a montagem de chicotes elétricos e confiabilidade..." },
            { date: "28 Jun 2026", color: "text-green-400", border: "hover:border-green-400", title: "Arquitetura de microsserviços com Node.js e Docker", desc: "Como estruturar containers escaláveis para aplicações robustas..." }
          ].map((art, idx) => (
            <Link key={idx} to="/artigos" className={`border p-5 rounded-xl transition-colors cursor-pointer group shadow-sm bg-white border-slate-200 dark:bg-brand-card dark:border-brand-border ${art.border}`}>
              <span className={`text-xs font-mono mb-2 block ${art.color}`}>{art.date}</span>
              <h4 className="font-bold text-base transition-colors mb-2 text-slate-900 dark:text-white group-hover:text-inherit group-hover:opacity-80">{art.title}</h4>
              <p className="text-xs line-clamp-2 text-slate-600 dark:text-slate-400">{art.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}