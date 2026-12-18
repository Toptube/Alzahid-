import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {initAutoAppUpdater} from './lib/appUpdateManager';

initAutoAppUpdater();

createRoot(document.getElementById('root')!).render(<App />);
