import { FOOTER_LINKS, SITE, SOCIALS } from '../data/content';
import { Icon, Logo } from './ui';

const ext = { target: '_blank', rel: 'noopener' } as const;

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo href={SITE.home} />
            <p className="about-f">
              Teman belajar persiapan CASN dan Sekolah Kedinasan. Bersama kami, mimpi jadi ASN jadi nyata.
            </p>
            <div className="soc">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} {...ext}><Icon name={s.icon} /></a>
              ))}
            </div>
          </div>
          <div>
            <h4>Layanan</h4>
            {FOOTER_LINKS.layanan.map((l) => <a key={l.label} href={l.href} className="fl">{l.label}</a>)}
          </div>
          <div>
            <h4>Dukungan</h4>
            {FOOTER_LINKS.dukungan.map((l) => (
              <a key={l.label} href={l.href} className="fl" {...('external' in l ? ext : {})}>{l.label}</a>
            ))}
          </div>
          <div>
            <h4>Kontak Admin</h4>
            <div className="ct"><Icon name="whatsapp" /><a href={SITE.whatsapp.href} {...ext}>{SITE.whatsapp.display}</a></div>
            <div className="ct"><Icon name="envelope" /><span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></span></div>
            <div className="ct"><Icon name="geo-alt" /><span>Indonesia</span></div>
          </div>
        </div>
        <div className="warn">
          <Icon name="info-circle" />
          <span>
            rekrutmencpns.id adalah platform belajar independen dan bukan situs resmi pemerintah. Pendaftaran CASN
            resmi hanya melalui <a href={SITE.officialUrl} {...ext}>sscasn.bkn.go.id</a>.
          </span>
        </div>
        <div className="copy">
          <span>© {SITE.year} rekrutmencpns.id. All Rights Reserved.</span>
          <span>Didesain untuk pejuang CASN</span>
        </div>
      </div>
    </footer>
  );
}
