import TwitterIcon from '@mui/icons-material/Twitter';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-700">
      <div className="page-shell flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6 text-sm">
        <div>
          <p className="font-semibold text-white">E‑Vote</p>
          <p className="mt-1">Practice ballots and illustrative election data.</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          <Link to="/about" className="hover:text-yellow-300">About</Link>
          <a href="https://x.com/Abubakrlawal" target="_blank" rel="noopener noreferrer" aria-label="Luminous on X" className="hover:text-yellow-300">
            <TwitterIcon aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
