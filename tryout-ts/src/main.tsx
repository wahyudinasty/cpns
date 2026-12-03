import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Font & ikon dibundel lokal (tanpa CDN)
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-500.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/poppins/latin-800.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './styles/global.css';

import App from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Elemen #root tidak ditemukan');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
