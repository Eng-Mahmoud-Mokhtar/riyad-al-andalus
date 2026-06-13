import { useEffect, useState } from 'react';
import { MessageCircle, Tag, Sparkles, Crown, Timer, Gift } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { WHATSAPP_MSG } from '../constants';

function useCountdown(targetDate: Date | null) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0, isExpired: false });
  
  useEffect(() => {
    if (!targetDate) return;
    
    const tick = () => {
      const now = new Date().getTime();
      const target = targetDate.getTime();
      const diff = target - now;
      
      if (diff <= 0) {
        setTime({ d: 0, h: 0, m: 0, s: 0, isExpired: true });
        return;
      }
      
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
        isExpired: false,
      });
    };
    
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  
  return time;
}

// تعيين تاريخ نهاية العرض (مثال: آخر الشهر الحالي)
const getOfferEndDate = () => {
  const now = new Date();
  // آخر يوم في الشهر الحالي الساعة 11:59:59 م
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
  return endDate;
};

function TimeBox({ value, label, isAr, isExpired }: { value: number; label: string; isAr: boolean; isExpired?: boolean }) {
  if (isExpired) return null;
  
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-gold-500/30 shadow-lg group-hover:border-gold-500/60 transition-all duration-300">
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gold-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md" />
        
        <span className={`font-bold ${isAr ? 'font-tajawal' : 'font-cormorant'} text-2xl sm:text-4xl bg-gradient-to-br from-gold-400 to-gold-600 bg-clip-text text-transparent`}>
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className={`text-[10px] sm:text-xs mt-2 tracking-wider uppercase ${isAr ? 'font-tajawal' : 'font-montserrat'} text-white/40 font-medium`}>
        {label}
      </span>
    </div>
  );
}

export default function SpecialOffer() {
  const { isAr, t } = useLang();
  const { ref, isVisible } = useScrollReveal();
  const [offerEnd, setOfferEnd] = useState<Date | null>(null);
  const time = useCountdown(offerEnd);
  
  useEffect(() => {
    setOfferEnd(getOfferEndDate());
  }, []);

  // الأسعار مبنية على خدمات المساج (350-500 ريال) والحمام المغربي (350-500 ريال)
  const packages = [
    { 
      ar: '4 جلسات مساج شهرية', 
      en: '4 Massage Sessions / Month', 
      ar2: 'توفير 15%', 
      en2: 'Save 15%', 
      popular: false, 
      price: '1190', 
      originalPrice: '1400'  // 4 × 350 = 1400
    },
    { 
      ar: '8 جلسات مساج شهرية', 
      en: '8 Massage Sessions / Month', 
      ar2: 'توفير 25%', 
      en2: 'Save 25%', 
      popular: false, 
      price: '2100', 
      originalPrice: '2800'  // 8 × 350 = 2800
    },
    { 
      ar: 'باقة العافية الشاملة', 
      en: 'Complete Wellness Package', 
      ar2: 'توفير 40%', 
      en2: 'Save 40%', 
      popular: true, 
      price: '2100', 
      originalPrice: '3500'  // 10 جلسات × 350 = 3500
    },
  ];

  return (
    <section
      ref={ref as React.RefObject<HTMLDivElement>}
      className="relative py-16 sm:py-20 lg:py-28 overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 20% 50%, #0a1a12 0%, #061810 50%, #030a06 100%)',
      }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-gold-500/5 blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-[10%] w-80 h-80 rounded-full bg-gold-500/5 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold-500/3 blur-3xl" />
      </div>

      {/* Decorative gold border top */}
      <div className="absolute top-0 left-0 right-0">
        <div className="h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
        <div className="h-[2px] w-32 mx-auto mt-1 bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      </div>

      <div className={`relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>

        {/* Badge - Premium design */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 bg-gradient-to-r from-gold-500/10 via-gold-500/5 to-gold-500/10 border border-gold-500/30 backdrop-blur-sm shadow-lg">
          <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
          <Tag size={12} className="text-gold-400" />
          <span className={`text-gold-400 text-xs sm:text-sm font-semibold tracking-wider ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
            {t('عرض محدود المدة', 'Limited Time Offer')}
          </span>
          <Sparkles size={12} className="text-gold-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse delay-700" />
        </div>

        {/* Premium Discount Circle */}
        <div className="relative inline-block mb-8 group">
          {/* Outer rings */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-500/30 to-gold-600/30 blur-xl group-hover:blur-2xl transition-all duration-500" />
          <div className="absolute -inset-2 rounded-full border border-gold-500/20 animate-spin-slow" />
          <div className="absolute -inset-4 rounded-full border border-gold-500/10 animate-spin-slow-reverse" />
          
          {/* Main circle */}
          <div
            className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center mx-auto overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1a1a0a, #0d0d05)',
              boxShadow: '0 0 60px rgba(201,144,30,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
            }}
          >
            {/* Animated shine */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-gold-500/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            
            {/* Gold border effect */}
            <div className="absolute inset-0 rounded-full border-2 border-gold-500/50" />
            <div className="absolute inset-1 rounded-full border border-gold-500/20" />
            
            <span className={`font-bold ${isAr ? 'font-tajawal' : 'font-cormorant'} text-4xl sm:text-5xl bg-gradient-to-br from-gold-400 to-gold-600 bg-clip-text text-transparent`}>
              40
            </span>
            <span className={`${isAr ? 'font-tajawal' : 'font-montserrat'} text-sm sm:text-base font-bold text-gold-400 -mt-1`}>%</span>
            <span className={`text-white/60 text-[10px] sm:text-xs ${isAr ? 'font-tajawal' : 'font-montserrat'} -mt-0.5`}>
              {t('خصم', 'OFF')}
            </span>
          </div>
          
          {/* Decorative dots */}
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gold-400 animate-ping opacity-60" />
          <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
        </div>

        {/* Headline */}
        <h2 className={`mb-4 leading-tight ${isAr ? 'font-naskh text-2xl sm:text-3xl lg:text-5xl' : 'font-cormorant text-2xl sm:text-3xl lg:text-5xl italic'} font-bold`}>
          {isAr ? (
            <>وفر حتى <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">40%</span><br className="block sm:hidden" /> عند الاشتراك في الباقات الشهرية</>
          ) : (
            <>Save up to <span className="bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">40%</span><br className="block sm:hidden" /> with Monthly Packages</>
          )}
        </h2>

        <p className={`text-white/50 text-sm sm:text-base mb-8 sm:mb-10 max-w-xl mx-auto px-2 ${isAr ? 'font-tajawal' : 'font-montserrat font-light'}`}>
          {t(
            'استمتع بجلسات مساج وحمام مغربي أسبوعية بأسعار حصرية مع باقاتنا الشهرية الفاخرة',
            'Enjoy weekly massage and Moroccan bath sessions at exclusive prices with our luxury monthly packages'
          )}
        </p>

        {/* Countdown Section */}
        {!time.isExpired ? (
          <div className="mb-10 sm:mb-14">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Timer size={14} className="text-gold-400" />
              <span className={`text-xs text-white/40 uppercase tracking-wider ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                {t('ينتهي العرض بعد', 'Offer ends in')}
              </span>
            </div>
            <div className="flex justify-center items-center gap-2 sm:gap-4 md:gap-6">
              {[time.d, time.h, time.m, time.s].map((value, idx) => (
                <div key={idx} className="flex flex-col items-center group">
                  <TimeBox 
                    value={value} 
                    label={idx === 0 ? t('يوم', 'Days') : idx === 1 ? t('ساعة', 'Hours') : idx === 2 ? t('دقيقة', 'Mins') : t('ثانية', 'Secs')}
                    isAr={isAr}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mb-10 sm:mb-14 p-6 rounded-2xl bg-gold-500/10 border border-gold-500/30 backdrop-blur-sm">
            <Gift size={32} className="text-gold-400 mx-auto mb-2" />
            <p className={`text-gold-400 font-semibold ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
              {t('انتهى العرض! تابعونا للعروض القادمة', 'Offer ended! Stay tuned for upcoming offers')}
            </p>
          </div>
        )}

        {/* Package highlights - Premium Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-10 sm:mb-12">
          {packages.map((pkg, i) => (
            <div 
              key={i} 
              className={`group relative p-5 rounded-2xl transition-all duration-500 hover:-translate-y-2 ${
                pkg.popular 
                  ? 'bg-gradient-to-br from-gold-500/15 via-gold-500/5 to-transparent border-2 border-gold-500/50 shadow-2xl shadow-gold-500/20' 
                  : 'bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-gold-500/30'
              }`}
            >
              {/* Premium corner decorations */}
              <div className="absolute top-0 left-0 w-12 h-12 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute top-0 left-0 w-3 h-px bg-gold-500/50" />
                <div className="absolute top-0 left-0 w-px h-3 bg-gold-500/50" />
              </div>
              <div className="absolute top-0 right-0 w-12 h-12 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute top-0 right-0 w-3 h-px bg-gold-500/50" />
                <div className="absolute top-0 right-0 w-px h-3 bg-gold-500/50" />
              </div>
              
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-black text-[10px] font-bold shadow-lg whitespace-nowrap">
                    <Crown size={12} className="text-black" />
                    <span className="uppercase tracking-wider">{t('الأفضل', 'BEST VALUE')}</span>
                  </div>
                </div>
              )}
              
              <div className={`text-base font-semibold text-white mb-2 ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                {isAr ? pkg.ar : pkg.en}
              </div>
              
              {/* Price display */}
              <div className="mb-2">
                <span className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent ${isAr ? 'font-tajawal' : 'font-cormorant'}`}>
                  {isAr ? `${pkg.price} ر.س` : `${pkg.price} SAR`}
                </span>
                <span className={`text-white/30 text-sm line-through ml-2 ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                  {isAr ? `${pkg.originalPrice} ر.س` : `${pkg.originalPrice} SAR`}
                </span>
              </div>
              
              <div className={`text-base sm:text-lg font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent ${isAr ? 'font-tajawal' : 'font-cormorant'}`}>
                {isAr ? pkg.ar2 : pkg.en2}
              </div>
              
              {pkg.popular && (
                <div className="mt-3 text-[11px] font-montserrat text-gold-400 uppercase tracking-wider">
                  {t('الأكثر طلباً هذا الشهر', 'Most Popular This Month')}
                </div>
              )}
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <a
          href={WHATSAPP_MSG(isAr ? 'أريد الاستفسار عن الباقات الشهرية' : 'I want to inquire about monthly packages')}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl w-full sm:w-auto"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 bg-[length:200%_100%] animate-shimmer" />
          
          {/* Inner border */}
          <div className="absolute inset-[1px] rounded-full bg-gradient-to-r from-gold-600/20 to-gold-500/20" />
          
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-gold-500 to-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          
          <span className="relative z-10 flex items-center gap-2">
            <MessageCircle size={18} className="sm:w-5 sm:h-5" />
            <span className={isAr ? 'font-tajawal text-sm sm:text-base' : 'font-montserrat text-sm sm:text-base'}>
              {t('احجز الباقة الشهرية عبر واتساب', 'Book Monthly Package via WhatsApp')}
            </span>
          </span>
        </a>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: 0% 0%; }
          100% { background-position: 200% 0%; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-shimmer {
          animation: shimmer 2s linear infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 15s linear infinite;
        }
      `}</style>
    </section>
  );
}