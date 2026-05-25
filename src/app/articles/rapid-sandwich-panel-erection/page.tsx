'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

export default function Article3() {
  const { t, dir } = useTranslation();

  return (
    <main className="min-h-screen pt-24 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]"
        style={{backgroundImage:'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>

      <div className="max-w-4xl mx-auto px-5 md:px-8 relative" style={{ direction: dir }}>
        <div className="mb-8 mt-5">
          <Link href="/articles" className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors">
            {dir === 'rtl' ? <ArrowRight size={14}/> : <ArrowLeft size={14}/>} {dir === 'rtl' ? 'بازگشت به مقالات' : 'Back to articles'}
          </Link>
        </div>

        <span className="px-3 py-1 rounded text-[10px] font-bold bg-[#7AB648]/15 text-[#7AB648] border border-[#7AB648]/30 inline-block mb-4">CONSTRUCTION PERFORMANCE</span>
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
          {t('blog.post3_title')}
        </h1>
        <div className="flex items-center gap-4 text-xs text-white/40 mb-10 pb-6 border-b border-white/8 font-medium">
          <span className="flex items-center gap-1.5"><Calendar size={13}/> ۲۰۲۶/۰۵/۰۲</span>
          <span className="flex items-center gap-1.5"><User size={13}/> {t('blog.engineering')}</span>
        </div>

        <div className="rounded-2xl overflow-hidden h-96 mb-10 shadow-2xl border border-white/5">
          <img src="/images/production_line.webp" alt="Continuous lamination steel coil" className="w-full h-full object-cover" />
        </div>

        <div className="text-white/80 text-sm md:text-base leading-loose space-y-6 text-right md:text-inherit">
          <p className="font-semibold text-lg text-white">
            {dir === 'rtl'
              ? 'زمان با ارزش‌ترین ارز در پروژه‌های صنعتی است. استفاده از ساندویچ پانل‌ها به عنوان سریع‌ترین و با کیفیت‌ترین روش ساخت سازه‌های بزرگ شناخته می‌شود. این انقلاب ساخت تا چه میزان هزینه‌ها را کاهش می‌دهد؟'
              : 'Speed of execution is the definitive currency in industrial mega-builds. Modern composite panel enclosures substitute slow classic processes, compressing assembly schedules while elevating durability.'
            }
          </p>

          <h2 className="text-xl font-extrabold text-white pt-6 border-t border-white/5 mb-4">
            {dir === 'rtl' ? '۱. کاهش ۶۰ درصدی زمان ساخت' : '1. Compressing Installation Schedules by 60%'}
          </h2>
          <p>
            {dir === 'rtl'
              ? 'بر خلاف دیوارهای بلوکی و بتنی پیش‌ساخته که نیازمند ملات، خشک‌شدن و تکیه‌گاه‌های فرعی سنگین هستند، ساندویچ پانل‌های دیواری و سقفی آسه با سیستم‌های پیش‌ساخته و سبک خود، به محض ورود به محل پروژه آماده نصب مصلحتی هستند. تیم‌های مجرب می‌توانند صدها متر مربع از دیوارگاه یا سقف را تنها در یک شیفت کاری مستحکم سازند.'
              : 'Unlike classic brick-and-mortar masonry which requires extended drying periods and heavy support structures, pre-fabricated lightweight composite panels are ready for immediate steel frame attachment.'
            }
          </p>

          <div className="p-6 rounded-2xl glass-dark border border-white/8 flex items-start gap-4 my-8 text-right md:text-inherit">
            <Layers className="text-[#7AB648] mt-1 flex-shrink-0" size={20}/>
            <div>
              <h5 className="font-extrabold text-white mb-2">{dir === 'rtl' ? 'تسهیل کاهش وزن مرده سازه' : 'Dead Load Reductions'}</h5>
              <p className="text-xs text-white/50 leading-relaxed mb-0">
                {dir === 'rtl'
                  ? 'سبک بودن پانل‌ها به کاهش قابل توجه وزن مرده‌ی سازه منتهی می‌شود. این یعنی کاهش ضخامت سنگ آهن و ستون‌های فولادی و صرفه‌جویی چند تنی در پی‌ریزی و فونداسیون پایه کل مستغل صنعتی شما.'
                  : 'The minimal dead weight forces down overall structural requirements. This allows building engineers to scale down steel frame structural thicknesses and footing volumes, delivering immense capital savings.'
                }
              </p>
            </div>
          </div>

          <h2 className="text-xl font-extrabold text-white pt-4 mb-4">
            {dir === 'rtl' ? '۲. مهار ماندگار نفوذ آب‌وهوا' : '2. Weatherproof Facade Envelopes'}
          </h2>
          <p>
            {dir === 'rtl'
              ? 'عایق سقفی پنج‌گام و سه‌گام آسه با گام‌های بلند اورلپ خود مانع از نفوذ آب در زمان تندبادهای تند و طوفانی می‌شود. این سیستم گام‌ها، حرکت سیل‌آسای برفاب را تسهیل نموده و پایداری سقف‌های سوله را تحت تندترین بارندگی‌ها تضمین می‌نماید.'
              : 'Our advanced 3-rib and 5-rib corrugated profiles prevent winter storm leaks. Overlapping ribs channel heavy rain and melting snow outward and away, ensuring a permanent weather lock on roofs.'
            }
          </p>
        </div>
      </div>
    </main>
  );
}

