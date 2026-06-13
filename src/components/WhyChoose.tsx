import { Award, Shield, Sparkles, Calendar, UserCheck, ThumbsUp } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const features = [
  {
    icon: Award,
    gradient: 'from-gold-400/15 to-gold-600/5',
    ar: {
      title: 'معالجون معتمدون',
      desc: 'جميع المعالجين حاصلون على شهادات مهنية معتمدة في تقنيات العلاج اليدوي والاسترخاء العضلي، مع خبرة عملية في دعم صحة العضلات وتقليل التوتر الجسدي.',
    },
    en: {
      title: 'Certified Therapists',
      desc: 'All therapists are professionally certified in manual therapy and muscle relaxation techniques with practical experience in supporting muscular health and reducing physical stress.',
    },
  },
  {
    icon: Shield,
    gradient: 'from-sage-400/15 to-sage-600/5',
    ar: {
      title: 'معايير نظافة استثنائية',
      desc: 'نطبق بروتوكولات تعقيم دقيقة وفق معايير السلامة الصحية قبل وبعد كل جلسة لضمان بيئة آمنة تقلل من مخاطر العدوى وتعزز راحة العميل.',
    },
    en: {
      title: 'Exceptional Hygiene Standards',
      desc: 'We follow strict medical-grade sanitation protocols before and after each session to ensure a safe environment that minimizes infection risk and enhances client comfort.',
    },
  },
  {
    icon: Sparkles,
    gradient: 'from-amber-200/20 to-amber-400/5',
    ar: {
      title: 'بيئة علاجية مريحة',
      desc: 'نوفر بيئة مصممة علميًا لتحفيز الاسترخاء العصبي وتقليل التوتر من خلال الإضاءة الهادئة والأجواء المريحة الداعمة للاسترخاء الجسدي.',
    },
    en: {
      title: 'Therapeutic Relaxation Environment',
      desc: 'A scientifically designed environment that promotes nervous system relaxation and stress reduction through calming lighting and a soothing atmosphere.',
    },
  },
  {
    icon: Calendar,
    gradient: 'from-forest-400/15 to-forest-600/5',
    ar: {
      title: 'خدمة متنقلة وحجز مرن',
      desc: 'يمكنك حجز جلستك بسهولة في أي وقت، مع إمكانية وصول المعالج إلى موقعك مباشرة سواء في المنزل أو الفندق أو أي مكان مناسب لك.',
    },
    en: {
      title: 'Mobile Service & Flexible Booking',
      desc: 'Book your session anytime with ease, and have the therapist arrive directly at your location—home, hotel, or any place convenient for you.',
    },
  },
  {
    icon: UserCheck,
    gradient: 'from-gold-400/15 to-gold-600/5',
    ar: {
      title: 'جلسات مخصصة حسب الاحتياج',
      desc: 'يتم تصميم كل جلسة بناءً على تقييم احتياجات الجسم بهدف تحسين الدورة الدموية، تخفيف التشنجات العضلية، وتعزيز الشعور العام بالراحة.',
    },
    en: {
      title: 'Personalized Therapeutic Sessions',
      desc: 'Each session is tailored based on body assessment to improve circulation, relieve muscle tension, and enhance overall well-being.',
    },
  },
  {
    icon: ThumbsUp,
    gradient: 'from-sage-400/15 to-sage-600/5',
    ar: {
      title: 'دعم وخدمة عملاء احترافية',
      desc: 'فريق دعم متخصص ينسق المواعيد ويتابع التجربة بالكامل لضمان رحلة علاجية سلسة من الحجز حتى نهاية الجلسة.',
    },
    en: {
      title: 'Professional Customer Support',
      desc: 'A dedicated support team manages scheduling and oversees the entire experience to ensure a seamless therapeutic journey from booking to completion.',
    },
  },
];

export default function WhyChoose() {
  const { isAr, t } = useLang();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      ref={ref as React.RefObject<HTMLDivElement>}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #f4f7f3 0%, #e6ede4 50%, #f4f7f3 100%)',
      }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(94,130,86,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(201,144,30,0.05) 0%, transparent 50%)
          `,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div
              className="h-px w-16"
              style={{
                background:
                  'linear-gradient(to right, transparent, rgba(201,144,30,0.6))',
              }}
            />
            <span
              className={`text-xs uppercase tracking-[0.3em] font-medium ${
                isAr ? 'font-tajawal' : 'font-montserrat'
              }`}
              style={{ color: '#c9901e' }}
            >
              {t('لماذا تختارنا', 'Why Choose Us')}
            </span>
            <div
              className="h-px w-16"
              style={{
                background:
                  'linear-gradient(to left, transparent, rgba(201,144,30,0.6))',
              }}
            />
          </div>

          <h2
            className={`mb-6 text-forest-900 leading-tight ${
              isAr
                ? 'font-naskh text-4xl sm:text-5xl'
                : 'font-cormorant text-4xl sm:text-5xl italic'
            } font-semibold`}
          >
            {isAr ? (
              <>
                تجربة <span className="gold-text">علاجية متكاملة</span> تصل إليك أينما كنت
              </>
            ) : (
              <>
                A <span className="gold-text">Comprehensive Therapeutic Experience</span> Delivered to You
              </>
            )}
          </h2>

          <p
            className={`text-base max-w-2xl mx-auto text-forest-600 ${
              isAr ? 'font-tajawal' : 'font-montserrat font-light'
            }`}
          >
            {t(
              'نقدم تجربة علاجية احترافية تعتمد على أسس علمية في الاسترخاء العضلي وتحسين الصحة العامة مع خدمة متنقلة تصل إلى موقعك.',
              'We provide a professional therapeutic experience based on scientific principles of muscle relaxation and overall wellness with a mobile service delivered to your location.'
            )}
          </p>
        </div>

        {/* Features grid */}
        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            const content = isAr ? f.ar : f.en;

            return (
              <div
                key={i}
                className="group relative p-8 rounded-3xl bg-white/70 backdrop-blur-sm border border-forest-100/60 hover:border-gold-300/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                style={{
                  boxShadow: '0 4px 24px rgba(26,58,42,0.06)',
                  transitionDelay: `${i * 0.08}s`,
                }}
              >
                {/* Icon */}
                <div
                  className={`inline-flex p-4 rounded-2xl mb-5 transition-all duration-500 group-hover:scale-110 bg-gradient-to-br ${f.gradient}`}
                  style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}
                >
                  <Icon size={26} className="text-forest-700" />
                </div>

                {/* Number */}
                <div className="absolute top-6 right-6 font-cormorant text-5xl font-bold opacity-5 text-forest-900">
                  {i + 1}
                </div>

                <h3
                  className={`text-lg font-semibold text-forest-900 mb-3 ${
                    isAr ? 'font-tajawal text-right' : 'font-montserrat text-left'
                  }`}
                >
                  {content.title}
                </h3>

                <p
                  className={`text-sm text-forest-600 leading-relaxed ${
                    isAr ? 'font-tajawal text-right' : 'font-montserrat font-light text-left'
                  }`}
                >
                  {content.desc}
                </p>

                {/* Bottom line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                  style={{
                    background:
                      'linear-gradient(to right, transparent, #c9901e, transparent)',
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}