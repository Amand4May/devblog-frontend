import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Newsletter } from './components/Newsletter';
import { ArticlesPage } from './pages/ArticlesPage';

export function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [currentTab, setCurrentTab] = useState<'home' | 'articles'>('home');

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-[#0f0709] text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      {/* Header */}
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
      />

      {/* Conteúdo Dinâmico */}
      <main className="flex-1">
        {currentTab === 'home' ? (
          <>
            {/* 1. Hero */}
            <Hero darkMode={darkMode} />

            {/* 2. Destaques da Semana (Artigo Principal + Cards menores do acervo abaixo) */}
            <section className="w-full max-w-7xl mx-auto px-6 py-12">
              <h2 className={`font-black text-2xl uppercase tracking-widest mb-8 flex items-center gap-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                <span className="w-3.5 h-3.5 bg-[#ff0055] animate-pulse rounded-full shadow-[0_0_10px_#ff0055]"></span>
                Destaques da Semana
              </h2>

              {/* Artigo Principal (Horizontal) */}
              <div 
                onClick={() => setCurrentTab('articles')}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group cursor-pointer mb-14 border-2 p-6 md:p-8 rounded-2xl transition-all duration-300 shadow-xl ${
                  darkMode ? 'bg-brand-card border-brand-border hover:border-[#ff0055]' : 'bg-white border-slate-200 hover:border-[#ff0055]'
                }`}
              >
                <div className="lg:col-span-6 w-full h-[300px] md:h-[360px] overflow-hidden rounded-xl relative border border-brand-border">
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
                  <h3 className={`text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4 leading-tight group-hover:text-[#ff3377] transition-colors ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Integrando IoT com React: O caso prático do controle via Web
                  </h3>
                  <p className={`text-sm md:text-base mb-6 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    Como arquitetar o front-end perfeito para se comunicar em tempo real com microcontroladores ESP32 e criar interfaces responsivas para automação de hardware.
                  </p>
                  
                  <div className={`flex items-center gap-3 text-xs md:text-sm font-mono pt-4 border-t ${darkMode ? 'text-slate-400 border-brand-border' : 'text-slate-500 border-slate-200'}`}>
                    <span className={darkMode ? 'text-white font-semibold' : 'text-slate-900 font-semibold'}>Amanda S.</span>
                    <span>/</span>
                    <span>21 Jul 2026</span>
                    <span>/</span>
                    <span>12 min de leitura</span>
                  </div>
                </div>
              </div>

              {/* 3 Cards Menores Coloridos com Fotos embaixo (Estilo Acervo) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                <article onClick={() => setCurrentTab('articles')} className={`group cursor-pointer border p-4 rounded-xl transition-all duration-300 flex flex-col justify-between shadow-md ${
                  darkMode ? 'bg-brand-card border-brand-border hover:border-cyan-400' : 'bg-white border-slate-200 hover:border-cyan-500'
                }`}>
                  <div>
                    <div className="w-full h-44 rounded-lg overflow-hidden mb-4 border border-brand-border">
                      <img src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=600&auto=format&fit=crop" alt="Automotiva" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <span className="text-cyan-400 font-mono text-xs mb-2 font-semibold block uppercase">Engenharia Automotiva</span>
                    <h4 className={`text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      O desafio da calibração de sensores em chicotes elétricos
                    </h4>
                  </div>
                  <div className={`flex items-center justify-between text-xs font-mono mt-4 pt-4 border-t ${darkMode ? 'text-slate-400 border-brand-border' : 'text-slate-500 border-slate-100'}`}>
                    <span>Há 2 horas</span>
                    <span>⏱ 5 min</span>
                  </div>
                </article>

                <article onClick={() => setCurrentTab('articles')} className={`group cursor-pointer border p-4 rounded-xl transition-all duration-300 flex flex-col justify-between shadow-md ${
                  darkMode ? 'bg-brand-card border-brand-border hover:border-purple-400' : 'bg-white border-slate-200 hover:border-purple-500'
                }`}>
                  <div>
                    <div className="w-full h-44 rounded-lg overflow-hidden mb-4 border border-brand-border">
                      <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" alt="Dados" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <span className="text-purple-400 font-mono text-xs mb-2 font-semibold block uppercase">Back-office & Dados</span>
                    <h4 className={`text-lg font-bold mb-2 group-hover:text-purple-400 transition-colors leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Automatizando manipulação de dados pesados usando SQL e VBA
                    </h4>
                  </div>
                  <div className={`flex items-center justify-between text-xs font-mono mt-4 pt-4 border-t ${darkMode ? 'text-slate-400 border-brand-border' : 'text-slate-500 border-slate-100'}`}>
                    <span>Há 5 horas</span>
                    <span>⏱ 7 min</span>
                  </div>
                </article>

                <article onClick={() => setCurrentTab('articles')} className={`group cursor-pointer border p-4 rounded-xl transition-all duration-300 flex flex-col justify-between shadow-md ${
                  darkMode ? 'bg-brand-card border-brand-border hover:border-green-400' : 'bg-white border-slate-200 hover:border-green-500'
                }`}>
                  <div>
                    <div className="w-full h-44 rounded-lg overflow-hidden mb-4 border border-brand-border">
                      <img src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop" alt="Design UI" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <span className="text-green-400 font-mono text-xs mb-2 font-semibold block uppercase">Design de UI</span>
                    <h4 className={`text-lg font-bold mb-2 group-hover:text-green-400 transition-colors leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Por que o Tailwind v4 está mudando a forma de criar componentes no React
                    </h4>
                  </div>
                  <div className={`flex items-center justify-between text-xs font-mono mt-4 pt-4 border-t ${darkMode ? 'text-slate-400 border-brand-border' : 'text-slate-500 border-slate-100'}`}>
                    <span>Ontem</span>
                    <span>⏱ 4 min</span>
                  </div>
                </article>

              </div>
            </section>

            {/* 3. Últimos Artigos com Carrossel */}
            <section className={`w-full max-w-7xl mx-auto px-6 py-12 border-t ${darkMode ? 'border-brand-border' : 'border-slate-200'}`}>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className={`text-3xl font-extrabold tracking-tight mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Últimos Artigos</h3>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Navegue pelas publicações e notas técnicas mais recentes.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className={`p-3 rounded-lg border transition-colors cursor-pointer ${darkMode ? 'bg-brand-card border-brand-border text-white hover:border-[#ff0055]' : 'bg-white border-slate-300 text-slate-800 hover:border-[#ff0055]'}`}>&lt;</button>
                  <button className={`p-3 rounded-lg border transition-colors cursor-pointer ${darkMode ? 'bg-brand-card border-brand-border text-white hover:border-[#ff0055]' : 'bg-white border-slate-300 text-slate-800 hover:border-[#ff0055]'}`}>&gt;</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div onClick={() => setCurrentTab('articles')} className={`border p-5 rounded-xl transition-colors cursor-pointer group shadow-sm ${darkMode ? 'bg-brand-card border-brand-border hover:border-[#ff0055]' : 'bg-white border-slate-200 hover:border-[#ff0055]'}`}>
                  <span className="text-xs font-mono text-[#ff3377] mb-2 block">18 Jul 2026</span>
                  <h4 className={`font-bold text-base group-hover:text-[#ff3377] transition-colors mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Desenvolvendo SmartBite: O alimentador pet com IoT</h4>
                  <p className={`text-xs line-clamp-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Bastidores da criação do projeto integrado com ESP32...</p>
                </div>
                <div onClick={() => setCurrentTab('articles')} className={`border p-5 rounded-xl transition-colors cursor-pointer group shadow-sm ${darkMode ? 'bg-brand-card border-brand-border hover:border-[#ff0055]' : 'bg-white border-slate-200 hover:border-[#ff0055]'}`}>
                  <span className="text-xs font-mono text-cyan-400 mb-2 block">10 Jul 2026</span>
                  <h4 className={`font-bold text-base group-hover:text-cyan-400 transition-colors mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Otimizando performance de fTPM em processadores Ryzen</h4>
                  <p className={`text-xs line-clamp-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Soluções práticas e testes de estabilidade para resolver engasgos...</p>
                </div>
                <div onClick={() => setCurrentTab('articles')} className={`border p-5 rounded-xl transition-colors cursor-pointer group shadow-sm ${darkMode ? 'bg-brand-card border-brand-border hover:border-[#ff0055]' : 'bg-white border-slate-200 hover:border-[#ff0055]'}`}>
                  <span className="text-xs font-mono text-purple-400 mb-2 block">02 Jul 2026</span>
                  <h4 className={`font-bold text-base group-hover:text-purple-400 transition-colors mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Fórmula SAE: Eletrônica embarcada na prática</h4>
                  <p className={`text-xs line-clamp-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Relatos sobre a montagem de chicotes elétricos e confiabilidade...</p>
                </div>
                <div onClick={() => setCurrentTab('articles')} className={`border p-5 rounded-xl transition-colors cursor-pointer group shadow-sm ${darkMode ? 'bg-brand-card border-brand-border hover:border-[#ff0055]' : 'bg-white border-slate-200 hover:border-[#ff0055]'}`}>
                  <span className="text-xs font-mono text-green-400 mb-2 block">28 Jun 2026</span>
                  <h4 className={`font-bold text-base group-hover:text-green-400 transition-colors mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Arquitetura de microsserviços com Node.js e Docker</h4>
                  <p className={`text-xs line-clamp-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Como estruturar containers escaláveis para aplicações robustas...</p>
                </div>
              </div>
            </section>

            {/* 4. Newsletter */}
            <Newsletter darkMode={darkMode} />
          </>
        ) : (
          <ArticlesPage darkMode={darkMode} />
        )}
      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} />

    </div>
  );
}