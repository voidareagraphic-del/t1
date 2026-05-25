'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { useTranslation, Language } from './TranslationContext';

const Logo = () => (
  <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
    <polygon points="20,2 37,11 37,29 20,38 3,29 3,11" stroke="url(#ng)" strokeWidth="1.5" fill="none"/>
    <polygon points="20,8 32,15 32,25 20,32 8,25 8,15" fill="url(#ng)" opacity="0.12"/>
    {[0,1,2,3,4,5].map(i=>{const a=(i*60-90)*Math.PI/180,r=10;return<circle key={i} cx={20+r*Math.cos(a)} cy={20+r*Math.sin(a)} r="2.2" fill={['#7AB648','#2D4FA3','#8B5EA4','#A8CCE0','#2D4FA3','#7AB648'][i]}/>;})}
    <defs><linearGradient id="ng" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#7AB648"/><stop offset="1" stopColor="#8B5EA4"/></linearGradient></defs>
  </svg>
);

export default function Navbar() {
  const { lang, setLanguage, t, dir } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prodOpen, setProdOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const productsList = [
    { name: t('nav.panel_saqfi'), href: '/products/sandwich-panel-saqfi', tag: 'RO ASP' },
    { name: t('nav.panel_diwari'), href: '/products/sandwich-panel-diwari', tag: 'WA ASP' },
    { name: t('nav.panel_sardsakhane'), href: '/products/sardsakhane', tag: 'CS ASP' },
    { name: t('nav.panel_cleanroom'), href: '/products/cleanroom', tag: 'CR ASP' },
  ];

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const changeLanguage = (l: Language) => {
    setLanguage(l);
    setLangOpen(false);
    setOpen(false);
  };

  const languages = [
    { code: 'fa' as Language, name: 'فارسی' },
    { code: 'en' as Language, name: 'English' },
    { code: 'ar' as Language, name: 'العربية' },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'glass-dark shadow-xl' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-20 w-full" style={{ direction: dir }}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Logo />
            <div>
              <div className="font-black text-white text-base leading-tight">
                {lang === 'en' ? 'Aseh Panel' : lang === 'ar' ? 'آسه بانل' : 'آسه پانل'}
              </div>
              <div className="text-[10px] text-[#A8CCE0] leading-none">Aseh Panel Co.</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 text-sm">
            <Link href="/" className="px-3 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">{t('nav.home')}</Link>

            {/* Products dropdown */}
            <div className="relative" onMouseEnter={() => setProdOpen(true)} onMouseLeave={() => setProdOpen(false)}>
              <button className="flex items-center gap-1 px-3 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                {t('nav.products')} <ChevronDown size={14}/>
              </button>
              {prodOpen && (
                <div className={`absolute top-full ${dir === 'rtl' ? 'right-0' : 'left-0'} mt-1 w-56 glass-dark rounded-xl border border-white/10 overflow-hidden shadow-2xl z-50`}>
                  {productsList.map(p => (
                    <Link key={p.href} href={p.href}
                      className="flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors">
                      <span className="text-white/80 hover:text-white text-sm">{p.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#2D4FA3]/30 text-[#A8CCE0] font-mono">{p.tag}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/about" className="px-3 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">{t('nav.about')}</Link>
            <Link href="/articles" className="px-3 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">{t('nav.articles')}</Link>
            <Link href="/contact" className="px-3 py-2 text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-all">{t('nav.contact')}</Link>
          </nav>

          {/* Language Picker & CTA */}
          <div className="flex items-center gap-4">
            <div className="relative" onMouseEnter={() => setLangOpen(true)} onMouseLeave={() => setLangOpen(false)}>
              <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all text-xs font-bold">
                <Globe size={15} />
                <span>{languages.find(l => l.code === lang)?.name}</span>
                <ChevronDown size={12} />
              </button>
              {langOpen && (
                <div className={`absolute top-full ${dir === 'rtl' ? 'left-0' : 'right-0'} mt-1 w-32 glass-dark rounded-lg border border-white/10 overflow-hidden shadow-2xl z-55`}>
                  {languages.map(l => (
                    <button key={l.code} onClick={() => changeLanguage(l.code)}
                      className="w-full text-right px-4 py-2 hover:bg-white/5 transition-colors text-xs text-white/80 hover:text-white block">
                      {l.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link href="/contact" className="hidden md:flex btn-primary text-sm">
              {t('nav.free_consult')}
            </Link>

            <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
              {open ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass-dark border-t border-white/8 px-5 py-4 w-full" style={{ direction: dir }}>
          <Link href="/" onClick={() => setOpen(false)} className="block py-3 text-white/80 border-b border-white/5 text-sm">{t('nav.home')}</Link>
          
          <div className="py-2 border-b border-white/5">
            <div className="text-xs text-white/45 mb-2 mt-1">{t('nav.products')}</div>
            {productsList.map(p => (
              <Link key={p.href} href={p.href} onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-2 pr-3 text-sm text-white/70 hover:text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7AB648] flex-shrink-0"/>
                {p.name}
              </Link>
            ))}
          </div>

          <Link href="/about" onClick={() => setOpen(false)} className="block py-3 text-white/80 border-b border-white/5 text-sm">{t('nav.about')}</Link>
          <Link href="/articles" onClick={() => setOpen(false)} className="block py-3 text-white/80 border-b border-white/5 text-sm">{t('nav.articles')}</Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="block py-3 text-white/80 border-b border-white/5 text-sm">{t('nav.contact')}</Link>
          
          <div className="py-3 border-b border-white/5">
            <div className="text-xs text-white/45 mb-2">{lang === 'en' ? 'Select Language' : 'انتخاب زبان'}</div>
            <div className="flex gap-2.5">
              {languages.map(l => (
                <button key={l.code} onClick={() => changeLanguage(l.code)}
                  className={`px-3 py-1.5 rounded-lg border text-xs ${lang === l.code ? 'border-[#7AB648] bg-[#7AB648]/15 text-[#7AB648]' : 'border-white/10 text-white/60'}`}>
                  {l.name}
                </button>
              ))}
            </div>
          </div>

          <Link href="/contact" onClick={() => setOpen(false)} className="mt-4 btn-primary w-full justify-center">{t('nav.free_consult')}</Link>
        </div>
      )}
    </header>
  );
}

