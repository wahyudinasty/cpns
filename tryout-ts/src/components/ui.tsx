import type { ReactNode } from 'react';
import type { IconName } from '../types';

/** Ikon Bootstrap Icons. */
export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return <i className={`bi bi-${name}${className ? ` ${className}` : ''}`} aria-hidden="true" />;
}

type ButtonVariant = 'sky' | 'white';

interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: 'sm' | 'md';
  full?: boolean;
  children: ReactNode;
}

export function Button({ href, variant = 'sky', size = 'md', full = false, children }: ButtonProps) {
  const cls = ['btn', `btn-${variant}`, size === 'sm' && 'btn-sm', full && 'btn-full'].filter(Boolean).join(' ');
  return <a href={href} className={cls}>{children}</a>;
}

/** Judul dengan bagian akhir berwarna biru: <Highlight text="Cara skor SKD" accent="dihitung" /> */
export function Highlight({ text, accent }: { text: string; accent: string }) {
  return <>{text} <span>{accent}</span></>;
}

interface SectionHeadProps {
  pill: { icon: IconName; label: string; white?: boolean };
  title: string;
  accent: string;
  lead?: string;
  center?: boolean;
  justifyLead?: boolean;
}

/** Kepala section: pill + judul H2 + paragraf lead. */
export function SectionHead({ pill, title, accent, lead, center = false, justifyLead = !center }: SectionHeadProps) {
  return (
    <div className={`head${center ? ' c' : ''}`}>
      <span className="pill" style={pill.white ? { background: '#fff' } : undefined}>
        <Icon name={pill.icon} /> {pill.label}
      </span>
      <h2 className="h2"><Highlight text={title} accent={accent} /></h2>
      {lead && <p className={`lead${justifyLead ? ' j' : ''}`}>{lead}</p>}
    </div>
  );
}

export function Logo({ href }: { href: string }) {
  return (
    <a href={href} className="logo">
      <i className="bi bi-mortarboard-fill" />
      <span>rekrutmen<b>cpns</b>.id</span>
    </a>
  );
}
