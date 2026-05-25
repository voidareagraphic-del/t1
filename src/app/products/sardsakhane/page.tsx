'use client';

import React from 'react';
import Link from 'next/link';
import { Microscope, Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

function SectionTag({ children, color = '#A8CCE0' }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="section-tag" style={{ color, ['--g' as any]: color }}>
      {children}
    </span>
  );
}

export default function ColdroomPage() {
  const { t, dir } = useTranslation();

  const specs = [
    { k: dir === 'rtl' ? 'بازه دمای کاری' : 'Operating Temperature', v: '-40°C to +15°C' },
    { k: t('pdf.cr.specs_core'), v: t('pdf.cr.specs_core_v') },
    { k: dir === 'rtl' ? 'اتصال فاق و زبانه' : 'Tongue & Groove interlocking', v: dir === 'rtl' ? 'اتصال ۴ لایه فلزی مستحکم و فشرده' : '4-layer edge protection interlocking slots' },
    { k: t('pdf.cr.specs_thick'), v: dir === 'rtl' ? '۸۰ تا ۲۰۰ میلی‌متر بر اساس دمای پروژه' : '80mm to 200mm matching regional heat loads' },
    { k: dir === 'rtl' ? 'عرض مفید پوششی' : 'Effective coverage width', v: '1000 mm effective' }
  ];

  return (
    <main className="min-h-screen pt-20 pb-16">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/coldroom_storage.webp" alt="Thermodynamic sub-zero logistical coldroom corridor" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-[#0D0D1A]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-[#0D0D1A]/60"/>
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-16 py-20 w-full" style={{ direction: dir }}>
          <div className="max-w-3xl text-right md:text-inherit">
            <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono bg-[#A8CCE0]/15 text-[#A8CCE0] border border-[#A8CCE0]/30 mb-4 font-bold">CS ASP — Cold Storage System</div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
              {t('pdf.cold.title')}
            </h1>
            <p className="text-lg font-bold mb-6" style={{color:'#A8CCE0'}}>{t('pdf.cold.h1')}</p>
            <p className="text-white/60 max-w-xl leading-loose mb-10 text-sm md:text-base">
              {t('pdf.cold.body')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary" style={{ background: '#2D4FA3', boxShadow: '0 8px 24px rgba(45,79,163,0.3)' }}>{t('contact.form_submit')}</Link>
              <Link href="/contact" className="btn-secondary">{dir === 'rtl' ? 'درخواست جداول فنی و قیمت' : 'Request cold load datasheets'}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid and Sidebar Specs */}
      <section className="py-20 bg-[#0a0d16]" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16 relative">
          <SectionTag>{dir === 'rtl' ? 'مزایای مهندسی برودتی' : 'Industrial cooling benefits'}</SectionTag>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-right md:text-inherit">{dir === 'rtl' ? 'چرا سردخانه‌های صنعتی به پانل‌های مجهز نیاز دارند؟' : 'Why sub-zero logistics cannot risk thermal leaks?'}</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-5 text-right md:text-inherit">
              {[
                { t: dir === 'rtl' ? 'عایق حرارتی بی‌رقیب' : 'Permanent Thermal insulation', d: dir === 'rtl' ? 'فوم تزریقی PUR یا PIR با دانسیته یکنواخت ۴۰ کیلوگرمی برای حفظ کامل برودت.' : 'High-density automated injections that block any sub-zero cold escapes.' },
                { t: dir === 'rtl' ? 'سیستم فاق و زبانه ۴ لایه' : '4-Layer Tight-seal Joinery', d: dir === 'rtl' ? 'طراحی فاق و زبانه مجهز که مانع از هرگونه نشت گاز سرد داخل و تبادل هوای گرم می‌شود.' : 'Our advanced tongue & groove joints provide complete sub-zero containment.' },
                { t: dir === 'rtl' ? 'پایداری فوق‌العاده ورق‌ها' : 'Rust-free cladding sheets', d: dir === 'rtl' ? 'ورق‌های گالوانیزه پیش‌رنگ‌شده با پوشش رنگ کوره مخصوص مقاوم در برابر شست‌وشو و رطوبت بالا.' : 'Heavy structural facings that ignore high humidity levels in freezer rooms.' },
                { t: dir === 'rtl' ? 'ایمنی مطلوب در برابر حریق' : 'Excellent flame safety block', d: dir === 'rtl' ? 'ارائه مدل‌های مجهز PIR درجه یک خود خاموش‌شونده جهت ایمن‌سازی مخازن مواد و غله.' : 'Self-extinguishing core composites designed for logistical safety requirements.' }
              ].map((f, idx)=>(
                <div key={idx} className="card p-6 flex flex-col justify-between hover:border-[#2D4FA3]/20">
                  <div>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-[#2D4FA3]/10">
                      <CheckCircle2 size={18} className="text-[#2D4FA3]" />
                    </div>
                    <h3 className="font-bold text-white text-base mb-2">{f.t}</h3>
                    <p className="text-xs text-white/50 leading-relaxed">{f.d}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* specifications list */}
            <div className="card p-6 bg-black/40 h-fit border-[#2D4FA3]/10 text-right">
              <div className="w-10 h-10 rounded-xl bg-[#2D4FA3]/10 flex items-center justify-center mb-4">
                <Microscope size={18} className="text-[#2D4FA3]"/>
              </div>
              <h3 className="font-extrabold text-white text-lg mb-4">{dir === 'rtl' ? 'جداول فنی سیستم سردخانه' : 'Technical Specifications'}</h3>
              <div className="space-y-4">
                {specs.map(({k,v})=>(
                  <div key={k} className="flex flex-col py-2 border-b border-white/5 gap-0.5">
                    <span className="text-white/40 text-xs font-medium">{k}</span>
                    <span className="text-white text-xs font-bold leading-normal">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Refrigeration Heritage Trust */}
      <section className="py-20" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16 text-right md:text-inherit">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <img src="/images/hero-corridor.webp" alt="Thermodynamic logistical cold warehouse environment block" className="w-full h-80 object-cover" />
              <div className="absolute inset-0 bg-[#0D0D1A]/30" />
            </div>
            <div>
              <SectionTag>{dir === 'rtl' ? 'تنها تولیدکننده با ریشه برودتی' : 'Expert refrigeration pedigree'}</SectionTag>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-5 mt-3">{dir === 'rtl' ? 'تجربه عملی آسه تجارت آسیا در صنعت تبرید' : 'Two decades of on-site industrial cooling operations'}</h2>
              <p className="text-white/60 leading-loose text-sm md:text-base mb-6">
                {dir === 'rtl'
                  ? 'رابطه ما با یخچال‌های صنعتی صرفاً ساخت دیوار پیش‌ساخته نیست. سابقه طولانی ما در تامین موتورها و کمپرسورهای برندهای معتبر بین‌المللی کوپلند، بیتزر و دانفوس به ما آموخته است که حفظ فشار همگن و هوابندی در اتصالات یعنی جلوگیری از استهلاک درزها و استمرار عمر گران‌بهای سیستم‌های تهویه مطبوع.'
                  : 'Our deep knowledge in custom high-end motor compressor installations (Bitzer, Copeland, Danfoss) teaches us exactly how structural joint leaks ruin valuable mechanical cycles.'
                }
              </p>
              <div className="flex flex-wrap gap-2.5">
                {['Bitzer', 'Copeland', 'Danfoss', 'HACCP Grade'].map(c=>(
                  <span key={c} className="px-3 py-1.5 rounded-lg text-xs font-extrabold border border-white/10 text-white/50">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

