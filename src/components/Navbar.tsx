import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface NavbarProps {
  onNavigate: (href: string) => void;
  onOpenRegister: () => void;
}

export function Navbar({ onNavigate, onOpenRegister }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-[#173C5D]/15 bg-white/95 text-[#092A49] backdrop-blur-md'
            : 'border-b border-[#173C5D]/12 bg-[#DCE7F1]/82 text-[#092A49] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="whitespace-nowrap shrink-0 font-serif text-xl font-semibold tracking-[0.16em] uppercase text-[#092A49] sm:text-2xl"
          >
            {siteConfig.brandName}
          </a>

          {/* Zone 2: Single-line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {siteConfig.navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="group relative whitespace-nowrap shrink-0 py-1 text-[11px] font-semibold tracking-[0.13em] text-[#092A49]/85 transition-colors duration-200 hover:text-[#173C5D]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#173C5D] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Register Interest Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenRegister}
              className="whitespace-nowrap shrink-0 cursor-pointer border border-[#092A49] bg-[#092A49] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-white transition-colors duration-200 hover:bg-[#173C5D] sm:px-5 sm:py-2.5"
            >
              REGISTER INTEREST
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 items-center justify-center text-[#092A49] transition-colors hover:bg-[#173C5D]/10 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#092A49] px-6 pb-10 pt-24 text-white lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <nav className="flex flex-col border-t border-white/15">
              {siteConfig.navItems.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.04 * idx,
                    duration: 0.32,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="flex items-center justify-between border-b border-white/15 py-3.5 font-serif text-2xl font-normal tracking-wide text-white transition-colors hover:text-[#8FAFCB]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#8FAFCB]">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 pt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegister();
                }}
                className="w-full cursor-pointer border border-white bg-white px-6 py-3.5 text-center text-xs font-semibold tracking-[0.14em] uppercase text-[#092A49] transition-colors hover:bg-[#DCE7F1]"
              >
                REGISTER INTEREST
              </button>
              <div className="flex items-center justify-between text-xs text-[#8FAFCB]">
                <span>{siteConfig.locationLabel}</span>
                <span>{siteConfig.organizerName}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
