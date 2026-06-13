import { useRef } from 'react';
import { Award, Shield, Heart, Star, Sparkles, Leaf, Home, Users } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const pillars = [
  {
    icon: Home,
    ar: { title: 'خدمة منزلية 24 ساعة', desc: 'فريق من المعالجين يصلون إلى منزلك أو فندقك في أي وقت' },
    en: { title: '24/7 Home Service', desc: 'A team of therapists arrives at your home or hotel anytime' },
  },
  {
    icon: Shield,
    ar: { title: 'أعلى معايير النظافة', desc: 'نلتزم بأفضل معايير التعقيم والأمان لضمان صحتكم' },
    en: { title: 'Premium Hygiene', desc: 'We adhere to the highest sterilization and safety standards for your health' },
  },
  {
    icon: Users,
    ar: { title: 'معالجون متخصصون', desc: 'فريق معتمد بخبرة عالية في التدليك والعلاج الطبيعي وإزالة الشعر' },
    en: { title: 'Expert Therapists', desc: 'Certified team highly experienced in massage, physiotherapy and hair removal' },
  },
  {
    icon: Heart,
    ar: { title: 'تجربة استرخاء خاصة', desc: 'علاجات مصممة خصيصاً لك في بيئة هادئة وخاصة' },
    en: { title: 'Private Relaxation', desc: 'Treatments customized for you in a calm and private environment' },
  },
];

export default function About() {
  const { isAr, t } = useLang();
  const { ref: sectionRef, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`py-24 lg:py-32 relative overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ background: 'linear-gradient(135deg, #f5f0e8 0%, #e8e0d5 50%, #f0e8dc 100%)' }}
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-5 blur-3xl" style={{ background: '#c9901e' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-5 blur-3xl" style={{ background: '#2d5a3b' }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* القسم الأول: من نحن + الصورة */}
        <div className={`grid lg:grid-cols-2 gap-16 lg:gap-20 items-center ${isAr ? 'lg:grid-flow-col-dense' : ''}`}>
          {/* Image side */}
          <div className={`relative ${isAr ? 'lg:col-start-2' : ''}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border border-gold-400/30 rounded-2xl z-10 pointer-events-none" />
              <div className="absolute -inset-1 bg-gradient-to-tr from-gold-400/20 via-transparent to-gold-400/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <img
                src="https://images.pexels.com/photos/3757946/pexels-photo-3757946.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Riad Al Andalus Home Spa"
                className="w-full h-[550px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 40%, transparent 100%)'
              }} />
            </div>
          </div>

          {/* Content side */}
          <div className={`${isAr ? 'text-right lg:col-start-1' : 'text-left'}`}>
            {/* Section label */}
            <div className={`flex items-center gap-3 mb-6 ${isAr ? 'lg:justify-end' : 'lg:justify-start'} justify-center`}>
              <div className="h-px w-12" style={{ background: 'linear-gradient(to right, #c9901e, #d4a537)' }} />
              <span className={`text-xs uppercase tracking-[0.3em] font-semibold ${isAr ? 'font-tajawal' : 'font-montserrat'}`}
                style={{ color: '#c9901e', letterSpacing: '0.3em' }}>
                {t('من نحن', 'About Us')}
              </span>
              <div className="h-px w-12" style={{ background: 'linear-gradient(to left, #c9901e, #d4a537)' }} />
            </div>

            {/* Main Title - Reduced font sizes */}
            <h2 className={`mb-8 leading-[1.3] text-center lg:text-right ${isAr ? 'font-naskh text-2xl sm:text-3xl lg:text-4xl' : 'font-cormorant text-2xl sm:text-3xl lg:text-4xl'} font-bold text-forest-900`}>
              {isAr ? (
                <>
                  رياض الأندلس لسبا منزلي
                  <br />
                  <span className="text-gold-600 relative inline-block text-xl sm:text-2xl lg:text-3xl">
                    رجالي ونسائي في جميع أنحاء الرياض
                    <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gold-400/50 rounded-full" />
                  </span>
                </>
              ) : (
                <>
                  Riad Al Andalus Home Spa
                  <br />
                  <span className="text-gold-600 relative inline-block text-xl sm:text-2xl lg:text-3xl">
                    Men & Women Throughout Riyadh
                    <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gold-400/50 rounded-full" />
                  </span>
                </>
              )}
            </h2>

            {/* Description - Slightly smaller text */}
            <div className="space-y-4 mb-8 text-center lg:text-right">
              <p className={`text-sm sm:text-base leading-relaxed text-forest-800 ${isAr ? 'font-tajawal' : 'font-montserrat font-light'}`}>
                {t(
                  'أقصى درجات الاسترخاء مع خدمة تدليك وعلاج طبيعي متميزة وخدمة إزالة الشعر في الرياض (رجالي ونسائي). بدعم من فريق من المدلكين المعتمدين وذوي الخبرة العالية، ينصب تركيزنا الرئيسي على توفير أقصى درجات الاسترخاء في بيئة هادئة وواحة من الرفاهية، نهدف إلى توفير ملاذ من الهدوء بعيدًا عن الزحام والضجيج.',
                  'The ultimate relaxation with distinctive massage, physiotherapy, and hair removal services in Riyadh (Men & Women). Supported by a team of certified and highly experienced therapists, our main focus is to provide the highest levels of relaxation in a calm environment and a wellness oasis. We aim to offer a sanctuary of tranquility away from the crowds and noise.'
                )}
              </p>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-gold-500/5 border border-gold-500/10 text-center lg:text-right">
                <Leaf size={16} className="text-gold-500 mt-0.5 flex-shrink-0" />
                <p className={`text-xs sm:text-sm leading-relaxed ${isAr ? 'font-tajawal text-forest-700' : 'font-montserrat font-light text-forest-700'}`}>
                  {t(
                    'سواء كنت ترغب في علاجات التدليك التقليدية أو شيئاً فريداً مثل تدليك الأيدي الأربعة أو الحمام المغربي أو إزالة الشعر، فإن فريقنا بارع في التعامل مع كل ذلك. جميع علاجاتنا مصممة لتلائم متطلباتك الخاصة، من خلال زيارات منزلية وفندقية تضمن لك تجربة آمنة وصحية ومريحة. جميع منتجاتنا تتم صيانتها جيداً وتتمتع بأعلى المعايير. لذا، كن مطمئناً معنا، نضمن لك تجربة آمنة وصحية ومريحة. للاستفادة من خدماتنا في الرياض، احجز موعداً معنا اليوم.',
                    'Whether you desire traditional massage therapies or something unique like four-hand massage, Moroccan bath, or hair removal, our team is adept at handling it all. All our treatments are designed to suit your specific requirements through home and hotel visits, ensuring a safe, healthy, and comfortable experience. All our products are well-maintained and meet the highest standards. So, rest assured with us, we guarantee you a safe, healthy, and comfortable experience. To benefit from our services in Riyadh, book an appointment with us today.'
                  )}
                </p>
              </div>
            </div>

            {/* Pillars grid - Smaller titles and text */}
            <div className="grid sm:grid-cols-2 gap-5">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                const content = isAr ? p.ar : p.en;
                return (
                  <div
                    key={i}
                    className="group relative p-4 rounded-xl border transition-all duration-300 hover:-translate-y-1 text-center lg:text-right"
                    style={{
                      background: 'rgba(255,255,255,0.7)',
                      borderColor: 'rgba(201,144,30,0.15)',
                    }}
                  >
                    <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: 'linear-gradient(135deg, rgba(201,144,30,0.05), transparent)' }} />
                    
                    <div className={`relative flex items-start gap-3 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <div className="p-2 rounded-xl bg-gold-500/10 group-hover:bg-gold-500/20 transition-all duration-300 group-hover:scale-110">
                        <Icon size={18} className="text-gold-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold text-forest-900 mb-0.5 ${isAr ? 'font-tajawal text-sm' : 'font-montserrat text-xs uppercase tracking-wide'}`}>
                          {content.title}
                        </h4>
                        <p className={`text-[11px] sm:text-xs text-forest-600/80 leading-relaxed ${isAr ? 'font-tajawal' : 'font-montserrat font-light'}`}>
                          {content.desc}
                        </p>
                      </div>
                    </div>
                    
                    <div className="absolute bottom-2 right-2 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-full h-full border-b border-r border-gold-400/30 rounded-br-lg" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Trust badge - Smaller text */}
            <div className="flex items-center justify-center lg:justify-start gap-4 mt-8 pt-4 border-t border-gold-500/10">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="w-7 h-7 rounded-full bg-gold-200 border-2 border-white flex items-center justify-center">
                    <span className="text-[9px] font-bold text-gold-700">✓</span>
                  </div>
                ))}
              </div>
              <p className={`text-[11px] text-forest-500 ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                {t('آلاف العملاء يثقون في خدمتنا المنزلية', 'Thousands of clients trust our home service')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}