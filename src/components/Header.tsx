import { Logo } from './Logo';

export function Header() {
  return (
    <header className="bg-brand-bg border-b border-brand-border text-white py-4 px-6 md:px-12 flex justify-between items-center sticky top-0 z-50">
      
      {/* Substituímos a logo antiga pelo componente novo! */}
      <a href="/" className="hover:opacity-80 transition-opacity">
        <Logo />
      </a>

      {/* Links Centrais (Escondidos no celular, visíveis no PC) */}
      <nav className="hidden md:flex gap-8 items-center text-sm text-stone-300">
        <a href="#" className="hover:text-rose-400 transition-colors">Home</a>
        <a href="#" className="hover:text-rose-400 transition-colors">Artigos</a>
      </nav>

      {/* Botões de Ação */}
      <div className="flex gap-4 items-center">
        <button className="text-sm text-stone-300 hover:text-white transition-colors">
          Entrar
        </button>
        <button className="bg-rose-500 hover:bg-rose-400 text-stone-950 font-semibold py-2 px-5 rounded-md transition-colors text-sm">
          Cadastrar
        </button>
      </div>
    </header>
  );
}