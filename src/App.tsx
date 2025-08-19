import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TokensPage from './pages/TokensPage';
import CreateTokenPage from './pages/CreateTokenPage';
import TokenPage from './pages/TokenPage';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-dark-primary text-text-primary">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tokens" element={<TokensPage />} />
          <Route path="/create" element={<CreateTokenPage />} />
          <Route path="/token/:address" element={<TokenPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;