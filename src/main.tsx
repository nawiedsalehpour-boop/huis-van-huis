/**
 * @file src/main.tsx
 * @description Client bootstrap entrypoint mounting the root React application inside StrictMode.
 */

import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
