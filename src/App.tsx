import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ArticlesPage } from './pages/ArticlesPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { EditorPage } from './pages/EditorPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { CreateArticlePage } from './pages/CreateArticle';

export function App() {
  return (
    <div className="min-h-screen transition-colors duration-300 bg-slate-50 text-slate-900 dark:bg-[#0f0709] dark:text-white flex flex-col">
      <Header />

      <main className="flex-1">
        <Routes>
          {/* Rotas Públicas */}
          <Route path="/" element={<HomePage />} />
          <Route path="/artigos" element={<ArticlesPage />} />
          <Route path="/artigos/:id" element={<ArticleDetailPage />} />

          <Route path="/login" element={<AuthPage initialMode="login" />} />
          <Route path="/cadastro" element={<AuthPage initialMode="register" />} />

          {/* Rotas Protegidas (Dashboard & Área Logada) */}
          <Route path="/perfil" element={<ProfileSettingsPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/perfil" element={<ProfileSettingsPage />} />
          <Route path="/dashboard/novo-artigo" element={<EditorPage />} />
          <Route path="/dashboard/editar/:id" element={<EditorPage />} />
          <Route path="/dashboard/novo-artigo" element={<CreateArticlePage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}