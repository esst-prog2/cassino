import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { App } from './ui/App';
import './ui/stilus.css';

const gyoker = document.getElementById('app');
if (!gyoker) throw new Error('Hiányzik az alkalmazás gyökérelem.');

createRoot(gyoker).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
