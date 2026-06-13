import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Phone, ChevronDown } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { WHATSAPP_MSG } from '../constants';

const STEAM = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: `${8 + i * 9}%`,
  delay: `${i * 0.5}s`,
  dur: `${3.5 + (i % 3) * 0.8}s`,
}));

export default function Hero() {
  const { isAr, t } = useLang();
  const [ready, setReady] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 16,
        y: (e.clientY / window.innerHeight - 0.5) * 8,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!bgRef.current) return;
      bgRef.current.style.transform = `translateY(${window.scrollY * 0.25}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{
        minHeight: '100svh',
        background: 'linear-gradient(160deg,#061810 0%,#0d2418 35%,#163825 100%)',
      }}
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 scale-110 will-change-transform">
        <img
          src="https://images.pexels.com/photos/3757952/pexels-photo-3757952.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="w-full h-full object-cover opacity-30"
          style={{
            transform: `translate(${mouse.x * 0.3}px, ${mouse.y * 0.3}px)`,
            transition: 'transform 0.4s ease-out',
          }}
        />
      </div>

      {/* overlays */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'linear-gradient(to top, rgba(6,24,16,0.97), rgba(6,24,16,0.5))',
      }} />

      {/* soft glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.07] blur-3xl animate-pulse-slow"
        style={{ background: '#c9901e' }} />

      <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] rounded-full opacity-[0.06] blur-3xl animate-pulse-slow"
        style={{ background: '#5e8256' }} />

      {/* floating dots */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full hidden sm:block"
          style={{
            width: '5px',
            height: '5px',
            background: 'rgba(201,144,30,0.5)',
            left: `${12 + i * 18}%`,
            top: `${22 + (i % 3) * 18}%`,
            animation: `floatSlow ${5 + i}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* CONTENT */}
      <div
        className={`relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-10 lg:px-12 py-32 sm:py-40 flex flex-col items-center text-center transition-all duration-[1200ms] ease-out ${
          ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* ornament */}
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-500" />
          <span className="flex gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
            <span className="w-2 h-2 rounded-full bg-gold-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
          </span>
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-500" />
        </div>

        {/* eyebrow */}
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.35em] mb-6 text-gold-400">
          {t('خدمة السبا المنزلية', 'Mobile Spa Service')}
        </p>

        {/* headline */}
        <h1 className="mb-6">
          <span
            className="block font-tajawal font-bold text-white animate-float-slow"
            style={{ fontSize: 'clamp(2rem, 6vw, 5rem)' }}
          >
            {isAr ? (
              <>
                استمتع بتجربة استرخاء
                <br />
                <span className="gold-shimmer">لا مثيل لها</span>
              </>
            ) : (
              <>
                Experience Ultimate
                <br />
                <span className="gold-shimmer">Relaxation</span>
              </>
            )}
          </span>
        </h1>

        {/* subtitle */}
        <p className="max-w-2xl mb-10 text-white/60 text-sm sm:text-base">
          {t(
            'مساج احترافي وإزالة شعر في منزلك داخل الرياض.',
            'Professional massage and hair removal at your home in Riyadh.'
          )}
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md justify-center">

          {/* WhatsApp */}
          <a
            href={WHATSAPP_MSG(isAr ? 'أريد حجز جلسة' : 'I want to book a session')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <MessageCircle size={16} />
            {t('احجز الآن عبر واتساب', 'Book Now via WhatsApp')}
          </a>

          {/* Call */}
          <a
            href="tel:+966579092839"
            className="btn-outline-gold flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Phone size={16} />
            {t('تواصل معنا', 'Call Us')}
          </a>

        </div>

        {/* stats */}
        <div className="flex flex-wrap justify-center gap-10 mt-14 pt-8 border-t border-gold-500/20">
          {[
            { num: '+500', ar: 'عميل', en: 'Clients' },
            { num: '+15', ar: 'خدمة', en: 'Services' },
            { num: '5 ★', ar: 'تقييم', en: 'Rating' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold text-gold-400 animate-float-slow">
                {s.num}
              </div>
              <div className="text-xs text-white/50">
                {t(s.ar, s.en)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* scroll */}
      <a
        href="#about"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-white/40 hover:text-gold-400 flex flex-col items-center animate-float-slow"
      >
        <span className="text-[10px] uppercase tracking-widest">
          {t('استكشف', 'Explore')}
        </span>
        <ChevronDown size={18} />
      </a>

      {/* animations */}
      <style jsx>{`
        @keyframes floatSlow {
          0% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }

        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }

        @keyframes pulseSlow {
          0% { opacity: 0.15; }
          50% { opacity: 0.3; }
          100% { opacity: 0.15; }
        }

        .animate-pulse-slow {
          animation: pulseSlow 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}