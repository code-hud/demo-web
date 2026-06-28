import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QuestBoard } from './pages/QuestBoard';
import { QuestDetail } from './pages/QuestDetail';
import './tokens.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<QuestBoard />} />
        <Route path="/quest/checkout-meltdown" element={<QuestDetail />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
