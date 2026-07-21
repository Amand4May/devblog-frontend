import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-brand-bg border-t border-brand-border text-stone-400 pt-12 pb-6 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        
        {/* Esquerda: Logo e Descrição */}
        <div className="max-w-sm">
      <a href="/" className="hover:opacity-80 transition-opacity">
        <Logo />
      </a>
          <p className="text-sm leading-relaxed">
            Seu portal de tecnologia com artigos, tutoriais e novidades do mundo tech.
          </p>
        </div>

        {/* Direita: Links de Navegação */}
        <div className="flex gap-12">
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Navegação</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><a href="#" className="hover:text-rose-400 transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Artigos</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Dashboard</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Direitos Autorais */}
      <div className="mt-12 text-center text-xs border-t border-brand-border pt-6">
        © 2026 DevBlog. Todos os direitos reservados.
      </div>
    </footer>
  );
}