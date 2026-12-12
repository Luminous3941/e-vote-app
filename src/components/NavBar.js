import { Link, NavLink } from 'react-router-dom';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import BallotOutlined from '@mui/icons-material/BallotOutlined';
import BarChartOutlined from '@mui/icons-material/BarChartOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import WalletSignIn from './WalletSignIn';

const links = [
  ['/', 'Home', HomeOutlined],
  ['/elections', 'Elections', BallotOutlined],
  ['/results', 'Results', BarChartOutlined],
  ['/about', 'About', InfoOutlined],
];

export default function Navbar() {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-700">
      <div className="page-shell flex flex-wrap items-center justify-between gap-x-3 gap-y-3 py-3">
        <Link to="/" className="text-xl font-bold tracking-tight">
          E<span className="text-yellow-400">‑Vote</span>
        </Link>
        <nav aria-label="Main navigation" className="mobile-navigation fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-slate-700 bg-slate-900 md:static md:flex md:gap-1 md:border-0">
          {links.map(([path, label, Icon]) => (
            <NavLink
              key={path}
              to={path}
              end
              className={({ isActive }) => `flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 text-xs font-medium md:min-h-11 md:rounded-lg md:px-3 md:text-sm ${isActive ? 'bg-slate-800 text-yellow-300' : 'text-slate-100 hover:bg-slate-800'}`}
            >
              <Icon fontSize="small" aria-hidden="true" className="md:!hidden" />
              {label}
            </NavLink>
          ))}
        </nav>
        <WalletSignIn />
      </div>
    </header>
  );
}
