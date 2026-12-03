import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (href: string) => void;
  onOpenRegister: () => void;
  onReplayOpening: () => void;
}

export function Footer({ onNavigate, onOpenRegister, onReplayOpening }: FooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-[#173C5D]/15 bg-white text-[#092A49]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Channeliam Identity */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#home');
              }}
              className="font-serif text-2xl font-semibold tracking-[0.16em] uppercase text-[#092A49]"
            >
              {siteConfig.brandName}
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#092A49]/75">
              {siteConfig.heroSubtitle}
            </p>
            <div className="mt-6 border-t border-[#173C5D]/12 pt-5">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#173C5D]">
                An Initiative by {siteConfig.organizerName}
              </p>
              <p className="mt-1 text-xs text-[#416A8D]">{siteConfig.founderCredit}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="sm:col-span-6 lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#416A8D]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5">
              {siteConfig.navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    className="text-xs font-semibold tracking-[0.1em] uppercase text-[#092A49]/80 transition-colors hover:text-[#416A8D]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="cursor-pointer text-xs font-semibold tracking-[0.1em] uppercase text-[#173C5D] transition-colors hover:text-[#092A49]"
                >
                  REGISTER INTEREST
                </button>
              </li>
            </ul>
          </div>

          {/* Contact, Social & Opening Film Replay */}
          <div className="sm:col-span-6 lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#416A8D]">
              Contact & Channels
            </h3>
            <div className="mt-5 space-y-2.5 text-sm text-[#092A49]/85">
              <p>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="transition-colors hover:text-[#416A8D]"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
              <p className="text-[#416A8D]">{siteConfig.contactLocation}</p>
            </div>

            <div className="mt-7 flex flex-wrap gap-5 border-t border-[#173C5D]/12 pt-5">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium tracking-[0.08em] uppercase text-[#092A49]/80 transition-colors hover:text-[#416A8D]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onReplayOpening}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#173C5D]/20 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#092A49] transition-colors hover:bg-[#DCE7F1]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Opening Film</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#173C5D]/12 pt-7 text-xs text-[#416A8D] sm:flex-row sm:items-center">
          <p>{siteConfig.copyright}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em]">
            Her World · Her Way · Her Power
          </p>
        </div>
      </div>
    </footer>
  );
}
