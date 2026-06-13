import { MessageCircle, Clock, CheckCircle } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { WHATSAPP_MSG } from '../constants';

const services = [
  {
    image: 'public/side-view-man-relaxing-spa.jpg',
    ar: {
      name: 'مساج سويدي',
      desc: 'يحسن الدورة الدموية. ومثالي للإسترخاء و استعادة النشاط البدني و العقلي.',
      duration: '60 دقيقة',
      price: '350 ريال',
      benefits: ['يحسن الدورة الدموية', 'مثالي للاسترخاء', 'يستعيد النشاط'],
    },
    en: {
      name: 'Swedish Massage',
      desc: 'Improves blood circulation. Ideal for relaxation and restoring physical and mental energy.',
      duration: '60 min',
      price: '350 SAR',
      benefits: ['Improves circulation', 'Ideal for relaxation', 'Restores energy'],
    },
  },
  {
    image: '/closeup-man-getting-back-massage-with-detox-herbal-balls-health-spa.jpg',
    ar: {
      name: 'مساج تايلاندي',
      desc: 'إكتشف سحر المساج التايلاندي و عش تجربة فريدة من الإسترخاء العميق و تجديد الجسم و الذهن.',
      duration: '60 دقيقة',
      price: '400 ريال',
      benefits: ['استرخاء عميق', 'تجديد الجسم', 'تجديد الذهن'],
    },
    en: {
      name: 'Thai Massage',
      desc: 'Discover the magic of Thai massage and experience unique deep relaxation and body-mind renewal.',
      duration: '60 min',
      price: '400 SAR',
      benefits: ['Deep relaxation', 'Body renewal', 'Mind renewal'],
    },
  },
  {
    image: '/thumb-pressure-calf-trigger-points-trigger-release.jpg',
    ar: {
      name: 'مساج شياتسو',
      desc: 'استعيدوا الانسجام بين جسدكم وروحكم من خلال تجربة مساج شياتسو اليباني المميزة.',
      duration: '60 دقيقة',
      price: '450 ريال',
      benefits: ['انسجام الجسد والروح', 'طاقة متوازنة', 'استرخاء ياباني'],
    },
    en: {
      name: 'Shiatsu Massage',
      desc: 'Restore harmony between your body and soul through the distinctive Japanese Shiatsu massage experience.',
      duration: '60 min',
      price: '450 SAR',
      benefits: ['Body-soul harmony', 'Balanced energy', 'Japanese relaxation'],
    },
  },
  {
    image: '/closeup-man-enjoying-relaxing-back-massage-with-honey-spa.jpg',
    ar: {
      name: 'مساج ملكي',
      desc: 'عش تجربة مساج فريدة تجمع بين كل من المساج التايلاندي، السويدي و شياتسو تصل مدته إلى 90 دقيقة.',
      duration: '90 دقيقة',
      price: '500 ريال',
      benefits: ['يجمع 3 أنواع', 'استرخاء فاخر', 'تجربة فريدة'],
    },
    en: {
      name: 'Royal Massage',
      desc: 'Experience a unique massage combining Thai, Swedish, and Shiatsu techniques lasting up to 90 minutes.',
      duration: '90 min',
      price: '500 SAR',
      benefits: ['3 techniques combined', 'Luxury relaxation', 'Unique experience'],
    },
  },
  {
    image: '/close-up-delicious-acai-cereal-bowl.jpg',
    ar: {
      name: 'حمام مغربي عادي',
      desc: 'حمام مغربي بالصابون المغربى مع تفريك للجسم بأكمله لإزالة الجلد الميت و إزالة السموم من الجسم و فتح المسامات.',
      duration: '60 دقيقة',
      price: '350 ريال',
      benefits: ['يزيل الجلد الميت', 'يزيل السموم', 'يفتح المسامات'],
    },
    en: {
      name: 'Regular Moroccan Bath',
      desc: 'Moroccan bath with black soap and full body scrubbing to remove dead skin, detoxify, and open pores.',
      duration: '60 min',
      price: '350 SAR',
      benefits: ['Removes dead skin', 'Detoxifies', 'Opens pores'],
    },
  },
  {
    image: '/coffee-scrub-massage-modern-spa-salon-body-peeling-with-natural-care.jpg',
    ar: {
      name: 'حمام مغربي سنفارة الاعشاب',
      desc: 'حمام مغربي بالصابون المغربى مع تفريك للجسم بأكمله لإزالة الجلد الميت و إزالة السموم من الجسم و فتح المسامات. مع سنفرة الجسم بالأعشاب المفيدة و المنعشة للبشرة.',
      duration: '75 دقيقة',
      price: '450 ريال',
      benefits: ['سنفرة بالأعشاب', 'بشرة منعشة', 'تنقية عميقة'],
    },
    en: {
      name: 'Herbal Scrub Moroccan Bath',
      desc: 'Moroccan bath with black soap, full body scrubbing, and herbal scrub for refreshed and rejuvenated skin.',
      duration: '75 min',
      price: '450 SAR',
      benefits: ['Herbal scrub', 'Refreshed skin', 'Deep purification'],
    },
  },
  {
image: '/everyday-bath-utensils-dark-marble-background.jpg',    ar: {
      name: 'حمام ملكي',
      desc: 'يشمل الحمام الملكي حماما مغربيا بصابون مغربي مع تفريك للجسم و سنفرة للجسم لتفتيح البشرة بالأعشاب و ماء الورد بالإضافة إلى حمام زيت للشعر و كذلك طين البحر مع قناع للوجه وعطور للجسم.',
      duration: '90 دقيقة',
      price: '500 ريال',
      benefits: ['حمام زيت للشعر', 'طين البحر وقناع للوجه', 'عطور للجسم'],
    },
    en: {
      name: 'Royal Moroccan Bath',
      desc: 'Includes Moroccan bath with black soap, full body scrub, herbal lightening scrub with rose water, hair oil bath, sea clay, face mask, and body perfume.',
      duration: '90 min',
      price: '500 SAR',
      benefits: ['Hair oil bath', 'Sea clay & face mask', 'Body perfume'],
    },
  },
  {
    image: '/beautiful-young-girl-beauty-salon.jpg',
    ar: {
      name: 'إزالة الشعر بالشمع',
      desc: 'خدمة إزالة شعر بالشمع الطبيعي للرجال والنساء، بنظافة تامة واحترافية عالية في منزلك.',
      duration: '30 - 90 دقيقة',
      price: '150 - 400 ريال',
      benefits: ['شمع طبيعي', 'بشرة ناعمة', 'نتائج تدوم طويلاً'],
    },
    en: {
      name: 'Wax Hair Removal',
      desc: 'Natural wax hair removal service for men and women, with complete hygiene and high professionalism at your home.',
      duration: '30 - 90 min',
      price: '150 - 400 SAR',
      benefits: ['Natural wax', 'Smooth skin', 'Long-lasting results'],
    },
  },
  {
    image: '/young-woman-applying-natural-lemon-scrub-hands-against-wooden-table.jpg',
    ar: {
      name: 'إزالة الشعر بالسكر',
      desc: 'خدمة إزالة شعر طبيعية بالسكر (السكريت) للرجال والنساء، لطيفة على البشرة ومناسبة للبشرة الحساسة.',
      duration: '30 - 90 دقيقة',
      price: '150 - 400 ريال',
      benefits: ['طبيعي 100%', 'لطيف على البشرة الحساسة', 'يقلل نمو الشعر'],
    },
    en: {
      name: 'Sugar Hair Removal',
      desc: 'Natural sugar wax hair removal service for men and women, gentle on skin and perfect for sensitive skin.',
      duration: '30 - 90 min',
      price: '150 - 400 SAR',
      benefits: ['100% natural', 'Gentle on sensitive skin', 'Reduces hair growth'],
    },
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { isAr, t } = useLang();
  const content = isAr ? service.ar : service.en;

  return (
    <div
      className="rounded-2xl overflow-hidden group"
      style={{
        background: 'linear-gradient(145deg, #ffffff, #f8f6f2)',
        boxShadow: '0 4px 30px rgba(26,58,42,0.08)',
        animationDelay: `${index * 0.1}s`,
      }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={service.image}
          alt={content.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 transition-opacity duration-500"
          style={{ background: 'linear-gradient(to top, rgba(13,36,24,0.8) 0%, transparent 60%)' }} />
      </div>

      {/* Content */}
      <div className={`p-6 ${isAr ? 'text-right' : 'text-left'}`}>
        <h3 className={`text-xl font-semibold text-forest-900 mb-2 ${isAr ? 'font-tajawal' : 'font-cormorant'}`}>
          {content.name}
        </h3>
        <p className={`text-sm text-forest-600 mb-4 leading-relaxed ${isAr ? 'font-tajawal' : 'font-montserrat font-light'}`}>
          {content.desc}
        </p>

        {/* Duration and Price - RTL/LTR adjusted properly */}
        <div className={`flex items-center justify-between gap-4 mb-5 pb-3 border-b border-gold-200/30`}>
          {isAr ? (
            // Arabic: Price on right, Duration on left
            <>
              <div className="flex items-center gap-1.5">
                <span className={`text-base font-bold text-gold-600 ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                  {content.price}
                </span>
              </div>
              <div className="w-px h-5 bg-gold-300/40" />
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-gold-500" />
                <span className={`text-sm font-medium text-forest-700 ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                  {content.duration}
                </span>
              </div>
            </>
          ) : (
            // English: Duration on right, Price on left
            <>
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-gold-500" />
                <span className={`text-sm font-medium text-forest-700 ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                  {content.duration}
                </span>
              </div>
              <div className="w-px h-5 bg-gold-300/40" />
              <div className="flex items-center gap-1.5">
                <span className={`text-base font-bold text-gold-600 ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                  {content.price}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Benefits */}
        <ul className="space-y-1.5 mb-5">
          {content.benefits.map((b, i) => (
            <li key={i} className={`flex items-center gap-2 text-xs text-forest-700 ${isAr ? 'font-tajawal flex-row-reverse justify-end' : 'font-montserrat'}`}>
              <CheckCircle size={13} className="text-sage-500 flex-shrink-0" />
              {b}
            </li>
          ))}
        </ul>

        {/* Book button */}
        <a
          href={WHATSAPP_MSG(isAr ? `أريد حجز ${content.name} - ${content.duration} - ${content.price}` : `I want to book ${content.name} - ${content.duration} - ${content.price}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold w-full flex items-center justify-center gap-2 !text-xs !py-3"
        >
          <MessageCircle size={14} />
          <span className={isAr ? 'font-tajawal' : 'font-montserrat'}>
            {t('احجز الآن', 'Book Now')}
          </span>
        </a>
      </div>
    </div>
  );
}

export default function Services() {
  const { isAr, t } = useLang();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="services"
      ref={ref as React.RefObject<HTMLDivElement>}
      className="py-24 lg:py-32 bg-luxury relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(201,144,30,0.3), transparent)' }} />
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(201,144,30,0.2) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(201,144,30,0.6))' }} />
            <span className={`text-xs uppercase tracking-[0.3em] font-medium ${isAr ? 'font-tajawal' : 'font-montserrat'}`}
              style={{ color: '#c9901e' }}>
              {t('خدماتنا المميزة', 'Our Premium Services')}
            </span>
            <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(201,144,30,0.6))' }} />
          </div>

          <h2 className={`mb-6 leading-tight ${isAr ? 'font-naskh text-4xl sm:text-5xl' : 'font-cormorant text-4xl sm:text-5xl italic'} font-semibold text-white`}>
            {isAr ? (
              <>تشكيلة <span className="gold-shimmer">علاجاتنا الفاخرة</span></>
            ) : (
              <>Our <span className="gold-shimmer">Luxury Treatments</span></>
            )}
          </h2>

          <p className={`text-base max-w-2xl mx-auto text-white/60 ${isAr ? 'font-tajawal' : 'font-montserrat font-light'}`}>
            {t(
              'نقدم لكم خدمات المساج المنزلي والحمام المغربي وإزالة الشعر بأفضل الأسعار',
              'We offer home massage, Moroccan bath, and hair removal services at the best prices'
            )}
          </p>
        </div>

        {/* Services grid */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24"
        style={{ background: 'linear-gradient(to bottom, transparent, #f4f7f3)' }} />
    </section>
  );
}