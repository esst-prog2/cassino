import { jsx as _jsx } from "react/jsx-runtime";
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { App } from './ui/App';
import './ui/stilus.css';
const gyoker = document.getElementById('app');
if (!gyoker)
    throw new Error('Hiányzik az alkalmazás gyökérelem.');
createRoot(gyoker).render(_jsx(StrictMode, { children: _jsx(HashRouter, { children: _jsx(App, {}) }) }));
