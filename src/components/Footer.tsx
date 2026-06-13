import { Instagram, Twitter, Facebook, Youtube, Phone, Mail, Clock } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const services = [
  { ar: 'مساج سويدي', en: 'Swedish Massage' },
  { ar: 'مساج تايلاندي', en: 'Thai Massage' },
  { ar: 'مساج شياتسو', en: 'Shiatsu Massage' },
  { ar: 'مساج ملكي', en: 'Royal Massage' },
  { ar: 'إزالة الشعر بالشمع', en: 'Wax Hair Removal' },
  { ar: 'إزالة الشعر بالسكر', en: 'Sugar Hair Removal' },
];

const quickLinks = [
  { ar: 'الرئيسية', en: 'Home', href: '#hero' },
  { ar: 'من نحن', en: 'About', href: '#about' },
  { ar: 'خدماتنا', en: 'Services', href: '#services' },
  { ar: 'تواصل معنا', en: 'Contact', href: '#contact' },
];

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Twitter, label: 'X (Twitter)', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Youtube, label: 'Youtube', href: '#' },
];

export default function Footer() {
  const { isAr, t } = useLang();

  return (
    <footer style={{ background: 'linear-gradient(180deg, #061810 0%, #030f08 100%)' }}>

      <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(201,144,30,0.4), transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16">
        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-10 ${isAr ? 'text-right' : 'text-left'}`}>

          {/* Brand */}
          <div>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-gold-600/30">
                <img
                  src="/IMG_5080.JPG-removebg-preview.png"
                  alt="Riad Al Andalus"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="text-white text-lg font-medium">
                  رياض الأندلس
                </div>
                <div className="text-xs text-gold-400 tracking-widest">
                  Riad Al Andalus
                </div>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-sm text-white/50 mb-6 leading-relaxed">
              {t(
                'سبا منزلي فاخر يقدم خدمات المساج وإزالة الشعر داخل منزلك بسهولة وخصوصية.',
                'Luxury home spa offering massage and hair removal services at your home with comfort and privacy.'
              )}
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {socials.map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    className="w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 text-white/40 hover:text-gold-400 hover:border-gold-400 transition"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold-400 text-sm font-semibold mb-5">
              {t('روابط سريعة', 'Quick Links')}
            </h4>

            <ul className="space-y-3 text-white/50 text-sm">
              {quickLinks.map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="hover:text-gold-400 transition">
                    {isAr ? l.ar : l.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gold-400 text-sm font-semibold mb-5">
              {t('خدماتنا', 'Our Services')}
            </h4>

            <ul className="space-y-3 text-white/50 text-sm">
              {services.map((s, i) => (
                <li key={i}>
                  <span className="hover:text-gold-400 transition cursor-default">
                    {isAr ? s.ar : s.en}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold-400 text-sm font-semibold mb-5">
              {t('تواصل معنا', 'Contact')}
            </h4>

            {/* Phone (NO country code shown) */}
            <div className="flex items-center gap-2 mb-3">
              <Phone size={16} className="text-gold-400" />
              <a
                href="tel:0579092839"
                className="text-white/50 text-sm hover:text-gold-400 transition"
                dir="ltr"
              >
                057 909 2839
              </a>
            </div>

            {/* Email (fixed name) */}
            <div className="flex items-center gap-2 mb-3">
              <Mail size={16} className="text-gold-400" />
              <a
                href="mailto:info@riyadalandalus.sa"
                className="text-white/50 text-sm hover:text-gold-400 transition"
              >
                info@riyadalandalus.sa
              </a>
            </div>

            {/* Hours */}
            <div className="flex items-center gap-2 mb-2">
              <Clock size={14} className="text-gold-400" />
              <span className="text-white/50 text-sm">
                {t('ساعات العمل', 'Working Hours')}
              </span>
            </div>

            <div className="text-xs text-white/40 space-y-1">
              <div>{t('الأحد - الخميس: 3 م - 12 ص', 'Sun - Thu: 3 PM - 12 AM')}</div>
              <div>{t('الجمعة - السبت: 3 م - 1 ص', 'Fri - Sat: 3 PM - 1 AM')}</div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/5 py-5 text-center text-white/30 text-xs">
        © {new Date().getFullYear()} رياض الأندلس - جميع الحقوق محفوظة
      </div>

    </footer>
  );
}