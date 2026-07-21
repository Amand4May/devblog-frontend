import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ArticleCard } from './components/ArticleCard';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-bg flex flex-col font-sans text-slate-100">
      <Header />
      
      <main className="flex-1 flex flex-col">
        <Hero />
        
        {/* Seção Editorial (The Verge) */}
        <section className="w-full max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Esquerda: Artigo Principal */}
            <div className="lg:col-span-8 group cursor-pointer">
              <div className="w-full h-[400px] md:h-[500px] bg-brand-card border-4 border-brand-border group-hover:border-brand-500 transition-colors duration-300 overflow-hidden relative mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop" 
                  alt="Placa de circuito" 
                  className="w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-brand-500 text-white font-bold text-xs uppercase px-3 py-1 tracking-wider">
                  Destaque
                </div>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight group-hover:text-brand-400 transition-colors">
                Integrando IoT com React: O caso prático do controle via Web
              </h2>
              <p className="text-slate-400 text-lg mb-6 leading-relaxed max-w-3xl">
                Como arquitetar o front-end perfeito para se comunicar em tempo real com microcontroladores ESP32 e criar interfaces responsivas para automação de hardware.
              </p>
              
              <div className="flex items-center gap-3 text-sm text-slate-500 font-mono">
                <span className="text-white font-semibold">Amanda S.</span>
                <span>/</span>
                <span>21 Jul 2026</span>
                <span>/</span>
                <span>12 min de leitura</span>
              </div>
            </div>

            {/* Direita: Feed Rápido */}
            <div className="lg:col-span-4 flex flex-col border-t-4 border-brand-border lg:border-t-0 lg:border-l-4 lg:pl-10 pt-10 lg:pt-0">
              <h3 className="text-white font-black text-2xl uppercase tracking-widest mb-8 flex items-center gap-2">
                <span className="w-3 h-3 bg-brand-500 animate-pulse"></span>
                Últimas
              </h3>

              <div className="flex flex-col gap-8">
                <article className="group cursor-pointer border-b border-brand-border pb-8">
                  <div className="text-brand-400 font-mono text-xs mb-2">Engenharia Automotiva</div>
                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-brand-400 transition-colors leading-snug">
                    O desafio da calibração de sensores em chicotes elétricos
                  </h4>
                  <p className="text-slate-500 text-sm font-mono">Há 2 horas</p>
                </article>

                <article className="group cursor-pointer border-b border-brand-border pb-8">
                  <div className="text-brand-400 font-mono text-xs mb-2">Back-office & Dados</div>
                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-brand-400 transition-colors leading-snug">
                    Automatizando manipulação de dados pesados usando SQL e VBA
                  </h4>
                  <p className="text-slate-500 text-sm font-mono">Há 5 horas</p>
                </article>

                <article className="group cursor-pointer">
                  <div className="text-brand-400 font-mono text-xs mb-2">Design de UI</div>
                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-brand-400 transition-colors leading-snug">
                    Por que o Tailwind v4 está mudando a forma de criar componentes no React
                  </h4>
                  <p className="text-slate-500 text-sm font-mono">Ontem</p>
                </article>
              </div>
            </div>

          </div>
        </section>

        {/* Seção de Cards Tradicionais (Grid de Artigos Recentes) */}
        <section className="w-full max-w-7xl mx-auto px-6 py-12 border-t border-brand-border">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Explorar Acervo</h2>
              <p className="text-slate-400">Todos os tutoriais, artigos e notas técnicas</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ArticleCard 
              title="Desenvolvendo SmartBite: O alimentador pet com IoT"
              excerpt="Bastidores da criação do projeto integrado com ESP32, painel web responsivo e automação completa."
              category="Embedded Systems"
              date="18 Jul 2026"
              author="Amanda S."
              imageUrl="https://images.unsplash.com/photo-1548767797-d8c844163c4c?q=80&w=600&auto=format&fit=crop"
            />
            <ArticleCard 
              title="Otimizando performance de fTPM em processadores Ryzen"
              excerpt="Soluções práticas e testes de estabilidade para resolver engasgos em sistemas operacionais modernos."
              category="Hardware & PC"
              date="10 Jul 2026"
              author="Amanda S."
              imageUrl="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=600&auto=format&fit=crop"
            />
            <ArticleCard 
              title="Fórmula SAE: Eletrônica embarcada na prática"
              excerpt="Relatos sobre a montagem de chicotes elétricos e confiabilidade de telemetria em veículos de competição."
              category="Engenharia"
              date="02 Jul 2026"
              author="Amanda S."
              imageUrl="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=600&auto=format&fit=crop"
            />
          </div>
        </section>

        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}

export default App;