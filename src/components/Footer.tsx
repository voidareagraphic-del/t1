import Link from 'next/link';
import { useTranslation } from '@/components/TranslationContext';

const Logo = () => (
  <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
    <polygon points="20,2 37,11 37,29 20,38 3,29 3,11" stroke="url(#fg)" strokeWidth="1.5" fill="none"/>
    {[0,1,2,3,4,5].map(i=>{const a=(i*60-90)*Math.PI/180,r=10;return<circle key={i} cx={20+r*Math.cos(a)} cy={20+r*Math.sin(a)} r="2" fill={['#7AB648','#2D4FA3','#8B5EA4','#A8CCE0','#2D4FA3','#7AB648'][i]}/>;})}
    <defs><linearGradient id="fg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse"><stop stopColor="#7AB648"/><stop offset="1" stopColor="#8B5EA4"/></linearGradient></defs>
  </svg>
);

export default function Footer() {
  const { t, dir, lang } = useTranslation();

  return (
    <footer className="bg-[#070a10] border-t border-white/5 w-full">
      <div className="tri-bar"/>
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14" style={{ direction: dir }}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10 text-right md:text-inherit">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4 justify-start">
              <Logo/>
              <div className="font-black text-white text-base">
                {lang === 'en' ? 'Aseh Panel' : lang === 'ar' ? 'آسه بانل' : 'آسه پانل'}
              </div>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-sm">
              {t('foot.desc')}
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4">{t('nav.products')}</h4>
            <ul className="space-y-2.5">
              {[
                [t('nav.panel_saqfi'), '/products/sandwich-panel-saqfi'],
                [t('nav.panel_diwari'), '/products/sandwich-panel-diwari'],
                [t('nav.panel_sardsakhane'), '/products/sardsakhane'],
                [t('nav.panel_cleanroom'), '/products/cleanroom'],
              ].map(([n,h]) => (
                <li key={h}><Link href={h} className="text-sm text-white/40 hover:text-[#7AB648] transition-colors">{n}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4">{t('nav.contact')}</h4>
            <ul className="space-y-2.5 text-sm text-white/40">
              <li>info@asehpanel.com</li>
              <li>{t('contact.address_val')}</li>
              <li className="flex gap-2 pt-2 justify-start flex-wrap">
                {['EN 14509','ISO 9001','HACCP'].map(c=>(
                  <span key={c} className="px-2 py-0.5 rounded text-[10px] border border-white/15">{c}</span>
                ))}
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/8 pt-6 text-center text-xs text-white/25">
          {t('foot.copy')}
        </div>
      </div>
    </footer>
  );
}

