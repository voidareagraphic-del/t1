'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useTranslation } from '@/components/TranslationContext';

export default function Article2() {
  const { t, dir } = useTranslation();

  return (
    <main className="min-h-screen pt-24 pb-20 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{backgroundImage:'linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)',backgroundSize:'60px 60px'}}/>

      <div className="max-w-4xl mx-auto px-5 md:px-8 relative" style={{ direction: dir }}>
        <div className="mb-8 mt-5">
          <Link href="/articles" className="inline-flex items-center gap-1.5 text-xs text-white/50 hover:text-white transition-colors">
            {dir === 'rtl' ? <ArrowRight size={14}/> : <ArrowLeft size={14}/>} {dir === 'rtl' ? 'بازگشت به مقالات' : 'Back to articles'}
          </Link>
        </div>

        <span className="px-3 py-1 rounded text-[10px] font-bold bg-[#8B5EA4]/15 text-[#8B5EA4] border border-[#8B5EA4]/30 inline-block mb-4">HYGIENIC CLADDING</span>
        <h1 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
          {t('blog.post2_title')}
        </h1>
        <div className="flex items-center gap-4 text-xs text-white/40 mb-10 pb-6 border-b border-white/8 font-medium">
          <span className="flex items-center gap-1.5"><Calendar size={13}/> ۲۰۲۶/۰۴/۱۰</span>
          <span className="flex items-center gap-1.5"><User size={13}/> {t('blog.engineering')}</span>
        </div>

        <div className="rounded-2xl overflow-hidden h-96 mb-10 shadow-2xl border border-white/5">
          <img src="/images/cleanroom_lab.webp" alt="Cleanroom sterile laboratory panel layout" className="w-full h-full object-cover" />
        </div>

        <div className="text-white/80 text-sm md:text-base leading-loose space-y-6 text-right md:text-inherit">
          <p className="font-semibold text-lg text-white">
            {dir === 'rtl'
              ? 'در فضاهای ایزوله‌تر از کلاس ۱۰۰۰۰ تا کلاس ۱۰۰ نیمه‌هادی یا دارویی، مبحث هوابندی صرفاً به معنای بازدهی نیست؛ بلکه یک موضوع مرگ و زندگی است. ساندویچ پانل‌های کلین‌روم آسه پانل چطور این حریم مطلق را طراحی می‌کنند؟'
              : 'Within ISO Class 5 up to Class 8 clinical research spaces, establishing gastight envelopes is an absolute sanitary must. Our specialized ASP-CR panel locking system delivers state-of-the-art particulate insulation.'
            }
          </p>

          <h2 className="text-xl font-extrabold text-white pt-6 border-t border-white/5 mb-4">
            {dir === 'rtl' ? '۱. طراحی اتصال هوابند (The Airtight Micro-Joint)' : '1. Micro-Joint Engineering: Achieving Seamless Isolation'}
          </h2>
          <p>
            {dir === 'rtl'
              ? 'اتصال ویژه فاق و زبانه‌های چهاردوقلوی کلین‌روم آسه مانع از عبور کوچکترین نانو ذرات معلق شده و فشار استریل را در کلاس‌های مختلف دارویی حفظ می‌کنند. تخلخل‌های این درزها به صفر رسیده و سطحی کاملاً صاف و بدون منفذ برای تمیزکاری مداوم به بار می‌آورند.'
              : 'Our advanced multi-layer tongue-and-groove joint prevents any particulate bypass. Gaps are reduced to absolute zero, establishing smooth, micro-sealed facades that support daily chemical washdowns.'
            }
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8 text-right md:text-inherit">
            <div className="card p-6 border-l-2 border-l-[#8B5EA4] bg-[#0c0d18]">
              <h4 className="font-bold text-white mb-2">{dir === 'rtl' ? 'پوشش‌های ضدقارچ مجهز' : 'Anti-microbial Metallurgy'}</h4>
              <p className="text-xs text-white/55 mb-0 leading-relaxed">
                {dir === 'rtl' ? 'استفاده از پوشش‌های ضدقارچ و آنتی‌باکتریال مطابق با استانداردهای HACCP که مانع از بقای هرگونه میکروارگانیسم می‌گردد.' : 'HACCP-compliant coatings that actively restrict biological film propagation or fungal settlement.'}
              </p>
            </div>
            <div className="card p-6 border-l-2 border-l-[#7AB648] bg-[#0c0d18]">
              <h4 className="font-bold text-white mb-2">{dir === 'rtl' ? 'مقاومت در برابر اسیدها' : 'Intense Acid Wash Resistance'}</h4>
              <p className="text-xs text-white/55 mb-0 leading-relaxed">
                {dir === 'rtl' ? 'مقاومت ورق‌ها در برابر شوینده‌های الکلی قوی و مواد ضدعفونی‌کننده بیمارستانی بدون خطر خوردگی یا اکسیداسیون.' : 'Perfect steel facers ready for rigorous clinical chemical washes, preserving surface purity for decades.'}
              </p>
            </div>
          </div>

          <h2 className="text-xl font-extrabold text-white pt-4 mb-4">
            {dir === 'rtl' ? '۲. ممانعت از پل‌های حرارتی در اتاق عمل' : '2. Restricting Thermo Bridge Losses in Clinical Zones'}
          </h2>
          <p>
            {dir === 'rtl'
              ? 'تغییرات شدید دمایی در اتاق‌های فرمولاسیون یا اتاق‌های عمل بیمارستان ممکن است کیفیت داروها یا غایت عمل جراحی را نقض کند. به همین دلیل عایق‌کاری کلین‌روم‌ها باید همبستگی و تراکم یکنواختی داشته باشد. آزمایش فشرده فوم‌ها در آزمایشگاه و کارگاه مجهز آسه تجارت آسیا، توزیع دقیق ۴۰ کیلوگرمی دانسیته عایق را ضمانت می‌نماید.'
              : 'Temperature fluctuations in medication labs jeopardize critical chemistry integrity. Strict in-line densitometry tests inside our labs verify automated polyurethane injections to achieve a steady core density.'
            }
          </p>
        </div>
      </div>
    </main>
  );
}

