import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Globe } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { WHATSAPP_URL } from '../constants';

const navLinks = [
  { ar: 'الرئيسية', en: 'Home', href: '#hero' },
  { ar: 'من نحن', en: 'About', href: '#about' },
  { ar: 'خدماتنا', en: 'Services', href: '#services' },
  { ar: 'فوائد المساج', en: 'Benefits', href: '#benefits' },
  { ar: 'تواصل معنا', en: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { isAr, toggleLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-forest-950/95 backdrop-blur-xl shadow-2xl border-b border-gold-800/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative">
              <div className={`w-10 h-10 rounded-full transition-all duration-500 overflow-hidden ${scrolled ? 'bg-forest-900' : ''} backdrop-blur-sm border border-gold-600/30 ring-1 ring-red-400/50`}>
                {/* Replace this source with your provided image placed at /public/logo.png */}
                <img src="/IMG_5080.JPG-removebg-preview.png" alt="Riad Al Andalus" className="w-full h-full object-cover rounded-full" />
              </div>
              <div className="absolute inset-0 rounded-full border border-gold-500/20 scale-125 animate-ping opacity-20" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className={`font-tajawal font-medium text-base transition-colors ${scrolled ? 'text-gold-400' : 'text-white'}`}
                style={{ letterSpacing: '0.05em' }}>
                رياض الأندلس
              </span>
              <span className={`font-cormorant italic text-xs transition-colors ${scrolled ? 'text-gold-600' : 'text-white/60'}`}
                style={{ letterSpacing: '0.2em' }}>
                Riad Al Andalus
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:text-gold-400 ${
                  isAr ? 'font-tajawal' : 'font-montserrat'
                } ${scrolled ? 'text-white/80' : 'text-white/80'} hover:bg-white/5`}
                style={{ letterSpacing: isAr ? '0' : '0.05em' }}
              >
                {isAr ? link.ar : link.en}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                scrolled ? 'text-white/70 hover:text-gold-400 hover:bg-white/5' : 'text-white/70 hover:text-white'
              }`}
            >
              <Globe size={16} className="text-gold-500" />
              <span className="font-montserrat text-xs tracking-wider">{isAr ? 'EN' : 'AR'}</span>
            </button>

            {/* WhatsApp CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center gap-2 !px-5 !py-2.5 !text-xs"
            >
              <MessageCircle size={15} />
              <span className={isAr ? 'font-tajawal' : 'font-montserrat'}>
                {t('احجز الآن', 'Book Now')}
              </span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg text-white/80 hover:text-gold-400 transition-colors"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ${menuOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="bg-forest-950/98 backdrop-blur-xl border-t border-gold-800/20 px-4 py-6 flex flex-col gap-2">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-3 rounded-lg text-white/80 hover:text-gold-400 hover:bg-white/5 transition-all text-sm font-medium ${
                isAr ? 'font-tajawal text-right' : 'font-montserrat'
              }`}
            >
              {isAr ? link.ar : link.en}
            </a>
          ))}
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
            <button
              onClick={toggleLang}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-white/70 hover:text-gold-400 text-sm font-montserrat border border-white/10 transition-all"
            >
              <Globe size={15} />
              {isAr ? 'English' : 'العربية'}
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center gap-2 flex-1 justify-center !text-xs"
            >
              <MessageCircle size={15} />
              {t('احجز الآن', 'Book Now')}
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
