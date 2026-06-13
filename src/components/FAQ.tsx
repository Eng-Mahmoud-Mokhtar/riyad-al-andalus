import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const faqs = [
  {
    ar: {
      q: 'كيف أحصل على الخدمة في المنزل؟',
      a: 'ببساطة! تواصل معنا عبر واتساب، وحدد الوقت المناسب، وسيأتي فريقنا المتخصص إلى منزلك في أي مكان بالرياض. نوفر لك جميع المعدات اللازمة لتحصل على تجربة سبا منزلية كاملة.',
    },
    en: {
      q: 'How do I receive service at home?',
      a: 'Simply contact us via WhatsApp, set the convenient time, and our specialized team will come to your home anywhere in Riyadh. We provide all necessary equipment for a complete home spa experience.',
    },
  },
  {
    ar: {
      q: 'ما هي أنواع المساج المتوفرة في المنزل؟',
      a: 'نقدم مساج استرخائي سويدي لتخفيف التوتر، مساج عميق للعضلات للتخلص من الآلام، مساج بالأحجار الساخنة لتحسين الدورة الدموية، ومساج للقدمين. جميع الجلسات بإشراف معالجين محترفين.',
    },
    en: {
      q: 'What massage types are available at home?',
      a: 'We offer Swedish relaxation massage for stress relief, deep tissue massage for pain relief, hot stone massage to improve blood circulation, and foot massage. All sessions are supervised by professional therapists.',
    },
  },
  {
    ar: {
      q: 'ما هو الحمام المغربي المنزلي وماذا يشمل؟',
      a: 'الحمام المغربي المنزلي هو تجربة تقليدية مغربية تشمل التبخير لفتح المسام، تنظيف عميق بالصابون الأسود (السافون بلدي)، تقشير الجسم بالكيسة المغربية لإزالة الجلد الميت، ثم مساج بزيت الأرغان لترطيب وتغذية البشرة. نأتي بكل المستلزمات للمنزل.',
    },
    en: {
      q: 'What is a home Moroccan bath and what does it include?',
      a: 'The home Moroccan bath is a traditional Moroccan experience including steaming to open pores, deep cleansing with black soap (Savon Beldi), full body exfoliation with a Kessa glove, then argan oil massage to hydrate and nourish the skin. We bring all supplies to your home.',
    },
  },
  {
    ar: {
      q: 'ما هي فوائد الحمام المغربي للجسم؟',
      a: 'الحمام المغربي ينظف البشرة بعمق من الشوائب والخلايا الميتة، يحفز الدورة الدموية، يزيل السموم من الجسم، يقلل من ظهور السيلوليت، يرطب البشرة ويمنحها نعومة وإشراقاً، كما يساعد على الاسترخاء العميق وتخفيف التوتر.',
    },
    en: {
      q: 'What are the benefits of Moroccan bath for the body?',
      a: 'Moroccan bath deeply cleanses the skin from impurities and dead cells, stimulates blood circulation, removes toxins from the body, reduces the appearance of cellulite, hydrates and gives skin smoothness and radiance, and also helps deep relaxation and stress relief.',
    },
  },
  {
    ar: {
      q: 'هل تقدمون خدمة إزالة الشعر في المنزل؟',
      a: 'نعم، نقدم إزالة شعر احترافية في المنزل بنوعيها: إزالة بالشمع (واكس) لجميع مناطق الجسم بحساسية وعناية، وإزالة بالسكر (سكرينج) الطبيعي للبشرة الحساسة. نستخدم مواد طبيعية عالية الجودة.',
    },
    en: {
      q: 'Do you offer home hair removal services?',
      a: 'Yes, we provide professional home hair removal of both types: waxing for all body areas with sensitivity and care, and natural sugaring for sensitive skin. We use high-quality natural materials.',
    },
  },
  {
    ar: {
      q: 'ما فوائد إزالة الشعر بالشمع مقارنة بالحلاقة؟',
      a: 'إزالة الشعر بالشمع تدوم لفترة أطول (3-6 أسابيع)، تزيل الشعر من الجذر فلا يظهر بسرعة، الشعر النامي يصبح أخف وأقل كثافة، لا تسبب خشونة أو التهابات الجلد، كما تقشر البشرة بلطف وتزيل الجلد الميت.',
    },
    en: {
      q: 'What are the benefits of waxing compared to shaving?',
      a: 'Waxing lasts longer (3-6 weeks), removes hair from the root so it doesn\'t grow back quickly, regrown hair becomes lighter and less dense, doesn\'t cause roughness or skin inflammation, and also gently exfoliates the skin removing dead cells.',
    },
  },
  {
    ar: {
      q: 'ما فوائد المساج اليومي للصحة؟',
      a: 'المساج يقلل التوتر والقلق، يحسن جودة النوم، يخفف آلام العضلات والمفاصل، يحسن الدورة الدموية، يقوي المناعة، يقلل الصداع الناتج عن التوتر، يحسن مرونة الجسم، ويزيد إفراز هرمونات السعادة (الإندورفين).',
    },
    en: {
      q: 'What are the daily health benefits of massage?',
      a: 'Massage reduces stress and anxiety, improves sleep quality, relieves muscle and joint pain, improves blood circulation, strengthens immunity, reduces tension headaches, improves body flexibility, and increases the release of happiness hormones (endorphins).',
    },
  },
  {
    ar: {
      q: 'هل الخدمة آمنة وخصوصية؟',
      a: 'نعم تماماً. نضمن خصوصية تامة في منزلك. جميع المعالجين مدربون ومؤهلون، ويمكنك طلب معالج من نفس الجنس. نستخدم منتجات طبيعية 100% ومعقمة لضمان أعلى معايير الأمان والجودة.',
    },
    en: {
      q: 'Is the service safe and private?',
      a: 'Absolutely. We guarantee complete privacy in your home. All therapists are trained and qualified, and you can request a same-gender therapist. We use 100% natural and sterilized products to ensure the highest safety and quality standards.',
    },
  },
  {
    ar: {
      q: 'ما هي أوقات العمل للخدمة المنزلية؟',
      a: 'نعمل من الاثنين إلى الخميس من الساعة 3 عصراً حتى 12 ليلاً، والجمعة والسبت من 3 عصراً حتى 1 بعد منتصف الليل. يمكنك التواصل عبر واتساب لتحديد الموعد المناسب.',
    },
    en: {
      q: 'What are the working hours for home service?',
      a: 'We work Monday to Thursday from 3 PM to 12 AM, and Friday to Saturday from 3 PM to 1 AM. Contact us via WhatsApp to set your convenient appointment.',
    },
  },
];

export default function FAQ() {
  const { isAr } = useLang();
  const { ref, isVisible } = useScrollReveal();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      ref={ref as React.RefObject<HTMLDivElement>}
      className="py-24 lg:py-32 bg-sage-gradient relative overflow-hidden"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, rgba(201,144,30,0.6))' }} />
            <HelpCircle size={18} className="text-gold-600" />
            <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, rgba(201,144,30,0.6))' }} />
          </div>

          <h2 className={`mb-4 text-forest-900 leading-tight ${isAr ? 'font-naskh text-4xl sm:text-5xl' : 'font-cormorant text-4xl sm:text-5xl italic'} font-semibold`}>
            {isAr ? (
              <>الأسئلة <span className="gold-text">الشائعة</span></>
            ) : (
              <>Frequently Asked <span className="gold-text">Questions</span></>
            )}
          </h2>
        </div>

        {/* FAQ items */}
        <div className={`space-y-3 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {faqs.map((faq, i) => {
            const content = isAr ? faq.ar : faq.en;
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="rounded-2xl overflow-hidden border transition-all duration-300"
                style={{
                  borderColor: isOpen ? 'rgba(201,144,30,0.4)' : 'rgba(94,130,86,0.15)',
                  background: isOpen ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.5)',
                  boxShadow: isOpen ? '0 8px 32px rgba(201,144,30,0.1)' : '0 2px 8px rgba(26,58,42,0.05)',
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`w-full flex items-center justify-between p-6 text-${isAr ? 'right' : 'left'} transition-colors`}
                >
                  <span className={`font-medium text-forest-900 pr-4 ${isAr ? 'font-tajawal text-base' : 'font-montserrat text-sm'}`}
                    style={{ direction: isAr ? 'rtl' : 'ltr' }}>
                    {content.q}
                  </span>
                  <div
                    className={`flex-shrink-0 p-1.5 rounded-full transition-all duration-300 ${isOpen ? 'bg-gold-100' : 'bg-forest-50'}`}
                    style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  >
                    <ChevronDown size={18} className={isOpen ? 'text-gold-600' : 'text-forest-500'} />
                  </div>
                </button>

                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{ maxHeight: isOpen ? '300px' : '0', opacity: isOpen ? 1 : 0 }}
                >
                  <div className="px-6 pb-6">
                    <div className="h-px mb-4" style={{ background: 'linear-gradient(to right, rgba(201,144,30,0.3), transparent)' }} />
                    <p className={`text-forest-600 leading-relaxed text-sm ${isAr ? 'font-tajawal text-right' : 'font-montserrat font-light text-left'}`}
                      style={{ direction: isAr ? 'rtl' : 'ltr' }}>
                      {content.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}