import { MessageCircle, Clock, Phone } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { WHATSAPP_URL } from '../constants';

// ساعات العمل
const hours = [
  { 
    ar: 'الإثنين - الخميس', 
    en: 'Monday - Thursday', 
    timeAr: '٣:٠٠ م - ١٢:٠٠ ص', 
    timeEn: '3:00 PM - 12:00 AM' 
  },
  { 
    ar: 'الجمعة - السبت', 
    en: 'Friday - Saturday', 
    timeAr: '٣:٠٠ م - ١:٠٠ ص', 
    timeEn: '3:00 PM - 1:00 AM' 
  },
];

const quickActions = [
  { icon: MessageCircle, labelAr: 'واتساب', labelEn: 'WhatsApp', href: WHATSAPP_URL, bg: 'linear-gradient(135deg, #25d366, #128c7e)', isExternal: true },
  { icon: Phone, labelAr: 'اتصال', labelEn: 'Call', href: 'tel:+966500000000', bg: 'linear-gradient(135deg, #1e88e5, #0d47a1)', isExternal: false },
];

export default function Contact() {
  const { isAr, t } = useLang();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLDivElement>}
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #061810 0%, #0a1a12 50%, #0f2418 100%)' }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gold-500/5 blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-green-500/5 blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        
        {/* Header Section */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, rgba(201,144,30,0.6))' }} />
            <span className="text-xs uppercase tracking-[0.3em] font-semibold" style={{ color: '#c9901e', letterSpacing: '0.3em' }}>
              {t('تواصل معنا', 'Get In Touch')}
            </span>
            <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, rgba(201,144,30,0.6))' }} />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold mb-4">
            {isAr ? (
              <span className="font-tajawal">نحن هنا <span className="gold-shimmer">من أجلك</span></span>
            ) : (
              <span className="font-cormorant italic">We Are Here <span className="gold-shimmer">For You</span></span>
            )}
          </h2>
                    <div className="overflow-hidden py-3">
            <div className="animate-slide-text inline-block">
              <p className={`text-gold-400/90 text-base md:text-lg font-medium ${isAr ? 'font-tajawal' : 'font-montserrat'} tracking-wide`}>
                {isAr 
                  ? 'نقدم خدماتنا في جميع أنحاء الرياض ' 
                  : 'We Serve All Across Riyadh '}
              </p>
            </div>
          </div>
          
          <p className={`text-white/40 max-w-2xl mx-auto ${isAr ? 'font-tajawal' : 'font-montserrat'} text-sm mt-3`}>
            {isAr ? 'فريقنا المتخصص يأتي إليك أينما كنت' : 'Our specialized team comes to you wherever you are'}
          </p>
        </div>

        {/* Centered Contact Cards */}
        <div className="max-w-2xl mx-auto">
          
          {/* Quick Actions Row - WhatsApp & Call */}
          <div className="grid grid-cols-2 gap-5 mb-8">
            {quickActions.map((action, idx) => (
              <a
                key={idx}
                href={action.href}
                target={action.isExternal ? "_blank" : undefined}
                rel={action.isExternal ? "noopener noreferrer" : undefined}
                className="group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
                style={{ background: action.bg }}
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <div className="relative flex items-center justify-center gap-3">
                  <action.icon size={24} className="text-white" />
                  <span className={`text-white font-semibold text-lg ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                    {isAr ? action.labelAr : action.labelEn}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Working Hours Card */}
          <div className="rounded-2xl p-6 backdrop-blur-sm border transition-all duration-300 hover:border-gold-400/40"
            style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(201,144,30,0.2)' }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl" style={{ background: 'rgba(201,144,30,0.12)' }}>
                <Clock size={20} className="text-gold-400" />
              </div>
              <h3 className={`text-white font-semibold ${isAr ? 'font-tajawal text-lg' : 'font-montserrat text-base'}`}>
                {t('ساعات العمل', 'Business Hours')}
              </h3>
            </div>
            
            <div className="space-y-3">
              {hours.map((h, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-white/5">
                  <span className={`text-white/70 text-sm ${isAr ? 'font-tajawal' : 'font-montserrat font-light'}`}>
                    {isAr ? h.ar : h.en}
                  </span>
                  <span className="font-montserrat text-sm font-medium tracking-wide" style={{ color: '#c9901e' }}>
                    {isAr ? h.timeAr : h.timeEn}
                  </span>
                </div>
              ))}
              
              <div className="flex items-center gap-2 pt-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <span className={`text-xs text-green-400 ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                  {t('نعمل الآن', 'Open Now')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .gold-shimmer {
          background: linear-gradient(135deg, #c9901e 0%, #f5d78c 50%, #c9901e 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmer 3s linear infinite;
        }
        @keyframes shimmer {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        
        @keyframes slideText {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-text {
          animation: slideText 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
}