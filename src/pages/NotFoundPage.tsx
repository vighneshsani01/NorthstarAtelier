import { Link } from 'react-router-dom';
import PageTransition from '../components/ui/PageTransition';

function NotFoundPage(): JSX.Element {
  return (
    <PageTransition className="content-shell">
      <div className="glass-panel px-6 py-14 text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-5xl text-slate-900 dark:text-white">Page not found</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
          The page you were trying to reach does not exist in this storefront.
        </p>
        <Link to="/" className="button-primary mt-6">
          Return home
        </Link>
      </div>
    </PageTransition>
  );
}

export default NotFoundPage;
