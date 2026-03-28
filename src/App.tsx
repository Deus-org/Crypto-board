import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import CoinsPage from './pages/CoinsPage';
import CoinPage from './pages/CoinPage';
import FavoritesPage from './pages/FavoritesPage';
import GeneralNewsPage from './pages/GeneralNewsPage';

function App() {
  return (
    <BrowserRouter basename="/Crypto-board">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/coins" element={<CoinsPage />} />
        <Route path="/coin/:id" element={<CoinPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/news" element={<GeneralNewsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;