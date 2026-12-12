import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  ['/', 'Home'],
  ['/elections', 'Elections'],
  ['/results', 'Results'],
  ['/about', 'About'],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);
  const menuButton = useRef(null);

  function handleKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="bg-slate-900 text-white border-b border-slate-700" onKeyDown={handleKeyDown}>
      <div className="page-shell flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-3">
        <Link to="/" className="text-xl font-bold tracking-tight" onClick={() => setMenuOpen(false)}>
          E<span className="text-yellow-400">‑Vote</span>
        </Link>
        <button
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          className="ml-auto min-h-11 rounded-lg border border-slate-500 px-3 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav id="main-navigation" aria-label="Main navigation" className={`${menuOpen ? 'flex' : 'hidden'} order-last w-full flex-col gap-1 md:order-none md:flex md:w-auto md:flex-row`}>
          {links.map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              end
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `block rounded-lg px-3 py-3 text-sm font-medium ${isActive ? 'bg-slate-800 text-yellow-300' : 'text-slate-100 hover:bg-slate-800'}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <button type="button" aria-pressed={walletConnected} className="primary-action text-sm" onClick={() => setWalletConnected(value => !value)}>
          {walletConnected ? 'Demo connected' : 'Demo wallet'}
        </button>
      </div>
    </header>
  );
}
