import { useEffect, useState } from 'react';

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFading(true);
            setTimeout(onDone, 800);
          }, 300);
          return 100;
        }
        return prev + Math.random() * 4 + 1;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-opacity duration-800 ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      style={{ background: 'linear-gradient(135deg, #0d2418 0%, #163825 50%, #1c432c 100%)' }}
    >
      {/* Ambient glow circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #c9901e, transparent)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #5e8256, transparent)' }} />

      {/* Logo area */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Ornamental ring */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 animate-spin-slow"
            style={{ borderColor: 'rgba(201, 144, 30, 0.3)', borderTopColor: '#c9901e' }} />
          <div className="absolute inset-3 rounded-full border animate-spin-slow"
            style={{
              borderColor: 'rgba(201, 144, 30, 0.15)',
              borderBottomColor: 'rgba(201, 144, 30, 0.5)',
              animationDirection: 'reverse',
              animationDuration: '12s'
            }} />
          {/* Logo image */}
          <div className="absolute inset-3 rounded-full overflow-hidden flex items-center justify-center">
            <img src="/IMG_5080.JPG-removebg-preview.png" alt="Riad Al Andalus" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Brand name */}
        <div className="text-center">
          <h1 className="font-tajawal text-3xl font-light tracking-widest mb-1"
            style={{ color: '#c9901e', letterSpacing: '0.3em' }}>
            رياض الأندلس
          </h1>
          <p className="font-cormorant text-base italic tracking-[0.3em] uppercase"
            style={{ color: 'rgba(201, 144, 30, 0.7)' }}>
            لسبا المنزلي
          </p>
        </div>

        {/* Tagline - سطر واحد كبير */}
        <p className="font-tajawal text-lg text-center max-w-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em' }}>
          {t('اسمح لجسمك وعقلك وروحك بالشعور بملاذ من الهدوء', 'Let your body, mind and soul feel a sanctuary of tranquility')}
        </p>

        {/* Progress bar */}
        <div className="w-64 mt-6">
          <div className="relative h-px bg-white/10 rounded-full overflow-hidden">
            <div
              className="loading-bar absolute inset-y-0 left-0 rounded-full transition-all duration-100"
              style={{ width: `${Math.min(progress, 100)}%`, height: '100%', background: '#c9901e' }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="font-montserrat text-[10px]" style={{ color: 'rgba(201, 144, 30, 0.4)' }}>
              {t('جاري التحميل...', 'Loading...')}
            </span>
            <span className="font-montserrat text-[10px]" style={{ color: 'rgba(201, 144, 30, 0.4)' }}>
              {Math.min(Math.round(progress), 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Bottom ornament */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <div className="flex items-center gap-3">
          <div className="h-px w-16" style={{ background: 'rgba(201,144,30,0.2)' }} />
          <div className="w-1 h-1 rounded-full" style={{ background: 'rgba(201,144,30,0.4)' }} />
          <div className="h-px w-16" style={{ background: 'rgba(201,144,30,0.2)' }} />
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}

function t(ar: string, _en: string) { return ar; }