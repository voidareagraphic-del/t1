'use client';

import React from 'react';
import Link from 'next/link';
import { Microscope, HelpCircle, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

function SectionTag({ children, color = '#7AB648' }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="section-tag" style={{ color, ['--g' as any]: color }}>
      {children}
    </span>
  );
}

export default function RoofPanelPage() {
  const { t, dir } = useTranslation();

  const specs = [
    { k: dir === 'rtl' ? 'پروفیل گام‌ها' : 'Corrugated Rib Profile', v: dir === 'rtl' ? 'پنج گام و سه گام مجهز' : '5-rib & 3-rib high load corrugated profiles' },
    { k: dir === 'rtl' ? 'دانسیته هسته عایق' : 'Core polyurethane density', v: '40 ± 2 kg/m³ PIR / PUR' },
    { k: dir === 'rtl' ? 'حداکثر طول سفارشی' : 'Maximum tailored length', v: dir === 'rtl' ? 'طبق نیاز پروژه و ابعاد حمل‌ونقل کانتینر' : 'Tailored length matching project bounds' },
    { k: dir === 'rtl' ? 'عرض مفید پوششی' : 'Effective roof coverage width', v: '1000 mm constant' }
  ];

  return (
    <main className="min-h-screen pt-20 pb-16">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/roof_panel.webp" alt="Clean architectural roof sandwich panels" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-[#0D0D1A]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-[#0D0D1A]/60"/>
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-16 py-20 w-full" style={{ direction: dir }}>
          <div className="max-w-3xl text-right md:text-inherit">
            <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono bg-[#7AB648]/15 text-[#A8CCE0] border border-[#7AB648]/30 mb-4 font-bold">RO ASP — Roof Panel System</div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
              {t('pdf.roof.title')}
            </h1>
            <p className="text-lg font-bold mb-6" style={{color:'#7AB648'}}>{t('pdf.roof.h1')}</p>
            <p className="text-white/60 max-w-xl leading-loose mb-10 text-sm md:text-base">
              {t('pdf.roof.body')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary" style={{ background: '#7AB648', boxShadow: '0 8px 24px rgba(122,182,72,0.3)' }}>{t('contact.form_submit')}</Link>
              <Link href="/contact" className="btn-secondary">{dir === 'rtl' ? 'محاسبه متراژ و قیمت' : 'Request load calculations'}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Specifications and core benefits */}
      <section className="py-20 bg-[#0a0d16]" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 text-right md:text-inherit">
              <SectionTag>{dir === 'rtl' ? 'ویژگی‌های انحصاری سقف' : 'Supreme roof insulation'}</SectionTag>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-6">{dir === 'rtl' ? 'مقاومت مکانیکی کم‌نظیر در برابر برف سنگین و باد' : 'Phenomenal mechanical yield against severe snow and storms'}</h2>
              <p className="text-white/55 leading-loose text-sm md:text-base mb-8">
                {dir === 'rtl'
                  ? 'ساندویچ پانل‌های سقفی ASP آسه پانل مجهز به گام‌های بلندی هستند که روان‌آب برف و باران شدید را به صورت کاملاً هیدرولیکی مهار و خارج می‌کنند. ضریب انتقال حرارت فوق‌العاده کم (λD = 0.022 W/m·K) تضمین می‌کند که دمای فضای تولیدی شما تغییر نکند.'
                  : 'Aseh Roof systems utilize deep corrugated folds that channel stormy rain and snow away. Uncompromised thermal properties safeguard industrial factory temperatures efficiently.'
                }
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  dir === 'rtl' ? 'قابلیت نصب پانل‌های سلول خورشیدی بدون نیاز به سوراخکاری پانل با کلمپ گام' : 'Highly solar-ready, permitting clamp installation without punctures',
                  dir === 'rtl' ? 'افزایش فوق‌العاده پایایی سقف با اتصالات ضد دربل تاییدشده' : 'Stellar anti-leakage interlocking mechanisms',
                  dir === 'rtl' ? 'مهار حریق مستقیم با تشکیل لایه متراکم کربنی PIR' : 'Excellent fire safety forming dense char layers (PIR)',
                  dir === 'rtl' ? 'عدم پوسیدگی فوم یا تغییر ورق‌ها در مناطق مرطوب سال‌ها پس از بهره‌برداری' : 'Rust-resistant metallurgy protecting internal cores'
                ].map((f, i)=>(
                  <div key={i} className="card p-5 hover:border-[#7AB648]/20 flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-[#7AB648] mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-white/70 leading-normal">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specifications list card */}
            <div className="card p-6 h-fit bg-black/30 border-[#7AB648]/10 text-right">
              <div className="w-10 h-10 rounded-xl bg-[#7AB648]/10 flex items-center justify-center mb-4">
                <Microscope size={18} className="text-[#7AB648]"/>
              </div>
              <h3 className="font-extrabold text-white text-lg mb-4">{dir === 'rtl' ? 'اطلاعات هندسی سقف' : 'Geometric System parameters'}</h3>
              <div className="space-y-4">
                {specs.map(({k,v})=>(
                  <div key={k} className="flex flex-col py-2 border-b border-white/5 gap-0.5">
                    <span className="text-white/40 text-xs font-semibold">{k}</span>
                    <span className="text-white text-xs font-bold leading-normal">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solar Panel Trust CTA */}
      <section className="py-20" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16 text-center lg:text-right">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <SectionTag>{dir === 'rtl' ? 'سیستم‌های پایدار' : 'Sustainable energy systems'}</SectionTag>
              <h2 className="text-2xl md:text-3xl font-black text-white mt-3 mb-4">{dir === 'rtl' ? 'سقف سوله‌ی خود را به نیروگاه خورشیدی تبدیل کنید' : 'Convert your industrial warehouse into a solar powerhouse'}</h2>
              <p className="text-white/55 text-sm md:text-base leading-loose max-w-3xl mx-auto lg:mx-0">
                {dir === 'rtl'
                  ? 'طراحی انحصاری پنج‌گام آسه پانل سازگاری کاملی با سیتم‌های خورشیدی دارد. با استفاده از کلمپ‌های ویژه کلاود بدون نیاز به سوراخ کردن صفحات فلزی سقف، صفحات فتوولتانیک را نصب کنید تا جلوی خطر نشتی آب شنت پس از سال‌ها را بگیرید.'
                  : 'Our custom corrugated system supports direct photovoltaic panel clamping, retaining total envelope tightness with zero screw drillings.'
                }
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <Link href="/contact" className="btn-primary py-4 px-8 text-base font-extrabold">{dir === 'rtl' ? 'مشاوره نصب سولار خورشیدی' : 'Consult with solar integration team'}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

