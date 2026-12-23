import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import ReactGA from 'react-ga4';
import App from './App';
import './styles/site.css';

ReactGA.initialize('G-4E9K5WNZKG');
const root = document.getElementById('root');
if (!root) throw new Error('Missing React root element');
createRoot(root).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>);
