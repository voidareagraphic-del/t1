'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslation } from '@/components/TranslationContext';

function SectionTag({ children, color = '#8B5EA4' }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="section-tag" style={{ color, ['--g' as any]: color }}>
      {children}
    </span>
  );
}

export default function AboutPage() {
  const { t, dir } = useTranslation();

  return (
    <main className="min-h-screen pt-24 pb-20 overflow-hidden relative">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{backgroundImage:'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>

      <div className="max-w-7xl mx-auto px-5 md:px-16 relative" style={{ direction: dir }}>
        <div className="text-center mb-16 max-w-3xl mx-auto mt-10">
          <SectionTag>{t('about.tag')}</SectionTag>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
            {t('about.title')}
          </h1>
          <p className="text-white/60 text-lg leading-loose">
            {t('about.desc')}
          </p>
        </div>

        {/* 3 Step Card Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-right md:text-inherit">
          {[
            { t: t('about.box1_title'), c: '#7AB648', d: t('about.box1_desc') },
            { t: t('about.box2_title'), c: '#2D4FA3', d: t('about.box2_desc') },
            { t: t('about.box3_title'), c: '#8B5EA4', d: t('about.box3_desc') },
          ].map(({t,c,d}, idx)=>(
            <div key={idx} className="card p-8 flex flex-col justify-between hover:border-white/15 transition-all">
              <div>
                <div className="text-5xl font-black mb-6" style={{ color: `${c}33` }}>0{idx+1}</div>
                <h3 className="font-extrabold text-white text-xl mb-4 leading-snug">{t}</h3>
                <p className="text-white/50 text-sm leading-loose">{d}</p>
              </div>
              <div className="w-12 h-1 rounded-full mt-6" style={{ background: c }}/>
            </div>
          ))}
        </div>

        {/* Large Layout Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 text-right md:text-inherit">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-black text-white mb-6 leading-snug">
              {dir === 'rtl' 
                ? 'زنجیره ارزش پیشرفته؛ از ایده تا نصب نهایی'
                : 'Advanced Value Chain: From Conception to Final Installation'
              }
            </h2>
            <p className="text-white/60 text-base leading-loose mb-6">
              {dir === 'rtl'
                ? 'ما در آسه پانل فراتر از ساخت یک پوشش ساده فلزی گام برمی‌داریم. داستان رشد ما پیوستن تخصص‌هاست: تخصص صنعت برودت از آسه تجارت آسیا و تخصص ساخت پیشرفته ساختمانی از خطوط تولید مداوم تمام اتوماتیک.'
                : 'At Aseh Panel, we move far beyond simply rolling sheet metals. Our path merges deep refrigeration experience with state-of-the-art building envelope smart fabrication.'
              }
            </p>
            <p className="text-white/60 text-base leading-loose">
              {dir === 'rtl'
                ? 'مهندسی حرارتی پیشرفته، مهار شعله‌های حریق و تضمین هوابندی مداوم ستون‌های ما برای ارتقای ارزش هر کارخانه، سردخانه لوجستیک یا اتاق تمیز در سراسر منطقه است.'
                : 'Permanent thermodynamic blockages, supreme fire self-extinction under heat loads, and zero joint pressure loss form our core pillars to secure your building efficiency.'
              }
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <img src="/images/facade.webp" alt="Engineering building layout" className="w-full h-80 object-cover rounded-2xl shadow-xl border border-white/5" />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#0D0D1A] to-transparent opacity-20"/>
          </div>
        </div>

        {/* Partner CTA Banner */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/5">
          <img src="/images/section-exterior.webp" alt="Corporate facility facade architecture" className="w-full h-80 object-cover"/>
          <div className="absolute inset-0 bg-[#0D0D1A]/55" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-4 leading-tight">{t('about.cta_title')}</h3>
            <p className="text-white/80 text-sm leading-relaxed mb-8">
              {t('about.cta_desc')}
            </p>
            <Link href="/contact" className="btn-primary">
              {t('about.cta_btn')}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

