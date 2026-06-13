import { useEffect, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const testimonials = [
  {
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120',
    ar: {
      name: 'عبدالله السبيعي',
      city: 'الرياض',
      text: 'حجزت جلسة مساج منزلي مع رياض الأندلس وكانت التجربة ممتازة. الالتزام بالموعد والاحترافية في التعامل أعطاني راحة كبيرة، والخدمة داخل المنزل وفرت علي الكثير من الوقت.',
    },
    en: {
      name: 'Abdullah Al-Subaie',
      city: 'Riyadh',
      text: 'I booked a home massage session with Riad Al Andalus and the experience was excellent. Their punctuality and professionalism made me feel comfortable, and the home service saved me a lot of time.',
    },
    rating: 5,
  },
  {
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=120',
    ar: {
      name: 'خالد القحطاني',
      city: 'الرياض',
      text: 'بعد يوم عمل طويل كنت أحتاج للاسترخاء، وخدمة رياض الأندلس كانت أكثر من رائعة. الأجواء الهادئة وجودة الخدمة جعلتني أكرر التجربة أكثر من مرة.',
    },
    en: {
      name: 'Khalid Al-Qahtani',
      city: 'Riyadh',
      text: 'After a long workday, I needed relaxation, and Riad Al Andalus exceeded expectations. The calm atmosphere and quality service made me repeat the experience several times.',
    },
    rating: 5,
  },
  {
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=120',
    ar: {
      name: 'نوف العتيبي',
      city: 'الرياض',
      text: 'جربت الحمام المغربي المنزلي وكانت تجربة مريحة جدًا. الاهتمام بالتفاصيل والنظافة والخصوصية كان واضحًا من البداية وحتى نهاية الجلسة.',
    },
    en: {
      name: 'Nouf Al-Otaibi',
      city: 'Riyadh',
      text: 'I tried the home Moroccan bath service and it was extremely relaxing. The attention to detail, cleanliness, and privacy was evident from start to finish.',
    },
    rating: 5,
  },
  {
    avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=120',
    ar: {
      name: 'تركي المطيري',
      city: 'الرياض',
      text: 'ما أعجبني في رياض الأندلس هو سهولة الحجز عبر الواتساب وسرعة الرد. الخدمة وصلت في الوقت المحدد وكانت التجربة راقية ومريحة.',
    },
    en: {
      name: 'Turki Al-Mutairi',
      city: 'Riyadh',
      text: 'What I liked most about Riad Al Andalus was the easy WhatsApp booking and quick response. The service arrived on time and the experience was elegant and relaxing.',
    },
    rating: 5,
  },
  {
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120',
    ar: {
      name: 'ريم الحربي',
      city: 'الرياض',
      text: 'خدمة منزلية راقية جدًا. شعرت بالراحة والخصوصية طوال الجلسة، وأعجبني الاهتمام بالنظافة والتنظيم. أنصح بها لكل من يبحث عن الاسترخاء داخل المنزل.',
    },
    en: {
      name: 'Reem Al-Harbi',
      city: 'Riyadh',
      text: 'A truly premium home service. I felt comfortable and private throughout the session, and I appreciated the cleanliness and organization. Highly recommended for anyone seeking relaxation at home.',
    },
    rating: 5,
  },
];

export default function Testimonials() {
  const { isAr, t } = useLang();
  const { ref, isVisible } = useScrollReveal();
  const [current, setCurrent] = useState(0);
  const [isAuto, setIsAuto] = useState(true);

  useEffect(() => {
    if (!isAuto) return;
    const id = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(id);
  }, [isAuto]);

  const prev = () => { setIsAuto(false); setCurrent(c => (c - 1 + testimonials.length) % testimonials.length); };
  const next = () => { setIsAuto(false); setCurrent(c => (c + 1) % testimonials.length); };

  const t2 = testimonials[current];
  const content = isAr ? t2.ar : t2.en;

  return (
    <section
      ref={ref as React.RefObject<HTMLDivElement>}
      className="py-24 lg:py-32 bg-luxury relative overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/3757952/pexels-photo-3757952.jpeg?auto=compress&cs=tinysrgb&w=1920')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at center, rgba(13,36,24,0.6) 0%, rgba(6,24,16,0.95) 100%)'
      }} />

      <div className={`relative z-10 max-w-4xl mx-auto px-4 sm:px-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 md:w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(201,144,30,0.6))' }} />
            <span className={`text-xs uppercase tracking-[0.3em] font-medium ${isAr ? 'font-tajawal' : 'font-montserrat'}`}
              style={{ color: '#c9901e' }}>
              {t('آراء عملائنا', 'Client Reviews')}
            </span>
            <div className="h-px w-12 md:w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(201,144,30,0.6))' }} />
          </div>

          <h2 className={`leading-tight text-white ${isAr ? 'font-naskh text-3xl sm:text-4xl md:text-5xl' : 'font-cormorant text-3xl sm:text-4xl md:text-5xl italic'} font-semibold`}>
            {isAr ? (
              <>ماذا يقول <span className="gold-shimmer">عملاؤنا؟</span></>
            ) : (
              <>What Our <span className="gold-shimmer">Clients Say</span></>
            )}
          </h2>
        </div>

        {/* Testimonial card - Fixed for mobile */}
        <div key={current} className="relative p-6 sm:p-8 md:p-12 rounded-2xl md:rounded-3xl glass-card border border-white/10 text-center transition-all duration-500 overflow-visible">
          {/* Quote icon - adjusted for mobile */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 md:top-8 md:left-8 opacity-20">
            <Quote size={32} className="md:hidden text-gold-400" />
            <Quote size={48} className="hidden md:block text-gold-400" />
          </div>

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-5 md:mb-6">
            {[...Array(t2.rating)].map((_, i) => (
              <Star key={i} size={16} className="md:hidden fill-gold-500 text-gold-500" />
            ))}
            {[...Array(t2.rating)].map((_, i) => (
              <Star key={i} size={18} className="hidden md:block fill-gold-500 text-gold-500" />
            ))}
          </div>

          {/* Text */}
          <p className={`text-white/80 text-sm sm:text-base md:text-lg leading-relaxed mb-6 md:mb-8 max-w-2xl mx-auto italic ${isAr ? 'font-tajawal text-base md:text-xl' : 'font-cormorant text-base md:text-xl'}`}>
            "{content.text}"
          </p>

          {/* Author */}
          <div className="flex items-center justify-center gap-3 md:gap-4">
            <img
              src={t2.avatar}
              alt={content.name}
              className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full object-cover border-2"
              style={{ borderColor: 'rgba(201,144,30,0.5)' }}
            />
            <div className={isAr ? 'text-right' : 'text-left'}>
              <div className={`font-semibold text-white text-sm sm:text-base md:text-base ${isAr ? 'font-tajawal' : 'font-montserrat'}`}>
                {content.name}
              </div>
              <div className={`text-xs sm:text-sm ${isAr ? 'font-tajawal' : 'font-montserrat'}`}
                style={{ color: 'rgba(201,144,30,0.7)' }}>
                {content.city}
              </div>
            </div>
          </div>
        </div>

        {/* Controls - Adjusted for mobile */}
        <div className="flex items-center justify-center gap-4 md:gap-6 mt-6 md:mt-8">
          <button 
            onClick={prev} 
            className="p-2 md:p-3 rounded-full border border-white/20 text-white/60 hover:border-gold-500/50 hover:text-gold-400 transition-all"
          >
            {isAr ? <ChevronRight size={18} className="md:w-5 md:h-5" /> : <ChevronLeft size={18} className="md:w-5 md:h-5" />}
          </button>

          <div className="flex gap-1.5 md:gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setIsAuto(false); setCurrent(i); }}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? '20px' : '6px',
                  height: '6px',
                  background: i === current ? 'linear-gradient(to right, #c9901e, #e3a83c)' : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>

          <button 
            onClick={next} 
            className="p-2 md:p-3 rounded-full border border-white/20 text-white/60 hover:border-gold-500/50 hover:text-gold-400 transition-all"
          >
            {isAr ? <ChevronLeft size={18} className="md:w-5 md:h-5" /> : <ChevronRight size={18} className="md:w-5 md:h-5" />}
          </button>
        </div>
      </div>

      {/* Add custom CSS to ensure visibility on mobile */}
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
        
        .glass-card {
          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }
        
        /* Ensure section is visible on mobile */
        @media (max-width: 768px) {
          .bg-luxury {
            display: block !important;
            visibility: visible !important;
            overflow: visible !important;
          }
        }
      `}</style>
    </section>
  );
}