'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

export default function ArticleRevolution() {
  const { t, dir } = useTranslation();

  return (
    <main className="min-h-screen pt-24 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]"
        style={{backgroundImage:'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>

      <div className="max-w-4xl mx-auto px-5 md:px-8 relative" style={{ direction: dir }}>
        <div className="mb-8 mt-5">
          <Link href="/articles" className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors">
            {dir === 'rtl' ? <ArrowRight size={14}/> : <ArrowLeft size={14}/>} {dir === 'rtl' ? 'بازگشت به مقالات' : 'Back to articles'}
          </Link>
        </div>

        <span className="px-3 py-1 rounded text-[10px] font-bold bg-[#7AB648]/15 text-[#7AB648] border border-[#7AB648]/30 inline-block mb-4">FACTORY NEWS</span>
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
          {dir === 'rtl'
            ? 'انقلاب خطوط تولید آسه پانل در ایران؛ استانداردهای نوین ساخت ساندویچ پانل'
            : 'Aseh Continuous Manufacturing Line: The New Thermodynamic Standard'
          }
        </h1>
        <div className="flex items-center gap-4 text-xs text-white/40 mb-10 pb-6 border-b border-white/8 font-medium">
          <span className="flex items-center gap-1.5"><Calendar size={13}/> ۲۰۲۶/۰۵/۱۸</span>
          <span className="flex items-center gap-1.5"><User size={13}/> {t('blog.engineering')}</span>
        </div>

        <div className="rounded-2xl overflow-hidden h-96 mb-10 shadow-2xl border border-white/5">
          <img src="/images/blog_background.webp" alt="Fully automated continuous laminator machines" className="w-full h-full object-cover" />
        </div>

        <div className="text-white/80 text-sm md:text-base leading-loose space-y-6 text-right md:text-inherit">
          <p className="font-semibold text-lg text-white">
            {dir === 'rtl'
              ? 'تولید فوم‌های عایق با کیفیت یکنواخت، تنها با استفاده از دستگاه‌های مدرن مداوم (Continuous) امکان‌پذیر است. آسه پانل با نصب دو عدد از بزرگترین و پیشرفته‌ترین خطوط روبوتیک، کیفیت ساخت ساندویچ پانل را در منطقه متحول ساخته است.'
              : 'Our advanced double continuous rolling lines establish the highest degree of dimensional accuracy. Dynamic parameters are scanned and matched in real-time, removing classic operator faults completely.'
            }
          </p>

          <h2 className="text-xl font-extrabold text-white pt-6 border-t border-white/5 mb-4">
            {dir === 'rtl' ? 'تکنولوژی پیشرفته تزریق فوم PIR تمام اتوماتیک' : 'Precise Injection Technology with High Index PIR'}
          </h2>
          <p>
            {dir === 'rtl'
              ? 'پکیج تزریق مجهز به کاتالیزورهای به روش دقیق تحت کنترل فشار کامپیوترهاست. فوم گرم با توزیع وزن ۴۰ کیلوگرمی بلافاصله لابلای دو ورق فشرده گردیده و یک اتصال چسبندگی همگن و بی‌رقیب به بار می‌آورد. در کاربری‌های سنتی ناپیوسته، فوم دچار گسستگی یا دانسیته سبک و سنگین موضعی می‌شد که عمر عایق‌کاری را شدیداً تقلیل می‌داد.'
              : 'High index PIR is blended and laminated automatically under optimal temperature control to guarantee uniform foam density. Standard discontinuous batches suffer from local voids which ruin lifetime thermal yields.'
            }
          </p>

          <div className="p-6 rounded-2xl bg-black/30 border border-white/8 my-8 text-right md:text-inherit">
            <h4 className="font-extrabold text-white mb-3 flex items-center gap-2">
              <CheckCircle size={18} className="text-[#7AB648]"/> {dir === 'rtl' ? 'مهم‌ترین ویژگی‌های خطوط آسه پانل:' : 'Continuous Line Milestones:'}
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60">
              <li>• {dir === 'rtl' ? 'ظرفیت سالانه بیش از ۱۲ میلیون متر مربع انواع پانل' : 'Annual capacity scale exceeding 12m square meters'}</li>
              <li>• {dir === 'rtl' ? 'تجهیزات کنترل کیفی لیزری و CNC بسیار دقیق' : 'Automatic laser scanning stations for micro faults'}</li>
              <li>• {dir === 'rtl' ? 'قابلیت تولید پانل‌های ضخیم از ۳۰ تا ۲۰۰ میلی‌متر' : 'Versatile thickness scale from 30mm to 200mm'}</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

