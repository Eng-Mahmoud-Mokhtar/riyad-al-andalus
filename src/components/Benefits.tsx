import { Brain, Heart, Moon, Activity, Zap, Wind, Smile, Shield } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const benefits = [
  {
    icon: Brain,
    color: 'from-sage-400/20 to-sage-500/5',
    iconColor: 'text-sage-600',
    stat: '73%',
    ar: { title: 'تخفيف التوتر والقلق', desc: 'يخفض المساج مستويات هرمون الكورتيزول بشكل ملحوظ مما يقلل القلق ويمنح هدوءاً عميقاً.' },
    en: { title: 'Stress & Anxiety Relief', desc: 'Massage significantly lowers cortisol levels, reducing anxiety and granting deep calm.' },
  },
  {
    icon: Heart,
    color: 'from-red-100/40 to-red-50/10',
    iconColor: 'text-red-500',
    stat: '↑20%',
    ar: { title: 'تحسين الدورة الدموية', desc: 'تحسين تدفق الدم يعزز إيصال الأكسجين والمواد الغذائية إلى خلايا الجسم.' },
    en: { title: 'Improved Circulation', desc: 'Enhanced blood flow improves oxygen and nutrient delivery to body cells.' },
  },
  {
    icon: Moon,
    color: 'from-forest-400/15 to-forest-500/5',
    iconColor: 'text-forest-600',
    stat: '+85%',
    ar: { title: 'نوم أعمق وأفضل', desc: 'يحفز المساج إفراز الميلاتونين والسيروتونين مما يحسن جودة النوم بشكل كبير.' },
    en: { title: 'Deeper, Better Sleep', desc: 'Massage stimulates melatonin and serotonin production, significantly improving sleep quality.' },
  },
  {
    icon: Activity,
    color: 'from-gold-400/20 to-gold-500/5',
    iconColor: 'text-gold-600',
    stat: '↓60%',
    ar: { title: 'تعافي عضلي سريع', desc: 'يسرع تدفق الدم إزالة حمض اللاكتيك ويخفف ألم العضلات بعد التمرين.' },
    en: { title: 'Rapid Muscle Recovery', desc: 'Increased blood flow removes lactic acid and relieves post-workout muscle soreness.' },
  },
  {
    icon: Zap,
    color: 'from-amber-100/40 to-amber-50/10',
    iconColor: 'text-amber-600',
    stat: '+40%',
    ar: { title: 'طاقة ونشاط متجدد', desc: 'يحفز الجهاز العصبي ويعيد توازن الطاقة في الجسم لتشعر بنشاط استثنائي.' },
    en: { title: 'Renewed Energy & Vitality', desc: 'Stimulates the nervous system and restores body energy balance for exceptional vitality.' },
  },
  {
    icon: Wind,
    color: 'from-blue-100/30 to-blue-50/10',
    iconColor: 'text-blue-500',
    stat: '+35%',
    ar: { title: 'مرونة أفضل للجسم', desc: 'يمدد الأربطة والأوتار ويزيد من نطاق الحركة ويحسن مرونة الجسم بشكل عام.' },
    en: { title: 'Enhanced Body Flexibility', desc: 'Stretches ligaments and tendons, increasing range of motion and overall body flexibility.' },
  },
  {
    icon: Smile,
    color: 'from-emerald-100/30 to-emerald-50/10',
    iconColor: 'text-emerald-600',
    stat: '95%',
    ar: { title: 'صحة نفسية متوازنة', desc: 'يطلق المساج الإندورفينات والسيروتونين مما يرفع المزاج ويقلل أعراض الاكتئاب.' },
    en: { title: 'Mental Wellness Balance', desc: 'Massage releases endorphins and serotonin, elevating mood and reducing depressive symptoms.' },
  },
  {
    icon: Shield,
    color: 'from-sage-400/20 to-sage-500/5',
    iconColor: 'text-sage-600',
    stat: '+28%',
    ar: { title: 'تعزيز المناعة', desc: 'تشير الدراسات إلى أن جلسات المساج المنتظمة تعزز نشاط خلايا المناعة الطبيعية.' },
    en: { title: 'Immune System Boost', desc: 'Studies show regular massage sessions enhance natural killer cell activity in the immune system.' },
  },
];

export default function Benefits() {
  const { isAr, t } = useLang();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="benefits"
      ref={ref as React.RefObject<HTMLDivElement>}
      className="py-24 lg:py-32 bg-gold-gradient relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #c9901e, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(201,144,30,0.6))' }} />
            <span className={`text-xs uppercase tracking-[0.3em] font-medium ${isAr ? 'font-tajawal' : 'font-montserrat'}`}
              style={{ color: '#c9901e' }}>
              {t('فوائد مثبتة علمياً', 'Scientifically Proven Benefits')}
            </span>
            <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(201,144,30,0.6))' }} />
          </div>

          <h2 className={`mb-6 leading-tight text-forest-900 ${isAr ? 'font-naskh text-4xl sm:text-5xl' : 'font-cormorant text-4xl sm:text-5xl italic'} font-semibold`}>
            {isAr ? (
              <>لماذا <span className="gold-text">المساج ضرورة؟</span></>
            ) : (
              <>Why Massage Is <span className="gold-text">Essential?</span></>
            )}
          </h2>

          <p className={`text-base max-w-2xl mx-auto text-forest-600 ${isAr ? 'font-tajawal' : 'font-montserrat font-light'}`}>
            {t(
              'أثبتت الدراسات العلمية الحديثة أن جلسات المساج المنتظمة تحقق فوائد جسدية ونفسية عميقة',
              'Modern scientific research proves that regular massage sessions deliver profound physical and psychological benefits'
            )}
          </p>
        </div>

        {/* Benefits grid */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {benefits.map((b, i) => {
            const Icon = b.icon;
            const content = isAr ? b.ar : b.en;
            return (
              <div
                key={i}
                className={`relative p-6 rounded-2xl border border-forest-100 bg-gradient-to-br ${b.color} hover:shadow-xl hover:-translate-y-1 transition-all duration-400 group`}
                style={{ transitionDelay: `${i * 0.05}s`, background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)' }}
              >
                {/* Stat badge */}
                <div className="absolute top-4 right-4 text-xs font-bold font-montserrat text-gold-600 bg-gold-50 px-2 py-0.5 rounded-full border border-gold-200">
                  {b.stat}
                </div>

                {/* Icon */}
                <div className={`inline-flex p-3 rounded-2xl mb-4 bg-white/60 group-hover:scale-110 transition-transform ${isAr ? '' : ''}`}
                  style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.06)' }}>
                  <Icon size={24} className={b.iconColor} />
                </div>

                <h3 className={`font-semibold text-forest-900 mb-2 text-sm ${isAr ? 'font-tajawal text-right' : 'font-montserrat text-left'}`}>
                  {content.title}
                </h3>
                <p className={`text-xs text-forest-600 leading-relaxed ${isAr ? 'font-tajawal text-right' : 'font-montserrat font-light text-left'}`}>
                  {content.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div className={`mt-16 p-8 rounded-3xl text-center transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          style={{
            background: 'linear-gradient(135deg, #163825, #2a6844)',
            boxShadow: '0 20px 60px rgba(26,58,42,0.3)',
          }}>
          <p className={`text-white/90 text-lg mb-2 ${isAr ? 'font-naskh text-2xl' : 'font-cormorant text-2xl italic'}`}>
            {t('ابدأ رحلة عافيتك اليوم', 'Begin Your Wellness Journey Today')}
          </p>
          <p className={`text-white/60 text-sm mb-6 ${isAr ? 'font-tajawal' : 'font-montserrat font-light'}`}>
            {t('احجز جلستك الأولى واكتشف الفرق بنفسك', 'Book your first session and discover the difference yourself')}
          </p>
          <a
            href={`https://wa.me/966500000000?text=${encodeURIComponent(isAr ? 'أريد حجز جلسة مساج' : 'I want to book a massage session')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2"
          >
            <span className={isAr ? 'font-tajawal' : 'font-montserrat'}>
              {t('احجز الآن عبر واتساب', 'Book Now via WhatsApp')}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
