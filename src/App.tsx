/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigasi from './pages/komponen/Navigasi';
import Footer from './pages/komponen/Footer';
import MCContainer from './pages/mc/Container';
import KlienContainer from './pages/klien/Container';
import AdminPage from './pages/AdminPage';
import MusicPlayer from './pages/komponen/MusicPlayer';
import WelcomePopup from './pages/komponen/WelcomePopup';
import NotFound from './pages/NotFound';
import NetworkError from './pages/NetworkError';

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="flex flex-col min-h-screen">
      <NetworkError />
      {!isAdmin && <WelcomePopup />}
      {!isAdmin && <Navigasi />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<MCContainer />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/form/:slug" element={<KlienContainer isFormRoute={true} />} />
          <Route path="/:slug" element={<KlienContainer />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <MusicPlayer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
