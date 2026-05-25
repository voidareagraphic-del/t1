'use client';

import React from 'react';
import Link from 'next/link';
import { Microscope, Award, ShieldAlert, BadgeHelp, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

function SectionTag({ children, color = '#8B5EA4' }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="section-tag" style={{ color, ['--g' as any]: color }}>
      {children}
    </span>
  );
}

export default function CleanRoomPage() {
  const { t, dir } = useTranslation();

  const features = [
    { t: t('pdf.cr.f1_title'), d: t('pdf.cr.f1_desc'), c: '#8B5EA4' },
    { t: t('pdf.cr.f2_title'), d: t('pdf.cr.f2_desc'), c: '#7AB648' },
    { t: t('pdf.cr.f3_title'), d: t('pdf.cr.f3_desc'), c: '#2D4FA3' },
    { t: t('pdf.cr.f4_title'), d: t('pdf.cr.f4_desc'), c: '#A8CCE0' },
    { t: t('pdf.cr.f5_title'), d: t('pdf.cr.f5_desc'), c: '#8B5EA4' },
  ];

  const industries = [
    { name: dir === 'rtl' ? 'صنایع داروسازی' : 'Pharmaceuticals', icon: '💊', desc: 'GMP-compliant. Iso sterile parameters.' },
    { name: dir === 'rtl' ? 'اتاق‌های عمل بیمارستانی' : 'Surgical Theatres', icon: '🏥', desc: 'Airtight micro joints. Pressure controls.' },
    { name: dir === 'rtl' ? 'صنایع لبنی و کنسروی' : 'Food Processing', icon: '🥛', desc: 'HACCP hygienic wall coverings.' },
    { name: dir === 'rtl' ? 'صنایع الکترونیک و نیمه‌هادی' : 'Semiconfable Labs', icon: '⚡', desc: 'Micro particle resistance. ESD coatings.' },
    { name: dir === 'rtl' ? 'آزمایشگاه‌های بیوتکنولوژی' : 'Research Labs', icon: '🔬', desc: 'Bio safety enclosures. Pressure bounds.' },
  ];

  const specs = [
    { k: t('pdf.cr.specs_core'), v: t('pdf.cr.specs_core_v') },
    { k: t('pdf.cr.specs_thick'), v: t('pdf.cr.specs_thick_v') },
    { k: t('pdf.cr.specs_sheet'), v: t('pdf.cr.specs_sheet_v') },
    { k: t('pdf.cr.specs_coat'), v: t('pdf.cr.specs_coat_v') },
  ];

  const faqs = [
    { q: dir === 'rtl' ? '۱. آیا پانل‌های کلین‌روم در برابر شست‌وشوی صنعتی مقاوم هستند؟' : '1. Do Cleanroom panels resist heavy chemical washing?', a: dir === 'rtl' ? 'بله، پوشش ورق‌ها با رنگ‌های مخصوص اپوکسی یا استنلس استیل باعث می‌شود در برابر خوردگی، مواد شوینده قوی و ضدعفونی‌کننده‌های بیمارستانی کاملاً مقاوم باشند.' : 'Yes, our options are coated in pharmaceutical-grade epoxy color coatings or made with corrosion-free Stainless Steel facings.' },
    { q: dir === 'rtl' ? '۲. ضخامت مناسب برای اتاق تمیز چیست?' : '2. What is the typical thickness used in aseptic rooms?', a: dir === 'rtl' ? 'بسته به کلاس کلین‌روم (ISO Class) و نیاز به کنترل دمایی، معمولاً ضخامت‌های ۴۰ تا ۸۰ میلی‌متر پیشنهاد می‌شود که با مشاوره تیم فنی آسه پانل برای پروژه شما بهینه می‌گردد.' : 'Depending on Cleanroom air classes and thermodynamic rules, thickness options from 40mm to 80mm are structurally deployed.' },
  ];

  return (
    <main className="min-h-screen pt-20 pb-16">
      {/* Page Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/cleanroom_lab.webp" alt="Prinstine sterile cleanroom workspace layout" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-[#0D0D1A]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-[#0D0D1A]/60"/>
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-16 py-20 w-full" style={{ direction: dir }}>
          <div className="max-w-3xl text-right md:text-inherit">
            <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono bg-[#8B5EA4]/15 text-[#A8CCE0] border border-[#8B5EA4]/30 mb-4">CR ASP — Clean Room Aseh Panel</div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
              {t('pdf.cr.main_title')}
            </h1>
            <p className="text-lg font-bold mb-6" style={{color:'#8B5EA4'}}>{t('pdf.cr.seo_title')}</p>
            <p className="text-white/60 max-w-xl leading-loose mb-10 text-sm md:text-base">
              {t('pdf.cr.section1_body')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary" style={{ background: '#8B5EA4', boxShadow: '0 8px 24px rgba(139,94,164,0.3)' }}>{t('contact.form_submit')}</Link>
              <Link href="/contact" className="btn-secondary">{dir === 'rtl' ? 'استعلام قیمت روز' : 'Get quotation catalog'}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid and Sidebar Specs */}
      <section className="py-20 bg-[#0a0d16]" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16 relative">
          <SectionTag>{dir === 'rtl' ? 'مشخصات فنی و ممیزی‌ها' : 'Technical Specifications'}</SectionTag>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-right md:text-inherit">{t('pdf.cr.section1_title')}</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5 text-right md:text-inherit">
              {features.map((f, idx)=>(
                <div key={idx} className="card p-6 flex flex-col justify-between hover:border-purple-500/20">
                  <div>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{background:`${f.c}15`}}>
                      <CheckCircle2 size={18} style={{color:f.c}}/>
                    </div>
                    <h3 className="font-bold text-white text-base mb-2">{f.t}</h3>
                    <p className="text-xs text-white/50 leading-relaxed">{f.d}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Sticky/Side specifications list */}
            <div className="card p-6 bg-black/40 h-fit border-[#8B5EA4]/10 text-right">
              <div className="w-10 h-10 rounded-xl bg-[#7AB648]/10 flex items-center justify-center mb-4">
                <Microscope size={18} className="text-[#7AB648]"/>
              </div>
              <h3 className="font-extrabold text-white text-lg mb-4">{t('pdf.cr.specs_title')}</h3>
              <div className="space-y-4">
                {specs.map(({k,v})=>(
                  <div key={k} className="flex flex-col justify-between py-2 border-b border-white/5 gap-0.5">
                    <span className="text-white/40 text-xs font-medium">{k}</span>
                    <span className="text-white text-xs font-bold leading-normal">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cleanroom Industries */}
      <section className="py-20" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <SectionTag>{t('app.tag')}</SectionTag>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-10 text-right md:text-inherit">{dir === 'rtl' ? 'کاربری‌های اصلی در محیط‌های کنترل‌شده' : 'Primary controlled environment application parameters'}</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-right md:text-inherit">
            {industries.map(ind=>(
              <div key={ind.name} className="card p-6 text-center flex flex-col items-center">
                <div className="text-4xl mb-4 bg-white/5 w-16 h-16 rounded-full flex items-center justify-center shadow-inner">{ind.icon}</div>
                <div className="font-extrabold text-white text-sm mb-2 leading-snug">{ind.name}</div>
                <div className="text-xs text-white/40 leading-snug line-clamp-3">{ind.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sterile Lab Trust */}
      <section className="py-20 bg-[#0a0d16]" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="text-right md:text-inherit">
              <SectionTag>{t('qual.tag')}</SectionTag>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-5">{dir === 'rtl' ? 'ممیزی‌های استاندارد بهداشتی در آزمایشگاه مجهز آسه' : 'Sterile control certifications of Aseh Laboratory'}</h2>
              <p className="text-white/55 leading-loose mb-8 text-sm md:text-base">
                {dir === 'rtl'
                  ? 'بر اساس استانداردهای سخت‌گیرانه‌ی HACCP و دستورالعمل‌های ISO 22000، کلیه عایق‌های بهداشتی آسه در فواصل مشخص تحت استرس‌های شدید مکانیکی، نوسان فشار هوا و درجه حرارت بالا ممیزی می‌گردند تا تدوام هوابندی کامل آنها تضمین شود.'
                  : 'To satisfy extreme pharmaceutical cleanliness regimes, our sterile panels undergo certified air permeability, shear stress bounds, and dimensional accuracy checks inside our laboratories.'
                }
              </p>
              <div className="flex flex-wrap gap-2.5 justify-start">
                {['HACCP', 'ISO 22000', 'ASTM E84', 'BS1D0', 'EN 14509'].map(c=>(
                  <span key={c} className="px-3 py-1.5 rounded-lg text-xs font-extrabold border border-white/10 text-white/50">{c}</span>
                ))}
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <img src="/images/cleanroom_detail.webp" alt="Laboratory testing environment for antimicrobial panels"
                className="w-full h-80 object-cover"/>
              <div className="absolute inset-0 bg-[#0D0D1A]/40" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20" style={{ direction: dir }}>
        <div className="max-w-4xl mx-auto px-5">
          <div className="text-center mb-12">
            <SectionTag>{t('pdf.cr.faq_title')}</SectionTag>
            <h2 className="text-2xl md:text-3xl font-black text-white">{dir === 'rtl' ? 'پاسخ مهندسین آسه به پرسش‌های کلین‌روم' : 'Engineering answers to cleanroom problems'}</h2>
          </div>
          <div className="flex flex-col gap-4 text-right md:text-inherit">
            {faqs.map((f,i)=>(
              <div key={i} className="card p-6 shadow-md">
                <h3 className="font-extrabold text-white mb-3 text-sm md:text-base">{f.q}</h3>
                <p className="text-white/55 text-xs md:text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

