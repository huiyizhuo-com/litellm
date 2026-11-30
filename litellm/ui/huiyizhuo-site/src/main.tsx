import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

const root = document.getElementById('root');
if (root) {
  const application = <App path={window.location.pathname} />;
  if (root.hasChildNodes()) hydrateRoot(root, application);
  else createRoot(root).render(application);
}
