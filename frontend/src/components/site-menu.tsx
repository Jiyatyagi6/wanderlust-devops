import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '@/components/logo';
import ThemeToggle from '@/components/theme-toggle-button';

export const menuLinks = [
  { label: 'Destinations', to: '/#destinations' },
  { label: 'Travel tips', to: '/#tips' },
  { label: 'Stories', to: '/#stories' },
  { label: 'About', to: '/about' },
];

// The same menu on every page
export default function SiteMenu() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-dark absolute inset-x-4 top-6 z-20 rounded-[2rem] px-4 py-1 text-night-50 md:inset-x-8 md:px-5 lg:inset-x-16">
      <div className="flex items-center justify-between">
        <Link to="/" aria-label="Wanderlust home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm lg:flex">
          {menuLinks.map(({ label, to }) => (
            <Link key={to} to={to} className="transition-colors hover:text-coral-300">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-6">
          <ThemeToggle />
          <button
            type="button"
            className="btn-brand btn my-1 hidden md:inline-block"
            onClick={() => navigate('/add-blog')}
          >
            Create post
          </button>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid h-12 w-10 place-items-center lg:hidden"
            onClick={() => setOpen(!open)}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7 stroke-current"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'}
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-white/15 flex flex-col border-t py-2 lg:hidden">
          {[...menuLinks, { label: 'Write a story', to: '/add-blog' }].map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className="rounded-lg px-2 py-3 hover:bg-white/10"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
