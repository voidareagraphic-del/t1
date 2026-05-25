'use client';

import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Layers, Shield, Snowflake, Wind } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

function SectionTag({ children, color = '#7AB648' }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="section-tag" style={{ color, ['--g' as any]: color }}>
      {children}
    </span>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────
function Hero() {
  const { t, dir } = useTranslation();
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/hero-corridor.webp" alt="Industrial panel corridor"
          className="w-full h-full object-cover"/>
        <div className={`absolute inset-0 bg-[#0D0D1A]/55`} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] via-transparent to-[#0D0D1A]/50"/>
      </div>
      <div className="absolute inset-0 opacity-[0.03]"
        style={{backgroundImage:'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>

      <div className="relative max-w-7xl mx-auto px-5 md:px-16 pt-28 pb-20 w-full" style={{ direction: dir }}>
        <div className="max-w-2xl text-right md:text-inherit">
          <SectionTag>{t('hero.exp')}</SectionTag>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-5">
            <span className="block text-white">{t('hero.title_1')}</span>
            <span className="block" style={{
              background:'linear-gradient(90deg,#7AB648,#A8CCE0,#2D4FA3)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'
            }}>{t('hero.title_2')}</span>
          </h1>
          <p className="text-white/60 text-base md:text-lg leading-loose mb-10 max-w-xl">
            {t('hero.desc')}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">{t('hero.cta_consult')}</Link>
            <Link href="/#products" className="btn-secondary">{t('hero.cta_products')}</Link>
          </div>

          {/* Stats */}
          <div className="mt-14 inline-flex rounded-2xl overflow-hidden glass-dark border border-white/10">
            {[
              { n: '۲۰+', l: t('hero.stat_exp') },
              { n: '۵۰۰+', l: t('hero.stat_projects') },
              { n: '۱۲M', l: t('hero.stat_capacity') },
            ].map((s, i) => (
              <div key={i} className={`px-7 py-5 text-center ${i < 2 ? (dir === 'rtl' ? 'border-l border-white/10' : 'border-r border-white/10') : ''}`}>
                <div className="text-2xl font-black text-[#A8CCE0]">{s.n}</div>
                <div className="text-xs text-white/45">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Brand Intro ────────────────────────────────────────────────────────────
function BrandIntro() {
  const { t, dir } = useTranslation();
  return (
    <section className="py-20 bg-[#0a0d16]" style={{ direction: dir }}>
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center text-right md:text-inherit">
          <div>
            <SectionTag>{t('brand.tag')}</SectionTag>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight">
              {t('brand.title')}
            </h2>
            <p className="text-white/55 text-base leading-loose mb-6">
              {t('brand.p1')}
            </p>
            <p className="text-white/55 text-base leading-loose mb-8">
              {t('brand.p2')}
            </p>
            <div className="flex gap-3 flex-wrap">
              {['Bitzer', 'Copeland', 'Danfoss', 'Embraco'].map(b => (
                <span key={b} className="px-3 py-1.5 rounded-lg glass text-xs text-white/60 border border-white/10">{b}</span>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="/images/section-panel-xray.webp" alt="Structure of clean-plate sandwich panel"
              className="w-full h-80 object-cover rounded-2xl"/>
            <div className="absolute inset-0 rounded-2xl" style={{background:'linear-gradient(to top, #0a0d16 0%, transparent 50%)'}}/>
            <div className="absolute bottom-5 left-5 right-5 glass-dark rounded-xl p-4 border border-white/10">
              <div className="flex justify-between gap-4 text-xs text-white/60">
                <span>{t('brand.feat_pur')}</span>
                <span>{t('brand.feat_galv')}</span>
                <span>{t('brand.feat_cont')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Why ASEH ───────────────────────────────────────────────────────────────
function WhyAseh() {
  const { t, dir } = useTranslation();
  const advantages = [
    t('why.ad1'), t('why.ad2'), t('why.ad3'), t('why.ad4'), t('why.ad5'),
    t('why.ad6'), t('why.ad7'), t('why.ad8'), t('why.ad9'), t('why.ad10')
  ];

  return (
    <section className="py-20 relative overflow-hidden" style={{ direction: dir }}>
      <div className="absolute inset-0">
        <img src="/images/hero-manufacturing.webp" alt="Smart manufacturing automated line" className="w-full h-full object-cover opacity-15"/>
        <div className="absolute inset-0" style={{background:'linear-gradient(to bottom, #0D0D1A, rgba(13,13,26,0.92), #0D0D1A)'}}/>
      </div>
      <div className="relative max-w-7xl mx-auto px-5 md:px-16">
        <div className="text-center mb-12">
          <SectionTag>{t('why.tag')}</SectionTag>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            {t('why.title')}
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-base leading-relaxed">
            {t('why.desc')}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-right md:text-inherit">
          {advantages.map((a, i) => (
            <div key={i} className="card p-4 flex items-start gap-3">
              <CheckCircle2 size={15} className="text-[#7AB648] mt-0.5 flex-shrink-0"/>
              <span className="text-sm text-white/70 leading-snug">{a}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Products ───────────────────────────────────────────────────────────────
function Products() {
  const { t, dir } = useTranslation();
  const prods = [
    { icon: Layers, color:'#7AB648', name: t('nav.panel_saqfi'), tag:'RO ASP', href:'/products/sandwich-panel-saqfi',
      desc: t('prod.saqfi.desc'),
      features:[t('prod.saqfi.f1'), t('prod.saqfi.f2'), t('prod.saqfi.f3'), t('prod.saqfi.f4')] },
    { icon: Shield, color:'#2D4FA3', name: t('nav.panel_diwari'), tag:'WA ASP', href:'/products/sandwich-panel-diwari',
      desc: t('prod.diwari.desc'),
      features:[t('prod.diwari.f1'), t('prod.diwari.f2'), t('prod.diwari.f3'), t('prod.diwari.f4')] },
    { icon: Snowflake, color:'#A8CCE0', name: t('nav.panel_sardsakhane'), tag:'CS ASP', href:'/products/sardsakhane',
      desc: t('prod.cold.desc'),
      features:[t('prod.cold.f1'), t('prod.cold.f2'), t('prod.cold.f3'), t('prod.cold.f4')] },
    { icon: Wind, color:'#8B5EA4', name: t('nav.panel_cleanroom'), tag:'CR ASP', href:'/products/cleanroom',
      desc: t('prod.clean.desc'),
      features:[t('prod.clean.f1'), t('prod.clean.f2'), t('prod.clean.f3'), t('prod.clean.f4')] },
  ];

  return (
    <section id="products" className="py-20 bg-[#0a0d16]" style={{ direction: dir }}>
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4 text-right md:text-inherit">
          <div>
            <SectionTag>{t('prod.tag')}</SectionTag>
            <h2 className="text-3xl md:text-4xl font-black text-white">{t('prod.title')}</h2>
          </div>
          <p className="text-white/45 text-sm max-w-sm">{t('prod.desc')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-right md:text-inherit">
          {prods.map((p) => {
            const Icon = p.icon;
            return (
              <Link key={p.href} href={p.href}
                className="card p-7 group flex flex-col gap-5 justify-between">
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{background:`${p.color}18`}}>
                      <Icon size={22} style={{color:p.color}}/>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono mb-1" style={{color:p.color}}>{p.tag}</div>
                      <h3 className="text-lg font-black text-white leading-snug">{p.name}</h3>
                    </div>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {p.features.map(f => (
                      <span key={f} className="text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-white/50">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`flex items-center gap-1.5 text-sm font-bold mt-4 transition-all ${dir === 'rtl' ? 'group-hover:mr-2' : 'group-hover:ml-2'}`} style={{color:p.color}}>
                  {t('prod.view')} <span className={dir === 'rtl' ? 'rotate-0' : 'rotate-180'}><ArrowLeft size={14}/></span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Fire Shield (Interactive tech card) ────────────────────────────────────
function FireShield() {
  const { t, dir } = useTranslation();
  return (
    <section className="py-20 relative overflow-hidden bg-[#0D0D1A]" style={{ direction: dir }}>
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-right md:text-inherit">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/5">
            <img src="/images/fire_shield.webp" alt="Fire test results of high index PIR core panel"
              className="w-full h-80 object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A] to-transparent opacity-40"/>
          </div>
          <div>
            <SectionTag color="#f97316">FIRE SHIELD TECHNOLOGY</SectionTag>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">{t('fire.title')}</h2>
            <p className="text-white/60 text-base leading-loose mb-8">
              {t('fire.desc')}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[t('fire.f1'), t('fire.f2'), t('fire.f3'), t('fire.f4')].map((f, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <div className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0"/>
                  <span className="text-sm text-white/80">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Applications ───────────────────────────────────────────────────────────
function Applications() {
  const { t, dir } = useTranslation();
  const apps = [
    { name: t('app.c1'), img:'/images/coldroom_storage.webp' },
    { name: t('app.c2'), img:'/images/production_line.webp' },
    { name: t('app.c3'), img:'/images/cleanroom_lab.webp' },
    { name: t('app.c4'), img:'/images/facade.webp' },
    { name: t('app.c5'), img:'/images/section-exterior.webp' },
    { name: t('app.c6'), img:'/images/hero-corridor.webp' },
  ];
  return (
    <section className="py-20" style={{ direction: dir }}>
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="text-center mb-12">
          <SectionTag>{t('app.tag')}</SectionTag>
          <h2 className="text-3xl md:text-4xl font-black text-white">{t('app.title')}</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-right md:text-inherit">
          {apps.map((a, i) => (
            <div key={i} className="relative rounded-2xl overflow-hidden h-40 group cursor-default shadow-lg border border-white/5">
              <img src={a.img} alt={a.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
              <div className="absolute inset-0" style={{background:'linear-gradient(to top, rgba(13,13,26,0.88) 0%, rgba(13,13,26,0.2) 100%)'}}/>
              <div className="absolute bottom-4 right-4 left-4 font-bold text-white text-sm line-clamp-1">{a.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Quality / Trust ────────────────────────────────────────────────────────
function Quality() {
  const { t, dir } = useTranslation();
  return (
    <section className="py-20 bg-[#0a0d16]" style={{ direction: dir }}>
      <div className="max-w-7xl mx-auto px-5 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center text-right md:text-inherit">
          <div>
            <SectionTag color="#2D4FA3">{t('qual.tag')}</SectionTag>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight">
              {t('qual.title')}
            </h2>
            <p className="text-white/55 leading-loose mb-6">
              {t('qual.desc')}
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { t: t('qual.f1_title'), d: t('qual.f1_desc'), c:'#7AB648' },
                { t: t('qual.f2_title'), d: t('qual.f2_desc'), c:'#2D4FA3' },
                { t: t('qual.f3_title'), d: t('qual.f3_desc'), c:'#8B5EA4' },
              ].map(({t,d,c})=>(
                <div key={t} className="card p-4 text-center">
                  <div className="text-lg font-black mb-1" style={{color:c}}>{t}</div>
                  <div className="text-xs text-white/40 leading-snug">{d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="/images/hero-construction.webp" alt="High precision continuous production line"
              className="w-full h-80 object-cover rounded-2xl shadow-xl border border-white/5"/>
            <div className="absolute inset-0 rounded-2xl" style={{background:'linear-gradient(to right, #0a0d16 0%, transparent 40%)'}}/>
            <div className={`absolute top-5 ${dir === 'rtl' ? 'left-5' : 'right-5'} glass-dark rounded-xl px-4 py-3 border border-white/10`}>
              <div className="text-[#7AB648] font-black text-lg">ISO 9001</div>
              <div className="text-xs text-white/40">Smart Factory Quality</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <WhyAseh />
      <Products />
      <FireShield />
      <Applications />
      <Quality />
    </>
  );
}

