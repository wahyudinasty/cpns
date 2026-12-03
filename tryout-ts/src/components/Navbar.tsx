import { useState } from 'react';
import { NAV_LINKS, SITE } from '../data/content';
import { useScrolled } from '../hooks';
import { Button, Icon, Logo } from './ui';

export function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <div className="wrap">
        <Logo href={SITE.home} />
        <button
          className="burger"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'x-lg' : 'list'} />
        </button>
        <div className={`menu${open ? ' open' : ''}`} id="menu">
          <ul className="links">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={link.active ? 'on' : undefined}
                  aria-current={link.active ? 'page' : undefined}
                  onClick={close}
                >
                  {link.label}
                  {link.badge && <span className="new">{link.badge}</span>}
                </a>
              </li>
            ))}
          </ul>
          <div className="auth" onClick={close}>
            <Button href={SITE.loginUrl} variant="white" size="sm">Masuk</Button>
            <Button href={SITE.registerUrl} size="sm">Daftar Gratis</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
