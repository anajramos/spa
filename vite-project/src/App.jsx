import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Servicos from './pages/Servicos';
import Contato from './pages/Contato';
import Equipe from './pages/Equipe';
import NotFound from './pages/NotFound';
import './styles/App.css';

function App() {
  return (
    <BrowserRouter>
      <Header /> {/* O Header aparece em todas as páginas */}
      
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/equipe" element={<Equipe />} />
          {/* Rota para o Erro 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer /> {/* O Footer aparece em todas as páginas */}
    </BrowserRouter>
  );
}

export default App;