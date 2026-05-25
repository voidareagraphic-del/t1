'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowRight, ArrowLeft } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

function SectionTag({ children, color = '#7AB648' }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="section-tag" style={{ color, ['--g' as any]: color }}>
      {children}
    </span>
  );
}

export default function ArticlesPage() {
  const { t, dir } = useTranslation();

  const articles = [
    {
      id: 'pir-vs-pur-coldroom',
      title: t('blog.post1_title'),
      excerpt: t('blog.post1_excerpt'),
      date: '۲۰۲۶/۰۳/۱۵',
      author: t('blog.engineering'),
      tag: 'TECHNICAL',
      image: '/images/coldroom_storage.webp'
    },
    {
      id: 'cleanroom-airtight-guide',
      title: t('blog.post2_title'),
      excerpt: t('blog.post2_excerpt'),
      date: '۲۰۲۶/۰۴/۱۰',
      author: t('blog.engineering'),
      tag: 'HYGIENIC',
      image: '/images/cleanroom_lab.webp'
    },
    {
      id: 'rapid-sandwich-panel-erection',
      title: t('blog.post3_title'),
      excerpt: t('blog.post3_excerpt'),
      date: '۲۰۲۶/۰۵/۰۲',
      author: t('blog.engineering'),
      tag: 'INDUSTRY',
      image: '/images/production_line.webp'
    }
  ];

  return (
    <main className="min-h-screen pt-24 pb-20 relative overflow-hidden">
      {/* Background graphic plates */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{backgroundImage:'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>

      <div className="max-w-7xl mx-auto px-5 md:px-16 relative" style={{ direction: dir }}>
        <div className="text-center mb-16 max-w-2xl mx-auto mt-10">
          <SectionTag>{t('nav.articles')}</SectionTag>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            {t('blog.title')}
          </h1>
          <p className="text-white/60">
            {t('blog.desc')}
          </p>
        </div>

        {/* Highlighted Article Plate */}
        <div className="card mb-12 p-3 overflow-hidden hover:border-white/12 transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-right md:text-inherit">
            <div className="lg:col-span-7 rounded-xl overflow-hidden h-72 lg:h-96">
              <img src="/images/blog_background.webp" alt="Smart panel assembly" className="w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-5 px-6 py-4">
              <span className="px-2.5 py-1 rounded text-[10px] font-bold bg-[#A8CCE0]/15 text-[#A8CCE0] border border-[#A8CCE0]/30 inline-block mb-4">ENGINEERING CAPABILITY</span>
              <h2 className="text-2xl lg:text-3xl font-black text-white mb-4 leading-snug">
                {dir === 'rtl' 
                  ? 'انقلاب خطوط تولید آسه پانل در ایران؛ استانداردهای نوین ساخت ساندویچ پانل'
                  : 'Aseh Continuous Manufacturing Line: The New Thermodynamic Standard'
                }
              </h2>
              <p className="text-white/50 text-sm leading-loose mb-6">
                {dir === 'rtl'
                  ? 'بررسی تکنولوژی فوم ارتقایافته High Index PIR و نحوه دستیابی به ضریب انتقال حرارت فوق‌العاده کم λD=0.022 در فرآیند تولید یکپارچه.'
                  : 'Delving into High Index PIR foam technology and how automated processes achieve an unmatched thermal block of λD=0.022 W/m·K.'
                }
              </p>
              <div className="flex items-center gap-4 text-xs text-white/40 mb-6 font-medium">
                <span className="flex items-center gap-1.5"><Calendar size={13}/> ۲۰۲۶/۰۵/۱۸</span>
                <span className="flex items-center gap-1.5"><User size={13}/> {t('blog.engineering')}</span>
              </div>
              <Link href="/articles/aseh-continuous-line-revolution" className="btn-primary">
                {t('blog.read_more')}
              </Link>
            </div>
          </div>
        </div>

        {/* Core Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-right md:text-inherit">
          {articles.map((art) => (
            <article key={art.id} className="card overflow-hidden hover:border-white/12 transition-all flex flex-col justify-between">
              <div>
                <div className="h-48 overflow-hidden relative shadow-lg">
                  <img src={art.image} alt={art.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  <span className={`absolute top-4 ${dir === 'rtl' ? 'right-4' : 'left-4'} px-2 py-0.5 rounded text-[9px] font-bold bg-[#7AB648] text-white`}>{art.tag}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-white/40 mb-3 font-medium">
                    <span className="flex items-center gap-1"><Calendar size={12}/> {art.date}</span>
                  </div>
                  <h3 className="font-extrabold text-white text-lg mb-3 leading-snug line-clamp-2 hover:text-[#7AB648] transition-colors">
                    <Link href={`/articles/${art.id}`}>{art.title}</Link>
                  </h3>
                  <p className="text-white/45 text-xs leading-relaxed line-clamp-3 mb-4">{art.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6 border-t border-white/5 pt-4">
                <Link href={`/articles/${art.id}`} className="inline-flex items-center gap-1.5 text-xs font-black text-[#A8CCE0] hover:text-white transition-colors">
                  {t('blog.read_more')} {dir === 'rtl' ? <ArrowLeft size={12}/> : <ArrowRight size={12}/>}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

