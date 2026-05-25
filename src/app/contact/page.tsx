'use client';

import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

function SectionTag({ children, color = '#7AB648' }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="section-tag" style={{ color, ['--g' as any]: color }}>
      {children}
    </span>
  );
}

export default function ContactPage() {
  const { t, dir } = useTranslation();

  return (
    <main className="min-h-screen pt-24 pb-20 relative overflow-hidden">
      {/* Background visual details */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{backgroundImage:'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>

      <div className="max-w-7xl mx-auto px-5 md:px-16 relative" style={{ direction: dir }}>
        <div className="text-center mb-16 max-w-2xl mx-auto mt-10">
          <SectionTag>{t('contact.tag')}</SectionTag>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            {t('contact.title')}
          </h1>
          <p className="text-white/60">
            {t('contact.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start text-right md:text-inherit">
          {/* Detailed Contact Cards */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {[
              { icon: Phone, label: t('contact.phone'), val: t('contact.phone_val'), color: '#7AB648' },
              { icon: Mail, label: t('contact.email'), val: t('contact.email_val'), color: '#2D4FA3' },
              { icon: MapPin, label: t('contact.address'), val: t('contact.address_val'), color: '#8B5EA4' },
              { icon: Clock, label: t('contact.hours'), val: t('contact.hours_val'), color: '#A8CCE0' },
            ].map(({ icon: Icon, label, val, color }, idx) => (
              <div key={idx} className="card p-6 flex items-center gap-5 hover:border-white/12 transition-all">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: `${color}15` }}>
                  <Icon size={20} style={{ color }}/>
                </div>
                <div>
                  <div className="text-xs text-white/40 mb-1 font-bold">{label}</div>
                  <div className="text-sm font-semibold text-white leading-relaxed">{val}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form Card with fields */}
          <div className="lg:col-span-3 glass-dark rounded-2xl p-8 md:p-10 border border-white/8 shadow-2xl relative">
            <h3 className="font-extrabold text-white text-xl mb-6">{t('contact.form_title')}</h3>
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs text-white/50 mb-2 font-bold">{t('contact.form_name')}</label>
                  <input className="form-input" placeholder={dir === 'rtl' ? 'مثال: علیرضا احمدی' : 'e.g. John Doe'} />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-2 font-bold">{t('contact.form_phone')}</label>
                  <input className="form-input" placeholder="09xx xxx xxxx" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs text-white/50 mb-2 font-bold">{t('contact.form_project')}</label>
                  <input className="form-input" placeholder={dir === 'rtl' ? 'مثال: سردخانه صنعتی اصفهان' : 'e.g. Tehran Logistical ColdRoom'} />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-2 font-bold">{t('contact.form_size')}</label>
                  <input className="form-input" placeholder="مثال: ۱۵۰۰" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-2 font-bold">{t('contact.form_type')}</label>
                <select className="form-input select-custom bg-[#0f1320] text-white">
                  <option value="">{dir === 'rtl' ? 'انتخاب کنید...' : 'Select panel type...'}</option>
                  <option value="saqfi">{t('nav.panel_saqfi')}</option>
                  <option value="diwari">{t('nav.panel_diwari')}</option>
                  <option value="cold">{t('nav.panel_sardsakhane')}</option>
                  <option value="clean">{t('nav.panel_cleanroom')}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-white/50 mb-2 font-bold">{t('contact.form_desc')}</label>
                <textarea rows={4} className="form-input resize-none" placeholder={dir === 'rtl' ? 'الزامات عایق‌کاری، ضخامت تقریبی، نوع کاربری...' : 'Insulation requirements, fire standard needs, thicknesses...'} />
              </div>
              <button className="btn-primary w-full justify-center py-4 text-base font-extrabold shadow-green mt-2">
                {t('contact.form_submit')}
              </button>
              <p className="text-center text-xs text-white/35 mt-2">{t('contact.form_note')}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

