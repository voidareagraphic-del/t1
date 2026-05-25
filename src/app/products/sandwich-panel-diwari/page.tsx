'use client';

import React from 'react';
import Link from 'next/link';
import { Microscope, Award, BadgeHelp, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

function SectionTag({ children, color = '#2D4FA3' }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="section-tag" style={{ color, ['--g' as any]: color }}>
      {children}
    </span>
  );
}

export default function WallPanelPage() {
  const { t, dir } = useTranslation();

  const types = [
    {
      n: t('pdf.wall.wap'),
      tag: 'WAP SYSTEM',
      desc: t('pdf.wall.wap_desc'),
      feats: [
        dir === 'rtl' ? 'ملمس مایکرو-ریب صاف بصیری' : 'Micro-ribbed rigid aesthetics',
        dir === 'rtl' ? 'ضخامت از ۴۰ تا ۱۵۰ میلی‌متر' : 'Thickness scale from 40 to 150mm',
        dir === 'rtl' ? 'اتصال فاق و زبانه مستحکم' : 'Heavy interlocking tongue & groove joints'
      ],
      c: '#7AB648'
    },
    {
      n: t('pdf.wall.sfp'),
      tag: 'SFP SECRET FIX',
      desc: t('pdf.wall.sfp_desc'),
      feats: [
        dir === 'rtl' ? 'نمای کاملاً فلت، یکپارچه و بهایت مدرن' : 'Concealed overlapping fastener covers',
        dir === 'rtl' ? 'ممانعت کامل از رخنه کج‌باران بوسیله دربلینگ شفه' : 'Total leakproofing and structural facades',
        dir === 'rtl' ? 'بهینه‌ترین عایق کاری برای برج‌های تجاری' : 'Ideal luxury looks for skyscrapers'
      ],
      c: '#2D4FA3'
    }
  ];

  return (
    <main className="min-h-screen pt-20 pb-16">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/facade.webp" alt="Clean-pate advanced facade layout" className="w-full h-full object-cover"/>
          <div className="absolute inset-0 bg-[#0D0D1A]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-[#0D0D1A]/60"/>
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-16 py-20 w-full" style={{ direction: dir }}>
          <div className="max-w-3xl text-right md:text-inherit">
            <div className="inline-block px-3 py-1 rounded-full text-[10px] font-mono bg-[#2D4FA3]/15 text-[#A8CCE0] border border-[#2D4FA3]/30 mb-4">WA ASP — Wall cladding system</div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
              {t('pdf.wall.title')}
            </h1>
            <p className="text-lg font-bold mb-6" style={{color:'#2D4FA3'}}>{t('pdf.wall.h1')}</p>
            <p className="text-white/60 max-w-xl leading-loose mb-10 text-sm md:text-base">
              {t('pdf.wall.body')}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary" style={{ background: '#2D4FA3', boxShadow: '0 8px 24px rgba(45,79,163,0.3)' }}>{t('contact.form_submit')}</Link>
              <Link href="/contact" className="btn-secondary">{dir === 'rtl' ? 'درخواست مشخصات فنی' : 'Request technical data sheet'}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Types and Options section */}
      <section className="py-20 bg-[#0a0d16]" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <SectionTag>{dir === 'rtl' ? 'گزینه‌های معماری' : 'Architectural facades'}</SectionTag>
            <h2 className="text-3xl font-black text-white mt-3">{dir === 'rtl' ? 'طراحی متناسب با نیاز پروژه شما' : 'Engineered custom facades'}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-right md:text-inherit">
            {types.map((type, idx) => (
              <div key={idx} className="card p-8 flex flex-col justify-between hover:border-[#2D4FA3]/20">
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-widest block mb-1" style={{ color: type.c }}>{type.tag}</span>
                  <h3 className="text-xl font-extrabold text-white mb-4 leading-snug">{type.n}</h3>
                  <p className="text-white/50 text-sm leading-loose mb-6">{type.desc}</p>
                  <ul className="space-y-3 mb-8">
                    {type.feats.map((feat, fidx) => (
                      <li key={fidx} className="flex gap-2.5 items-start text-xs text-white/70">
                        <CheckCircle2 size={15} style={{ color: type.c }} className="mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sheet Metallurgy Info */}
      <section className="py-20" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/5">
              <img src="/images/hero-construction.webp" alt="Aluzinc metal processing coils" className="w-full h-80 object-cover" />
              <div className="absolute inset-0 bg-[#0D0D1A]/30" />
            </div>
            <div className="text-right md:text-inherit">
              <SectionTag>{t('pdf.wall.sheet_status')}</SectionTag>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-5">{dir === 'rtl' ? 'کلاس کیفیت فلز کلدینگ؛ تضمین ماندگاری' : 'The metallurgy behind long-lasting systems'}</h2>
              <p className="text-white/60 leading-loose mb-8 text-sm md:text-base">
                {t('pdf.wall.sheet_body')}
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: 'Galvanized Steel', desc: 'AZ120 / Z120' },
                  { name: 'Aluzinc Core', desc: 'Anti-corrosion' },
                  { name: 'Architectural Al', desc: 'Light & Rigid' }
                ].map((m, idx) => (
                  <div key={idx} className="card p-4 text-center">
                    <div className="text-[#2D4FA3] font-bold text-xs mb-1">{m.name}</div>
                    <div className="text-white/40 text-[10px]">{m.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Line expansion */}
      <section className="py-20 bg-[#0a0d16]" style={{ direction: dir }}>
        <div className="max-w-7xl mx-auto px-5 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-right md:text-inherit">
              <SectionTag color="#f9731 orange-500">{t('pdf.wall.rockwool_launch')}</SectionTag>
              <h2 className="text-2xl md:text-3xl font-black text-white mb-5">{dir === 'rtl' ? 'خط جدید ساندویچ پانل پشم سنگ (Rock Wool)' : 'Coming soon: automated Rock Wool composite panel lines'}</h2>
              <p className="text-white/60 leading-loose text-sm md:text-base">
                {t('pdf.wall.rockwool_launch_body')}
              </p>
            </div>
            <div className="relative rounded-2xl overflow-hidden h-64 shadow-xl border border-white/5">
              <img src="/images/production_line.webp" alt="Robotic thermal lamination system" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

