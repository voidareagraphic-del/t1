'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

function SectionTag({ children, color = '#8B5EA4' }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="section-tag" style={{ color, ['--g' as any]: color }}>
      {children}
    </span>
  );
}

export default function Article1() {
  const { t, dir } = useTranslation();

  return (
    <main className="min-h-screen pt-24 pb-20 relative overflow-hidden">
      {/* Background Graphic Lines */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{backgroundImage:'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>

      <div className="max-w-4xl mx-auto px-5 md:px-8 relative" style={{ direction: dir }}>
        {/* Back Link */}
        <div className="mb-8 mt-5">
          <Link href="/articles" className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors">
            {dir === 'rtl' ? <ArrowRight size={14}/> : <ArrowLeft size={14}/>} {dir === 'rtl' ? 'بازگشت به مقالات' : 'Back to articles'}
          </Link>
        </div>

        {/* Metadata */}
        <span className="px-3 py-1 rounded text-[10px] font-bold bg-[#A8CCE0]/15 text-[#A8CCE0] border border-[#A8CCE0]/30 inline-block mb-4">THERMODYNAMICS</span>
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
          {t('blog.post1_title')}
        </h1>
        <div className="flex items-center gap-4 text-xs text-white/40 mb-10 pb-6 border-b border-white/8 font-medium">
          <span className="flex items-center gap-1.5"><Calendar size={13}/> ۲۰۲۶/۰۳/۱۵</span>
          <span className="flex items-center gap-1.5"><User size={13}/> {t('blog.engineering')}</span>
        </div>

        {/* Main Image */}
        <div className="rounded-2xl overflow-hidden h-96 mb-10 shadow-2xl border border-white/5">
          <img src="/images/coldroom_storage.webp" alt="Thermodynamic cold storage mock" className="w-full h-full object-cover" />
        </div>

        {/* Prose Content */}
        <div className="text-white/80 text-sm md:text-base leading-loose space-y-6 text-right md:text-inherit">
          <p className="font-semibold text-lg text-white">
            {dir === 'rtl'
              ? 'در کاربری‌های سرمایش صنعتی و تونل‌های انجماد عمیق، مبحث ایزولاسیون دیوارگاه‌ها به هیچ وجه فرعی نیست. فوم‌های عایق پلی‌اورتان (PUR) و پلی‌ایزوسیانورات (PIR) محبوب‌ترین متریال‌ها هستند اما تفاوت ساختاری آنها چطور بر هزینه‌های اقتصادی کارخانجات اثرگذار است؟'
              : 'In industrial deep refrigeration cold locks down to -40°C, thermodynamic wall envelopes play a major economic role. While standard PUR foam remains highly utilized, PIR structures establish premium defense points worth noting.'
            }
          </p>

          <h2 className="text-xl font-extrabold text-white pt-6 border-t border-white/5 mb-4">
            {dir === 'rtl' ? '۱. شیمی پلیمر: تفاوت پایه‌ای PIR و PUR' : '1. Polymer Chemistry: Understanding the bonds'}
          </h2>
          <p>
            {dir === 'rtl'
              ? 'عایق PUR از واکنش متداول پلی‌ال و ایزوسیانات حاصل می‌شود. با این حال، عایق PIR از طریق واکنش ایزوسیانات با خودش در حضور کاتالیزورهای ویژه برای تولید باندهای حلقوی ایزوسیانورات متبلور می‌گردد. این ساختار حلقوی سه‌بعدی به پایداری حرارتی و مقاومت آتش استثنایی PIR می‌انجامد.'
              : 'PIR is manufactured with an excess isocyanate ratio and specialized catalytic triggers, forming stable trimer ring structures called isocyanurates. This tight molecular lattice grants PIR phenomenal rigidity and supreme fire-resistance.'
            }
          </p>

          <div className="glass-dark border border-white/8 p-6 rounded-2xl my-8">
            <h4 className="text-white font-bold flex items-center gap-2 mb-3"><ShieldCheck className="text-[#7AB648]" size={18}/> {dir === 'rtl' ? 'داده تجربی: ضریب انتقال حرارت در دمای منفی ۴۰ درجه' : 'Empirical Data: Thermal conductivity at -40°C'}</h4>
            <p className="text-xs text-white/60 mb-0 leading-relaxed">
              {dir === 'rtl'
                ? 'تحت تست‌های تجربی آسه پانل، فوم PIR ضریب حرارتی بی نظیر λD = 0.022 W/m·K را حفظ می‌کند. این مقاومت بسیار قوی، جذب رطوبت فوم را بیش از ۸۵ درصد در مقایسه با فوم‌های پلی‌استایرن معمول مهار می‌کند و از ایجاد پل‌های حرارتی در فاق و زبانه جلوگیری می‌نماید.'
                : 'Under clinical stress arrays, premium PIR retains an ideal λD=0.022 value. It rejects moisture migrations 85% better than competitive polystyrene overlays, maintaining gastight containment with zero local bridges.'
              }
            </p>
          </div>

          <h2 className="text-xl font-extrabold text-white pt-6 mb-4">
            {dir === 'rtl' ? '۲. مهار استهلاک کمپرسورها با عایق‌بندی همبست' : '2. Reducing Compressor Fatigue with Tight Envelopes'}
          </h2>
          <p>
            {dir === 'rtl'
              ? 'یک سردخانه زیر صفر بزرگ صنعتی را در نظر بگیرید. در صورتی که عایق‌بندی پانل‌ها به دلیل ضخامت ناکافی یا نشت درزها دچار ضعف عایق‌ کاری باشد، حرارت بیرونی دایما نفوذ می‌کند. این موضوع، یعنی کمپرسورها باید در بازه‌های طولانی‌تری بدون وقفه کار کنند که استهلاک مکانیکی، فرسایش سریع اورینگ‌ها و افزایش وحشتناک قبض‌های برق را در بر دارد.'
              : 'A major sub-zero logistics warehouse suffering from thermal leaks forces refrigeration compressors to carry massive active duty cycles. Overworking compressors accelerates mechanical wear and tear, and produces high electrical bills.'
            }
          </p>

          <div className="p-6 rounded-2xl bg-[#0f1320] border border-[#2D4FA3]/15 flex items-start gap-4 my-8">
            <HelpCircle className="text-[#A8CCE0] mt-1 flex-shrink-0" size={20}/>
            <div>
              <h5 className="font-extrabold text-white mb-2">{dir === 'rtl' ? 'نتیجه‌گیری برای انتخاب پروژه:' : 'Final Engineering Recommendation:'}</h5>
              <p className="text-xs text-white/50 leading-relaxed mb-0">
                {dir === 'rtl'
                  ? 'بر اساس مشاوره فنی مهندسین آسه تجارت آسیا، استفاده از پانل‌های PIR با ضخامت‌های ۱۲۰ تا ۲۰۰ میلی‌متر برای سردخانه‌های مواد منجمد و زیر صفر توجیه اقتصادی کامل دارد و مبالغ اولیه عایق‌کاری را در کمتر از ۱۸ ماه از طریق ذخیره مصرف برق جبران می‌کند.'
                  : 'For clinical storage and extreme sub-zero installations, standardizing on a 120-200mm high density PIR core pays off within 18 months solely through major reductions in monthly energetic decay fees.'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

