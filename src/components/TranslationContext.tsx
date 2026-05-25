'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'fa' | 'en' | 'ar';

interface TranslationProviderProps {
  children: React.ReactNode;
}

interface TranslationContextType {
  lang: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'rtl' | 'ltr';
}

const translations: Record<Language, Record<string, string>> = {
  fa: {
    // Navbar
    'nav.home': 'خانه',
    'nav.products': 'محصولات',
    'nav.panel_saqfi': 'پانل سقفی',
    'nav.panel_diwari': 'پانل دیواری',
    'nav.panel_sardsakhane': 'پانل سردخانه',
    'nav.panel_cleanroom': 'پانل کلین‌روم',
    'nav.about': 'درباره ما',
    'nav.articles': 'مقالات',
    'nav.contact': 'تماس با ما',
    'nav.free_consult': 'مشاوره رایگان',

    // Hero
    'hero.exp': 'بیش از ۲۰ سال تجربه',
    'hero.title_1': 'ساندویچ پانل آسه؛',
    'hero.title_2': 'راهکار مطمئن برای ساخت‌وساز',
    'hero.desc': 'آسه پانل با تکیه بر تجربه‌ی بیش از ۲۰ ساله‌ی مجموعه آسه تجارت آسیا، تولیدکننده تخصصی انواع ساندویچ پانل سقفی، دیواری، سردخانه‌ای و کلین‌روم است.',
    'hero.cta_consult': 'مشاوره و استعلام قیمت',
    'hero.cta_products': 'مشاهده محصولات',
    'hero.stat_exp': 'سال تجربه',
    'hero.stat_projects': 'پروژه موفق',
    'hero.stat_capacity': 'متر مربع سالانه',

    // Brand Intro
    'brand.tag': 'آسه پانل',
    'brand.title': 'تخصص در تولید ساندویچ پانل با رویکردی نوآورانه',
    'brand.p1': 'آسه پانل، واحد تخصصی تولید ساندویچ پانل در مجموعه آسه تجارت آسیا است؛ مجموعه‌ای با بیش از دو دهه سابقه در صنعت برودت و تهویه مطبوع.',
    'brand.p2': 'ما در آسه پانل، صرفاً تولیدکننده نیستیم؛ بلکه برای هر پروژه، راهکاری متناسب با شرایط اقلیمی، الزامات فنی، استانداردهای ایمنی و نیاز واقعی کارفرما ارائه می‌دهیم.',
    'brand.feat_pur': 'هسته PUR / PIR',
    'brand.feat_galv': 'ورق گالوانیزه پیش‌رنگ‌شده',
    'brand.feat_cont': 'خط تولید مداوم (Continuous)',

    // Why ASEH
    'why.tag': 'مزایا',
    'why.title': 'چرا ساندویچ پانل آسه انتخاب مناسبی است؟',
    'why.desc': 'با افزایش هزینه انرژی و سخت‌گیرانه‌تر شدن استانداردهای ایمنی، آسه پانل با خط تولید پیوسته و سیستم‌های کنترل تمام‌اتوماتیک، کیفیت یکنواخت و عملکرد مطمئن را ارائه می‌دهد.',
    'why.ad1': 'وزن سبک و نصب آسان',
    'why.ad2': 'استحکام بالا و دوام طولانی‌مدت',
    'why.ad3': 'عایق حرارتی مؤثر و پایدار',
    'why.ad4': 'مقاومت مناسب در برابر آتش',
    'why.ad5': 'عدم تغییر رنگ در برابر UV',
    'why.ad6': 'مقاومت در برابر شرایط نامساعد جوی',
    'why.ad7': 'سطح بهداشتی برای محیط‌های حساس',
    'why.ad8': 'سازگار با محیط زیست (دوستدار لایه اوزون)',
    'why.ad9': 'تنوع در طرح، رنگ و کاربرد',
    'why.ad10': 'قابلیت اجرای سازه‌های هوابند',

    // Products Section
    'prod.tag': 'محصولات',
    'prod.title': 'انواع ساندویچ پانل آسه پانل',
    'prod.desc': 'هر محصول با توجه به نوع پروژه و نیاز فنی طراحی و تولید می‌شود.',
    'prod.view': 'مشاهده محصول',
    'prod.saqfi.desc': 'با هسته PUR یا PIR. مناسب سوله، انبار و کارخانه. مدل پنج‌گام و سه‌گام.',
    'prod.saqfi.f1': 'عایق حرارتی بالا', 'prod.saqfi.f2': 'استحکام زیاد', 'prod.saqfi.f3': 'مقاومت آتش', 'prod.saqfi.f4': 'نصب سریع',
    'prod.diwari.desc': 'مدل استاندارد (WAP) و پیچ مخفی (SFP). ضخامت ۳۰ تا ۲۰۰ میلی‌متر.',
    'prod.diwari.f1': 'نمای زیبا', 'prod.diwari.f2': 'وزن سبک', 'prod.diwari.f3': 'پیچ مخفی اختیاری', 'prod.diwari.f4': 'دوام بالا',
    'prod.cold.desc': 'هوابند کامل. ضخامت ۸۰ تا ۲۰۰ میل. برای سردخانه زیرصفر تا +۱۵°C.',
    'prod.cold.f1': 'هوابندی کامل', 'prod.cold.f2': 'راندمان بالا', 'prod.cold.f3': 'فاق و زبانه', 'prod.cold.f4': 'مقاوم رطوبت',
    'prod.clean.desc': 'سطح HACCP. بدون درز. مقاوم شستشوی شیمیایی. برای دارویی و غذایی.',
    'prod.clean.f1': 'استاندارد HACCP', 'prod.clean.f2': 'ضدباکتری', 'prod.clean.f3': 'قابل شستشو', 'prod.clean.f4': 'بدون درز',

    // Fire Shield
    'fire.title': 'پانلی که به راحتی نمی‌سوزد',
    'fire.desc': 'فوم PIR آسه پانل در برابر حرارت مستقیم لایه‌ای کربنی (زغال) و متراکم تشکیل می‌دهد که به عنوان یک سپر حرارتی، جلوی پیشروی شعله را می‌گیرد. بدون تولید ریزش قطره سوزان و خود خاموش‌شونده است.',
    'fire.f1': 'عدم ذوب‌شدن در دمای بالا',
    'fire.f2': 'بدون تولید قطره سوزان (BS1D0)',
    'fire.f3': 'خود خاموش‌شونده با حذف منبع آتش',
    'fire.f4': 'تولید دود بسیار کم و استاندارد',

    // Applications
    'app.tag': 'کاربردها',
    'app.title': 'ساندویچ پانل آسه مناسب چه پروژه‌هایی است؟',
    'app.c1': 'سردخانه‌های صنعتی',
    'app.c2': 'کارخانه و سوله',
    'app.c3': 'مراکز بهداشتی',
    'app.c4': 'پروژه‌های عمرانی',
    'app.c5': 'ساختمان‌های پیش‌ساخته',
    'app.c6': 'فضاهای هوابند',

    // Quality / Trust
    'qual.tag': 'کیفیت ساخت',
    'qual.title': 'کیفیت ساخت در آسه پانل چگونه تضمین می‌شود؟',
    'qual.desc': 'آسه پانل با بهره‌گیری از خط تولید پیوسته (Continuous) و کنترل خودکار فرآیند تولید، محصولی با کیفیت یکنواخت و قابل اعتماد ارائه می‌دهد.',
    'qual.f1_title': 'تعهد', 'qual.f1_desc': 'در قبال کیفیت محصول',
    'qual.f2_title': 'شفافیت', 'qual.f2_desc': 'در ارائه اطلاعات فنی',
    'qual.f3_title': 'مسئولیت', 'qual.f3_desc': 'در همراهی با پروژه کارفرما',

    // About (Brief)
    'about.tag': 'درباره ما',
    'about.title': 'تجربه‌ای که به تولید رسیده است',
    'about.desc': 'داستان آسه پانل با تجربه‌ای ۲۰ ساله در صنعت تبرید و تهویه مطبوع آغاز شد تا پاسخی مهندسی به نیازهای عایق‌کاری مدرن ارائه دهد.',
    'about.box1_title': 'از تأمین تجهیزات...', 'about.box1_desc': 'مجموعه آسه تجارت آسیا فعالیت خود را بیش از دو دهه پیش در حوزه تأمین تجهیزات و قطعات صنعت برودت و تهویه مطبوع آغاز کرد.',
    'about.box2_title': '...تا راهکار مهندسی', 'about.box2_desc': 'با همین نگاه، فعالیت‌ها به‌تدریج فراتر از تأمین تجهیزات رفت و حوزه‌هایی مانند مشاوره مهندسی، خدمات فنی و تعمیرات تخصصی را نیز دربر گرفت.',
    'about.box3_title': 'آسه پانل امروز', 'about.box3_desc': 'آسه پانل با هدف تکمیل زنجیره خدمات و پاسخ‌گویی دقیق‌تر به نیاز پروژه‌های ساختمانی، صنعتی و سردخانه‌ای راه‌اندازی شد.',
    'about.cta_title': 'آسه پانل؛ شریک فنی پروژه‌های شما',
    'about.cta_desc': 'ما باور داریم موفقیت یک پروژه فقط به محصول وابسته نیست； بلکه به انتخاب راهکار درست، مشاوره فنی دقیق و پشتیبانی قابل اعتماد نیاز دارد.',
    'about.cta_btn': 'ارتباط با کارشناسان ما',

    // Contact Panel
    'contact.tag': 'تماس با ما',
    'contact.title': 'برای شروع یک همکاری فنی با ما در ارتباط باشید',
    'contact.desc': 'اگر به دنبال انتخاب مناسب‌ترین ساندویچ پانل هستید، کارشناسان آسه پانل آماده پاسخ‌گویی هستند.',
    'contact.phone': 'تلفن تماس',
    'contact.phone_val': '+۹۸ ۲۱ ۸۸۸۸ ۸۸۸۸',
    'contact.email': 'ایمیل آدرس',
    'contact.email_val': 'info@asehpanel.com',
    'contact.address': 'دفتر مرکزی',
    'contact.address_val': 'تهران، ایران',
    'contact.hours': 'ساعات کاری',
    'contact.hours_val': 'شنبه تا چهارشنبه ۸:۰۰ الی ۱۷:۰۰',
    'contact.form_title': 'فرم درخواست مشاوره',
    'contact.form_name': 'نام و نام خانوادگی',
    'contact.form_phone': 'شماره تماس',
    'contact.form_project': 'نام پروژه (اختیاری)',
    'contact.form_type': 'نوع پانل مورد نیاز',
    'contact.form_size': 'متراژ تقریبی (m²)',
    'contact.form_desc': 'توضیحات پروژه',
    'contact.form_submit': 'دریافت مشاوره رایگان توسط کارشناس فنی',
    'contact.form_note': 'کارشناسان ما در کوتاه‌ترین زمان با شما تماس می‌گیرند.',

    // Footer
    'foot.desc': 'واحد تخصصی تولید ساندویچ پانل در مجموعه آسه تجارت آسیا، با بیش از دو دهه تجربه در صنعت.',
    'foot.copy': '© ۱۴۰۵ آسه پانل — تمامی حقوق محفوظ است.',

    // Articles Page & Blog details
    'blog.title': 'مقالات و اخبار ساندویچ پانل آسه',
    'blog.desc': 'آخرین تحلیل‌های مهندسی، مقایسه‌های فنی و بررسی‌های تخصصی در زمینه عایق‌کاری هوشمند و ساخت‌وساز مدرن.',
    'blog.read_more': 'ادامه مطلب',
    'blog.pub_date': 'تاریخ انتشار',
    'blog.author': 'نویسنده',
    'blog.engineering': 'واحد فنی آسه پانل',
    'blog.post1_title': 'مقایسه پیشرفته هسته PIR و  PUR در صنایع برودتی و سردخانه',
    'blog.post1_excerpt': 'بررسی کارآیی فوم‌های عایق نسل جدید در دمای منفی ۴۰ درجه سانتی‌گراد و تاثیر مستقیم آن بر کاهش انرژی و عمر مفید کمپرسورها.',
    'blog.post2_title': 'راهنمای جامع هوابندی (Airtight) در ساندویچ پانل کلین‌روم',
    'blog.post2_excerpt': 'چگونه اتصالات فاق و زبانه ۴ مرحله‌ای مانع از عبور کوچکترین ذرات معلق شده و فشار استریل را در کلاس‌های مختلف دارویی حفظ می‌کنند.',
    'blog.post3_title': 'کاهش هزینه‌های ساخت سوله با متدولوژی اجرای سریع ساندویچ پانل',
    'blog.post3_excerpt': 'ساندویچ پانل‌های سقفی و دیواری چگونه تا ۶۰ درصد از زمان زمان‌بندی پروژه را کاهش داده و ایمنی در برابر حریق را دوچندان می‌کنند.',

    // Product cleanroom technical translations (inside pdf)
    'pdf.cr.main_title': 'ساندویچ پانل کلین‌روم (Clean Room Panel)',
    'pdf.cr.seo_title': 'ساندویچ پانل کلین‌روم | آسه پانل | استانداردهای بهداشتی HACCP',
    'pdf.cr.seo_desc': 'تولید تخصصی ساندویچ پانل کلین‌روم با قابلیت شستشو و هوابندی کامل. ایده‌آل برای صنایع دارویی، غذایی و آزمایشگاهی. دریافت استعلام قیمت و مشاوره رایگان.',
    'pdf.cr.section1_title': 'چرا هر ساندویچ پانلی برای کلین‌روم مناسب نیست؟',
    'pdf.cr.section1_body': 'در کلین‌روم، کوچکترین درز یا متریال غیراستاندارد می‌تواند منجر به تجمع باکتری، نفوذ گرد و غبار و شکست کل پروژه شود. ساندویچ پانل‌های کلین‌روم آسه پانل، با ساختار سلول‌بسته و سطوح کاملاً بهداشتی، از هرگونه آلودگی جلوگیری کرده و محیطی ایزوله، هوابند و ایمن را برای شما تضمین می‌کنند.',
    'pdf.cr.f1_title': 'سطح کاملاً بهداشتی (HACCP)', 'pdf.cr.f1_desc': 'پوشش‌های اختصاصی ضدقارچ و آنتی‌باکتریال که مانع از رشد هرگونه میکروارگانیسم در محیط می‌شود.',
    'pdf.cr.f2_title': 'قابلیت شست‌وشوی مداوم', 'pdf.cr.f2_desc': 'مقاوم در برابر مواد شوینده شیمیایی، اسیدها و رطوبت بالا؛ بدون کوچکترین تغییر رنگ یا خوردگی.',
    'pdf.cr.f3_title': 'هوابندی دقیق (Airtight)', 'pdf.cr.f3_desc': 'طراحی مهندسی‌شده در محل اتصالات (Tongue and Groove) برای حفظ فشار مثبت یا منفی مورد نیاز در محیط‌های استریل.',
    'pdf.cr.f4_title': 'هسته عایق پیشرفته (PIR)', 'pdf.cr.f4_desc': 'استفاده از هسته PIR با مقاومت بسیار بالا در برابر آتش، جهت تأمین ایمنی حداکثری در محیط‌های حساس.',
    'pdf.cr.f5_title': 'سطح بدون درز و صیقلی', 'pdf.cr.f5_desc': 'طراحی ویژه برای به حداقل رساندن تخلخل و جلوگیری از تجمع ذرات معلق، گرد و غبار و آلودگی‌ها.',
    'pdf.cr.specs_title': 'مشخصات فنی ساندویچ پانل کلین‌روم',
    'pdf.cr.specs_core': 'نوع هسته', 'pdf.cr.specs_core_v': 'PUR (پلی‌یورتان) / PIR (پلی‌ایزوسیانورات)',
    'pdf.cr.specs_thick': 'ضخامت پانل', 'pdf.cr.specs_thick_v': '۴۰ تا ۱۰۰ میلی‌متر (قابل انتخاب بر اساس نیاز پروژه)',
    'pdf.cr.specs_sheet': 'ضخامت ورق‌ها', 'pdf.cr.specs_sheet_v': '۰.۵ تا ۰.۸ میلی‌متر',
    'pdf.cr.specs_coat': 'نوع ورق‌ها', 'pdf.cr.specs_coat_v': 'گالوانیزه پیش‌رنگ‌شده با پوشش بهداشتی / استنلس استیل',
    'pdf.cr.faq_title': 'سوالات متداول کلین‌روم',

    // Product wall technical translations (inside pdf)
    'pdf.wall.seo_title': 'ساندویچ پانل دیواری آسه | خرید، قیمت و مشخصات فنی',
    'pdf.wall.h1': 'ساندویچ پانل دیواری آسه؛ انتخابی سبک، مجهز و عایق برای پروژه‌های مدرن',
    'pdf.wall.title': 'ساندویچ پانل دیواری آسه',
    'pdf.wall.body': 'ساندویچ پانل دیواری آسه یک پوشش ساختمانی پیش‌ساخته است که از دو لایه ورق فلزی و یک هسته عایق حرارتی تشکیل می‌شود. در این محصول، به دلخواه پروژه، از فوم‌های PIR یا PUR فوق‌العاده متراکم استفاده می‌شود تا به تعادل ایده‌آلی میان قدرت عایق‌کاری، استحکام و دوام دست یابیم.',
    'pdf.wall.wap': 'دیواری استاندارد (WAP)',
    'pdf.wall.wap_desc': 'مدل استاندارد برای طیف وسیعی از سوله‌های صنعتی، عایق‌کاری‌های عمومی و دیوارگاه‌هایی با نصب آسان و استحکام حرارتی بهینه.',
    'pdf.wall.sfp': 'دیواری پیچ مخفی (SFP)',
    'pdf.wall.sfp_desc': 'مدل لوکس پیچ مخفی که محل اتصال پیچ‌ها کاملاً زیر اورلپ پنهای است؛ ارائه‌گر سطحی یکپارچه، فوق‌العاده مدرن و زیبا بدون نقص بصری.',
    'pdf.wall.sheet_status': 'عامل دوام ورق‌ها',
    'pdf.wall.sheet_body': 'ما از ورق‌های تاییدشده گالوانیزه اعلا، آلوزینک عیار بالا یا آلومینیوم با کیفیت رنگ کوره بادوام استفاده می‌کنیم تا طول عمر سازه شما کاملاً ارتقا یابد.',
    'pdf.wall.rockwool_launch': 'آینده سبد محصولات آسه',
    'pdf.wall.rockwool_launch_body': 'آسه تجارت آسیا در راستای زنجیره توسعه‌ی خود، به زودی ساندویچ پانل دیواری پشم سنگ (Rock Wool) با خاصیت مهار آتش استثنایی را نیز کلید می‌زند.',

    // Sardsakhane translation based on landing page
    'pdf.cold.title': 'ساندویچ پانل سردخانه‌ای آسه',
    'pdf.cold.h1': 'همبستگی مطلق دمایی و افت خارق‌العاده هزینه انرژی',
    'pdf.cold.body': 'در صنعت سرمایش، ساندویچ پانل صرفا پوشش سازه‌ای نیست، بلکه قلب عایق سردخانه است. وجود کمترین نشتی یعنی ورود فشار نامحسوس بر کمپرسورها و فرسودگی نابهنگام تجهیزات گران‌قیمت. آسه با ۲۰ سال سابقه در صنعت تبرید، سیستم فاق و زبانه ۴ مرحله‌ای هوابند مطلق را ضمانت می‌کند.',

    // Floor design translation
    'pdf.roof.title': 'ساندویچ پانل سقفی آسه (Roof Panel)',
    'pdf.roof.h1': 'سقف یکپارچه، مصون در برابر آب‌وهوا و آتش‌سوزی',
    'pdf.roof.body': 'ساندویچ پانل سقفی ASP آسه پانل برای سقف انواع کارخانجات، سوله‌های بزرگ غله، سالن‌های ورزشی و انبارها پیشنهاد طلایی است. این ساختار در برابر برف سنگین، تندبادها و تغییر رنگ ناشی از اشعه خورشید تسلیم نشده و مهار دوام سقف را تضمین می‌کند.',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.panel_saqfi': 'Roof Panel',
    'nav.panel_diwari': 'Wall Panel',
    'nav.panel_sardsakhane': 'Cold Storage Panel',
    'nav.panel_cleanroom': 'Clean Room Panel',
    'nav.about': 'About Us',
    'nav.articles': 'Articles',
    'nav.contact': 'Contact Us',
    'nav.free_consult': 'Free Consultation',

    // Hero
    'hero.exp': 'Over 20 Years of Experience',
    'hero.title_1': 'Aseh Sandwich Panels;',
    'hero.title_2': 'The Trusted Structural Path',
    'hero.desc': 'Leveraging more than two decades of engineered excellence by Aseh Tejarat Asia, we are a master producer of advanced roof, wall, cold room, and sterile cleanroom composite panels.',
    'hero.cta_consult': 'Get Quote & Consultation',
    'hero.cta_products': 'View Product Systems',
    'hero.stat_exp': 'Years Experience',
    'hero.stat_projects': 'Completed Projects',
    'hero.stat_capacity': 'Annual Capacity (m²)',

    // Brand Intro
    'brand.tag': 'ASEH PANEL',
    'brand.title': 'Engineering Cold. Building the Future.',
    'brand.p1': 'Aseh Panel is the premier technical division of Aseh Tejarat Asia Group, a recognized pioneer with over two decades in refrigeration, HVAC systems, and thermal envelope technology.',
    'brand.p2': 'We are not mere fabricators of building materials; we act as your precise engineering partner, developing individual solutions calculated for your regional climate and project criteria.',
    'brand.feat_pur': 'Advanced PUR / PIR Core',
    'brand.feat_galv': 'Pre-painted Galvanized Steel',
    'brand.feat_cont': 'Fully-automated Continuous Line',

    // Why ASEH
    'why.tag': 'ADVANTAGES',
    'why.title': 'Why Aseh Panels Endure?',
    'why.desc': 'Amid fluctuating energetic load profiles and strict regulatory fire barriers, our smart manufacturing line delivers absolute structural consistency, pristine surface finishes, and permanent thermal insulation.',
    'why.ad1': 'Ultra-lightweight structural loading',
    'why.ad2': 'Superior compressive & tensile strength',
    'why.ad3': 'Uncompromising λD = 0.022 W/m·K isolation',
    'why.ad4': 'Excellent fire propagation rating (BS1D0)',
    'why.ad5': 'Zero-fading UV-protected external facings',
    'why.ad6': 'Weather-resistant barrier in harsh zones',
    'why.ad7': 'Perfect hygienic food-grade surfaces',
    'why.ad8': 'Zero-ozone depletion blowing agent',
    'why.ad9': 'Exquisite architectural texture selection',
    'why.ad10': 'Tight-sealed airtight joinery engineering',

    // Products Section
    'prod.tag': 'PRODUCT RANGE',
    'prod.title': 'Five Systems. One Standard.',
    'prod.desc': 'Our custom sandwich panel systems are tailored for global industrial facade specifications.',
    'prod.view': 'View Specifications',
    'prod.saqfi.desc': 'High-performance insulated roof panels with stellar structural load bearings (3-rib / 5-rib models).',
    'prod.saqfi.f1': 'High thermal insulation', 'prod.saqfi.f2': 'Extreme load resistance', 'prod.saqfi.f3': 'Self-extinguishing core', 'prod.saqfi.f4': 'Rapid roof overlay',
    'prod.diwari.desc': 'Double-sided metal clad panels. Standard (WAP) or concealed fasteners Secret Fix (SFP) options.',
    'prod.diwari.f1': 'Pristine smooth surfaces', 'prod.diwari.f2': 'Hidden fasteners', 'prod.diwari.f3': 'Multi-thickness range', 'prod.diwari.f4': 'Structural integrity',
    'prod.cold.desc': 'Airtight cold storage insulation down to -40°C. Heavy joint protections with minimal heat transfers.',
    'prod.cold.f1': 'Absolute gastight joint', 'prod.cold.f2': 'Sub-zero thermal yield', 'prod.cold.f3': 'Heavy-duty interlocking', 'prod.cold.f4': 'Anti-oxidant sheet layers',
    'prod.clean.desc': 'Sterile pharmaceutical rooms with flawless seamless design and bio-protective HACCP grade surfaces.',
    'prod.clean.f1': 'HACCP & GMP certified', 'prod.clean.f2': 'Antibacterial finish', 'prod.clean.f3': 'Chemical sanitize safe', 'prod.clean.f4': 'Seamless micro-joint',

    // Fire Shield
    'fire.title': 'The Panel That Refuses to Burn',
    'fire.desc': 'Engineered High Index PIR core forms a carbon-dense structural barrier during direct exposure to flame. This stops heat propagation, produces minimal smoke density, self-extinguishes instantly, and does not melt or drip.',
    'fire.f1': 'Maintains structural envelope',
    'fire.f2': 'No flaming droplets (BS1D0)',
    'fire.f3': 'Self-extinguishes immediately',
    'fire.f4': 'Permitted minimal smoke output',

    // Applications
    'app.tag': 'APPLICATIONS',
    'app.title': 'Engineered to Perform In Every Sector',
    'app.c1': 'Large Logistical Industrial Hubs',
    'app.c2': 'Manufacturing & Warehouse Arenas',
    'app.c3': 'Pharma Sterile Labs & Medical Facilities',
    'app.c4': 'Commercial Facades & Steel Frame Complexes',
    'app.c5': 'Prefab Modular Cabins & Site Enclosures',
    'app.c6': 'High IP Gastight Facilities',

    // Quality / Trust
    'qual.tag': 'QUALITY ASSURANCE',
    'qual.title': 'Uncompromising Testing Strategy',
    'qual.desc': 'Every industrial production batch undergoes strict laboratory verification, evaluating mechanical stress bounds, core density distribution, and thermal resistance before export delivery.',
    'qual.f1_title': 'Reliability', 'qual.f1_desc': 'Honored by product lifetime',
    'qual.f2_title': 'Transparency', 'qual.f2_desc': 'With certified data sheets',
    'qual.f3_title': 'Responsibility', 'qual.f3_desc': 'During structural installation support',

    // About (Brief)
    'about.tag': 'ABOUT ASEH PANEL',
    'about.title': 'Experience Forged Into Action',
    'about.desc': 'We resolved the classic architectural friction between pristine style, energetic resilience, fire safety, and structural endurance through advanced composite science.',
    'about.box1_title': 'HVAC & Cold Origin', 'about.box1_desc': 'Aseh Tejarat Asia began over 20 years ago as a specialized provider for premium European refrigeration components.',
    'about.box2_title': 'Engineering Evolution', 'about.box2_desc': 'Responding to technical demands on-site, we evolved to provide comprehensive architectural insulation strategies.',
    'about.box3_title': 'Continuous Modern Line', 'about.box3_desc': 'Today, our high-precision continuous manufacturing plant delivers supreme panels to global logistical partners.',
    'about.cta_title': 'Your Technical Partner is Here',
    'about.cta_desc': 'We do not sell panels; we guarantee permanent envelope efficiency, thermal safety and absolute building durability.',
    'about.cta_btn': 'Speak to our Technical Team',

    // Contact Panel
    'contact.tag': 'CONTACT US',
    'contact.title': 'Initiate Your High-End Structural Project',
    'contact.desc': 'Get exact pricing layouts, dimension optimizations, and technical consulting within hours.',
    'contact.phone': 'Corporate Hotline',
    'contact.phone_val': '+98 21 8888 8888',
    'contact.email': 'Engineering Department',
    'contact.email_val': 'info@asehpanel.com',
    'contact.address': 'Headquarters Office',
    'contact.address_val': 'Tehran, Islamic Republic of Iran',
    'contact.hours': 'Operating Hours',
    'contact.hours_val': 'Saturday to Wednesday: 8:00 AM - 5:00 PM',
    'contact.form_title': 'Technical Consultation Request',
    'contact.form_name': 'Full Name',
    'contact.form_phone': 'Contact Telephone',
    'contact.form_project': 'Project Title (Optional)',
    'contact.form_type': 'Panel Specification Needed',
    'contact.form_size': 'Surface Area Calculation (m²)',
    'contact.form_desc': 'Brief Project Criteria',
    'contact.form_submit': 'Request Engineering Project Consultation',
    'contact.form_note': 'Our technical consultants evaluate criteria and contact you instantly.',

    // Footer
    'foot.desc': 'Specialized division of Aseh Tejarat Asia Group. Premium thermal protection, building Facades, and sterile systems.',
    'foot.copy': '© 2026 Aseh Panel Co. All Rights Reserved.',

    // Articles Page & Blog details
    'blog.title': 'Aseh Panel Technical Insights & News',
    'blog.desc': 'Advanced sandwich panel composite engineering analysis, thermodynamic comparisons, and modern construction reports.',
    'blog.read_more': 'Read Article',
    'blog.pub_date': 'Publish Date',
    'blog.author': 'Author',
    'blog.engineering': 'Aseh Panel Engineering Team',
    'blog.post1_title': 'High Index PIR vs Standard PUR: Thermal Conductivity Under Sub-Zero Load',
    'blog.post1_excerpt': 'An empirical evaluation of insulating core behaviors at -40°C, isolating compressor energy decays and moisture barrier integrity.',
    'blog.post2_title': 'HACCP Joinery: Establishing Total Gastightness in Bio-Sterile Laboratories',
    'blog.post2_excerpt': 'A detailed blueprint on how continuous tongue-and-groove micro-joints protect surgical theatres and semiconductor fabs from sub-micron threats.',
    'blog.post3_title': 'Rapid Factory Erections: Accelerating Heavy Assembly with Multi-Clad Systems',
    'blog.post3_excerpt': 'Analyzing structural time-saving vectors and fire shield boundary integrations during quick-install logistics hub layout implementations.',

    // Product cleanroom technical translations (inside pdf)
    'pdf.cr.main_title': 'Clean Room Sandwich Panel system',
    'pdf.cr.seo_title': 'Sterile Clean Room Panels | Aseh Panel | HACCP Compliant Facades',
    'pdf.cr.seo_desc': 'Precision clinical sandwich panel systems with pristine anti-bacterial layers. Engineered for advanced labs, semiconductor fabs, and surgical theatres.',
    'pdf.cr.section1_title': 'Why standard panels fall short in pristine clean rooms?',
    'pdf.cr.section1_body': 'Sterile rooms permit zero room for insulation decay or joint leaks. Even a microscopical crack yields microbial accumulation, dust intrusion, and catastrophic sterile loss. Aseh Clean Room Panel utilizes a tight micro-joint with seamless antiseptic cladding, assuring perfect environmental containment certified by international clean class ratings.',
    'pdf.cr.f1_title': 'Bio-Hygienic Surface (HACCP)', 'pdf.cr.f1_desc': 'Anti-bacterial coating prevents mold, microbial cells, and organic film growth across clean walls.',
    'pdf.cr.f2_title': 'Intense Chemical Resistance', 'pdf.cr.f2_desc': 'Surface is ready for daily chemical washdown, extreme acidic disinfectants, and high-pressure steam.',
    'pdf.cr.f3_title': 'Advanced Gastight Interlocking', 'pdf.cr.f3_desc': 'Engineered T&G (Tongue and Groove) slots prevent pressure leakage, securing absolute sterile atmosphere.',
    'pdf.cr.f4_title': 'Thermal safety (PIR core)', 'pdf.cr.f4_desc': 'High-density polyisocyanurate (PIR) core isolates heat while establishing supreme structural protective walls.',
    'pdf.cr.f5_title': 'Ultra-Smooth Flatness Profile', 'pdf.cr.f5_desc': 'Smooth steel facings minimize particulate adhesion, promoting streamlined laminar air flows.',
    'pdf.cr.specs_title': 'ASP-CR System Technical Sheet',
    'pdf.cr.specs_core': 'Insulating Core Material', 'pdf.cr.specs_core_v': 'High-precision PUR / Fire-safe PIR',
    'pdf.cr.specs_thick': 'Cladding thickness', 'pdf.cr.specs_thick_v': '40mm to 100mm depending on thermal target',
    'pdf.cr.specs_sheet': 'Sheet metal facing range', 'pdf.cr.specs_sheet_v': '0.5mm to 0.8mm',
    'pdf.cr.specs_coat': 'Facing steel metallurgy', 'pdf.cr.specs_coat_v': 'Hygienic Pre-painted steel / AISI Stainless Steel',
    'pdf.cr.faq_title': 'Clean Room Panel FAQs',

    // Product wall technical translations (inside pdf)
    'pdf.wall.seo_title': 'Steel-clad Facade Wall Panels | ASP-WA | Aseh Panel',
    'pdf.wall.h1': 'Advanced facade wall panels for prestigious modern building systems',
    'pdf.wall.title': 'ASP-WA Cladding System',
    'pdf.wall.body': 'Aseh Wall Panels deliver exceptional structural structural integrity, thermal shield insulation, and speed of assembly. High-density PIR insulating cores are sandwiched between pre-painted galvanized steel facings, ready to substitute outdated slow bricklaying with a modular engineering envelope.',
    'pdf.wall.wap': 'Standard Facade Wall (ASP-WA)',
    'pdf.wall.wap_desc': 'High-load exterior panel system with classic joint exposures, suitable for industrial mega-warehouses, aircraft hangars, and logistics hubs.',
    'pdf.wall.sfp': 'Secret Fix Facade (ASP-SF)',
    'pdf.wall.sfp_desc': 'Designed with concealed fasteners, where overlapping panel flaps hide the screws, providing a smooth, premium aesthetic perfect for modern hotels, offices, and commercial malls.',
    'pdf.wall.sheet_status': 'Facing Metal Quality',
    'pdf.wall.sheet_body': 'Facings are constructed from heavy galvanized, Aluzinc, or architectural Aluminum, treated with multi-layer color coatings for maximum climate defense.',
    'pdf.wall.rockwool_launch': 'The Thermal Future with Mineral Wool',
    'pdf.wall.rockwool_launch_body': 'To expand our protection systems and cater to fireward mega-complexes, we are launching an automated Rock Wool-insulated panel line soon.',

    // Sardsakhane translation based on landing page
    'pdf.cold.title': 'Cold Storage Panels System',
    'pdf.cold.h1': 'Constant sub-zero insulation & optimized power decays',
    'pdf.cold.body': 'Aseh cold storage panels deliver reliable airtightness down to -40 degrees Centigrade, featuring advanced tongue-and-groove interlocking to prevent any thermal draft or energetic leaks.',

    // Floor design translation
    'pdf.roof.title': 'Insulated Roof Panels (ASP-RO)',
    'pdf.roof.h1': 'Highly structural roof cladding system resistant to rain and fire',
    'pdf.roof.body': 'High load bearing roof sandwich panels available in 3-rib and 5-rib layouts, built to support ultimate storm loads and direct solar panel mounts.',
  },
  ar: {
    // Navbar
    'nav.home': 'الرئيسية',
    'nav.products': 'منتجاتنا',
    'nav.panel_saqfi': 'ألواح الأسقف',
    'nav.panel_diwari': 'ألواح الجدران',
    'nav.panel_sardsakhane': 'العوازل المبردة',
    'nav.panel_cleanroom': 'ألواح الغرف المعقمة',
    'nav.about': 'من نحن',
    'nav.articles': 'المقالات والعلوم',
    'nav.contact': 'اتصل بنا',
    'nav.free_consult': 'استشارة مجانية',

    // Hero
    'hero.exp': 'أكثر من ٢٠ عاماً من الخبرة الهندسية',
    'hero.title_1': 'ألواح آسه الساندوتش؛',
    'hero.title_2': 'الحل المعتمد للمقاولات الحديثة',
    'hero.desc': 'تعتمد آسه بانل على خبرتها العميقة الممتدة لأكثر من عقدين من خلال شركة "آسه تجارت آسيا"، لتوفر لعملائها حلولاً جراحية للغرف المعقمة، عوازل التبريد السوبر، تغطية المستودعات بطلاء فاخر وصناعة آلية بالكامل.',
    'hero.cta_consult': 'الاستشارة وطلب عرض الأسعار',
    'hero.cta_products': 'تصفح الأنظمة والمزايا',
    'hero.stat_exp': 'عاماً من القيادة',
    'hero.stat_projects': 'مشروع معتمد',
    'hero.stat_capacity': 'متر مربع سنوياً',

    // Brand Intro
    'brand.tag': 'آسه بانل',
    'brand.title': 'هندسة التبريد المطلق وإعمار المستقبل المستدام',
    'brand.p1': 'تمثل آسه بانل الذراع الصناعي التخصصي لشركة آسه تجارت آسيا المتخصصة في التبريد الصناعي والتهوية وتقديم حلول العزل المتكاملة.',
    'brand.p2': 'نحن لا نبيع مواد بناء تقليدية؛ بل نصيغ لعملائنا في دول العالم حلولاً هندسية دقيقة تحميهم من التكاليف المرتفعة للطاقة وتضمن لهم متانة تدوم لعقود.',
    'brand.feat_pur': 'حقن رغوي متماسك PUR/PIR',
    'brand.feat_galv': 'حديد مجلفن مطلي بالفرن مسبقاً',
    'brand.feat_cont': 'خطوط إنتاج مستمرة آلية بالكامل',

    // Why ASEH
    'why.tag': 'ميزات المتانة',
    'why.title': 'لماذا ألواح آسه هي الخيار الأقوى للمشاريع الكبرى؟',
    'why.desc': 'مع ارتفاع فواتير الطاقة وزيادة متطلبات السلامة ضد الحريق، تضمن خطوطنا الآلية ثبات الأبعاد، عزل حراري استثنائي، ومقاومة مثالية لعوامل المناخ الخارجية.',
    'why.ad1': 'تركيب سريع وبنية هيكلية خفيفة الوزن',
    'why.ad2': 'مقاومة هائلة للضغط الميكانيكي والقص',
    'why.ad3': 'عزل حراري استثنائي λD = 0.022 W/m·K',
    'why.ad4': 'تصنيف حماية فائق ضد انتشار اللهب (BS1D0)',
    'why.ad5': 'مقاومة تامة للأشعة فوق البنفسجية وتغير الألوان',
    'why.ad6': 'مقاومة تامة للأجواء الرملية والساحلية الصعبة',
    'why.ad7': 'أسطح معقمة بالكامل حاصلة على شهادات صحية',
    'why.ad8': 'مواد صديقة للبيئة وخالية من مركبات الفريون الضارة',
    'why.ad9': 'خيارات مميزة للألوان والنقوش الهندسية الخارجية',
    'why.ad10': 'أنظمة ربط وعزل ميكانيكي دقيق مقاوم للرطوبة',

    // Products Section
    'prod.tag': 'أنظمة العزل',
    'prod.title': 'خمسة أنظمة. معيار جودة واحد.',
    'prod.desc': 'نوفر لعملائنا باقة متكاملة من ألواح الساندوتش بانل المصممة لتلبي أصعب الشروط الفنية.',
    'prod.view': 'عرض المواصفات والقياسات',
    'prod.saqfi.desc': 'ألواح ساندوتش مخصصة للأسقف مع ثبات رائع وأداء مميز ضد الأمواج والأمطار (طرازي ٣ و ٥ طيات).',
    'prod.saqfi.f1': 'عزل حراري ممتاز للمستودعات', 'prod.saqfi.f2': 'توزيع ميكانيكي للأوزان', 'prod.saqfi.f3': 'مقاومة اللهب والحريق', 'prod.saqfi.f4': 'إنهاء سريع للأسقف',
    'prod.diwari.desc': 'تغطية فاخرة للجدران تتوفر بطراز الربط القياسي (WAP) أو الربط المخفي الفاخر (SFP).',
    'prod.diwari.f1': 'ملمس ناعم أنيق', 'prod.diwari.f2': 'براغي ربط مخفية تجميلية', 'prod.diwari.f3': 'سمكات متنوعة للجدران', 'prod.diwari.f4': 'هيكل خارجي صلب ومتماسك',
    'prod.cold.desc': 'نظام عالي العزل والتربيط الميكانيكي للثلاجات ومخازن التبريد الكبرى حتى دمجات حرجة تصل -٤٠ مئوية.',
    'prod.cold.f1': 'إغلاق ميكانيكي تام', 'prod.cold.f2': 'توفير فائق في الطاقة المفقودة', 'prod.cold.f3': 'عوازل سميكة تمنع الرطوبة', 'prod.cold.f4': 'حماية تامة من الصدأ والتآكل',
    'prod.clean.desc': 'بيئة معقمة ومحمية بأسطح ناعمة ومضادة للبكتيريا للمصانع الدوائية، الأغذية وغرف العمليات الطبية.',
    'prod.clean.f1': 'متطابق مع HACCP الدولي', 'prod.clean.f2': 'طبقة طلاء مقاومة للبكتيريا', 'prod.clean.f3': 'آمن للغسيل والتعقيم المتكرر', 'prod.clean.f4': 'خصلات ربط مايكرو مخفية',

    // Fire Shield
    'fire.title': 'اللوح الذكي الذي لا يسهم في الحريق',
    'fire.desc': 'في حال حدوث حريق مباشر، تشكل عوازل PIR المتطورة من آسه طبقة تفحم كربونية صلبة تقطع مسار اللهب وتمنع من انتشاره، بدون تسييل أو إنتاج قطرات مشتعلة، مع إخماد ذاتي بمجرد عزل المصدر.',
    'fire.f1': 'يحافظ على تماسك الهيكل الإنشائي',
    'fire.f2': 'خال من القطرات المشتعلة (BS1D0)',
    'fire.f3': 'إخماد ذاتي فوري مع زوال اللهب',
    'fire.f4': 'مستويات كثافة أدنى للدخان المنبعث',

    // Applications
    'app.tag': 'مجالات الاستخدام',
    'app.title': 'حلول جراحية لكافة متطلبات الأعمال الإنشائية',
    'app.c1': 'مراكز ومخازن التبريد واللوجستيات الكبرى',
    'app.c2': 'المصانع والمستودعات والورش الصناعية الضخمة',
    'app.c3': 'المشافي، المعامل الدوائية ومراكز الأبحاث المعقمة',
    'app.c4': 'الوجهات والمنشآت التجارية ومراكز التسوق الفاخرة',
    'app.c5': 'المجمعات السكنية المؤقتة، المكاتب ومخيمات العمل',
    'app.c6': 'منشآت ميكانيكية الغلق مع حماية IP فائقة',

    // Quality / Trust
    'qual.tag': 'ضمان الجودة والبحوث',
    'qual.title': 'دقة هندسية تحت عتبة فحص متكاملة',
    'qual.desc': 'تخضع كافة طلبيات آسه لفحص ميكانيكي وكيميائي وجراري صارم داخل مختبر الفحص المتقدم بالمجموعة، لضمان معايير الثبات الإنشائي قبل التحميل والتصدير.',
    'qual.f1_title': 'أمان ومصداقية', 'qual.f1_desc': 'نخلدها بكفاءة تشغيل مدى الحياة',
    'qual.f2_title': 'شفافية فنية', 'qual.f2_desc': 'عبر أوراق بيانات موثقة ومتكاملة',
    'qual.f3_title': 'مسؤولية ممتدة', 'qual.f3_desc': 'مرافقة لمهندسي العميل أثناء التركيب والتنفيذ',

    // About (Brief)
    'about.tag': 'عن آسه بانل',
    'about.title': 'صياغة الخبرة الميدانية في صناعة رائدة',
    'about.desc': 'بدأ عهد آسه بانل لينهي الصراع الإنشائي والفيزيائي بين المتانة الإنشائية، الكفاءة الاقتصادية للطاقة والسلامة من الحرائق في حزم واحدة.',
    'about.box1_title': 'جذور التبريد والتهوية', 'about.box1_desc': 'بدأت مجموعة آسه تجارت آسيا منذ عقدين كاملين كأفضل مزود لقطع صيانة التبريد والتهوية بمحركات أوروبية معتمدة.',
    'about.box2_title': 'التحول للهندسة المتكاملة', 'about.box2_desc': 'تماشياً مع متطلبات مواقع المقاولات الصناعية، تحولنا من تأمين القطع لابتكار حلول العزل المعماري لتلبية احتياج العزل الشامل.',
    'about.box3_title': 'خطوط الإنتاج المستمرة اليوم', 'about.box3_desc': 'تمتلك آسه بانل اليوم خطوط إنتاج أوتوماتيكية بالكامل بطرق الحقن والقطع المستمر لتصل لكافة العواصم بصناعة فخمة وسريعة.',
    'about.cta_title': 'شريكك الهندسي مستعد اليوم',
    'about.cta_desc': 'نحن لا نبيع الصفائح الفولاذية؛ بل نضمن كفاءة مستدامة لعوازل المنشأة، سلامة المنظومة المبردة وراحة استثمارك على المدى البعيد.',
    'about.cta_btn': 'تواصل مع مستشار العزل الفني لموقعك',

    // Contact Panel
    'contact.tag': 'اتصل بنا',
    'contact.title': 'ابدأ الآن تخطيط منشأتك بهندسة استثنائية',
    'contact.desc': 'احصل على أسعار مخصصة بحسابات دقيقة لحجم الهدر بالمستودعات والعزل الأمثل خلال ساعات.',
    'contact.phone': 'الخط الساخن للمبيعات',
    'contact.phone_val': '+٩۸ ٢١ ۸۸۸۸ ۸۸۸۸',
    'contact.email': 'الفرع الفني والهندسي',
    'contact.email_val': 'info@asehpanel.com',
    'contact.address': 'مقر المكتب الإداري',
    'contact.address_val': 'طهران، الجمهورية الإسلامية الإيرانية',
    'contact.hours': 'ساعات العمل الرسمية',
    'contact.hours_val': 'السبت إلى الأربعاء: ٨:٠٠ صباحاً حتى ٥:٠٠ مساءً',
    'contact.form_title': 'تسجيل طلب استشارة هندسية',
    'contact.form_name': 'الاسم الكامل للعميل',
    'contact.form_phone': 'رقم هاتف التواصل',
    'contact.form_project': 'اسم وطبيعة المشروع (اختياري)',
    'contact.form_type': 'تصنيف ونوع الألواح',
    'contact.form_size': 'المساحة التقديرية بالمتر المربع (m²)',
    'contact.form_desc': 'وصف موجز لظروف الموقع',
    'contact.form_submit': 'الحصول على الاستشارة المجانية المباشرة',
    'contact.form_note': 'يقوم الفريق الفني بدراسة معطيات الموقع والاتصال بك في أقصر وقت ممكن.',

    // Footer
    'foot.desc': 'قسم التصنيع التخصصي لساندوتش بانل التابع لمجموعة آسه تجارت آسيا. عزل حراري فائق، واجهات معمارية وحلول معقمة.',
    'foot.copy': '© ٢٠٢۶ آسه بانل. كافة الحقوق محفوظة لمجموعة آسه.',

    // Articles Page & Blog details
    'blog.title': 'المقالات والأبحاث الفنية لآسه بانل',
    'blog.desc': 'تحليلات هندسية متكاملة لخصائص ألواح العزل الساندوتش، مقارنات الديناميكا الحرارية وتقارير البناء الحديث.',
    'blog.read_more': 'اقرأ المزيد',
    'blog.pub_date': 'تاريخ النشر',
    'blog.author': 'الكاتب',
    'blog.engineering': 'الفريق الهندسي لآسه بانل',
    'blog.post1_title': 'مقارنة فنية هامة: PIR مقابل PUR في درجات تبريد منخفضة للغاية تصل -٤٠ مئوية',
    'blog.post1_excerpt': 'تقييم واقعي لأداء العزل الرغوي وتأثيره على الحفاظ على استهلاك کمپرسورات التبريد ومكافحة تسريب ذرات الرطوبة.',
    'blog.post2_title': 'التربيط الميكانيكي HACCP: ضمان الأحكام التام للأجواء بغرف التعقيم الطبي للمشافي',
    'blog.post2_excerpt': 'دراسة معمارية توضح كيف تمنع وصلات اللسان والأخدود الأفقية والعمودية دخول أصغر غبار في المصانع الدوائية الدقيقة.',
    'blog.post3_title': 'تخفيض تكاليف المستودعات الفولاذية بالخصائص مسبقة الصنع لساندوتش بانل',
    'blog.post3_excerpt': 'كيف تسهم أغطية الجدران والأسقف في تقليل زمن الإعمار حتى ٦٠ بالمائة وتجنيب الموقع مخاطر انتشار الحريق المستقبلي.',

    // Product cleanroom technical translations (inside pdf)
    'pdf.cr.main_title': 'ألواح الغرف المعقمة (Clean Room Panel)',
    'pdf.cr.seo_title': 'ألواح الغرف النظيفة والمعقمة | آسه بانل | مطابقة لمعايير HACCP',
    'pdf.cr.seo_desc': 'ألواح ساندوتش جراحية ومخصصة للمصانع الطبية وغرف الأبحاث الدوائية. خالية من الفواصل، مقاومة للمواد الكيميائية الفعالة ومضادة للبكتيريا.',
    'pdf.cr.section1_title': 'لماذا تفشل الألواح التقليدية في الحفاظ على الغرف النظيفة معقمة؟',
    'pdf.cr.section1_body': 'لا تقبل غرف الأبحاث الدقيقة أي خلل أو تسريب في العزل، فأصغر الفتحات تشكل بؤرة خصبة لتراكم الأبواغ البكتيرية وتسلل جزيئات الغبار الميكروسكوبية، مما يؤدي لفشل عقود الأبحاث والإنتاج بالكامل. تضمن ألواح آسه كلينروم أحكاماً تاماً وخضوعاً مستمراً تحت قراءة الضغط الإيجابي أو السلبي.',
    'pdf.cr.f1_title': 'أسطح معقمة ومقاومة للبكتيريا (HACCP)', 'pdf.cr.f1_desc': 'طلاء معقم خاص يمنع تكون الفطريات أو الجراثيم العالقة بالجدران.',
    'pdf.cr.f2_title': 'مقاومة تامة لمواد التنظيف والكيماويات والتعقيم المباشر', 'pdf.cr.f2_desc': 'تتحمل الغسيل اليومي عالي الضغط بالبخار المنظفات الحمضية القوية والمطهرات الحيوية دون تآكل.',
    'pdf.cr.f3_title': 'تربيط أحكامي رائع يمنع تسريب الهواء والضغط', 'pdf.cr.f3_desc': 'تصميم Tongue & Groove المبتكر للغلق يضمن عزل الضغوط والحرارة بين الغرف والبيئة المحيطة.',
    'pdf.cr.f4_title': 'أمان حراري ومقاومة انتشار النار (PIR core)', 'pdf.cr.f4_desc': 'قلب حقن PIR بتركيب بولي إيزوسيانورات كثيف يحجز الحرارة ويوفر حماية مثالية للهيكل البنائي.',
    'pdf.cr.f5_title': 'أسطح ناعمة تمنع التصاق الجزيئات وتراكم الغبار', 'pdf.cr.f5_desc': 'مستويات صقل عالية للمعادن تمنع احتجاز الملوثات وتحقق جرياناً انسيابياً لهواء المكيفات الرأسية.',
    'pdf.cr.specs_title': 'ورقة البيانات الفنية لـ ASP-CR',
    'pdf.cr.specs_core': 'مادة العزل الداخلية المحقونة', 'pdf.cr.specs_core_v': 'بولي يوريتان عالي الجودة PUR / بولي إيزوسيانورات PIR',
    'pdf.cr.specs_thick': 'سماكة اللوح المعدني الشامل', 'pdf.cr.specs_thick_v': 'من ٤٠ مم حتى ١٠٠ مم (مختارة بدقة حسب المشروع)',
    'pdf.cr.specs_sheet': 'سماكة الصفائح الفولاذية المكسوة', 'pdf.cr.specs_sheet_v': 'من ٠.٥ مم إلى ۰.۸ مم',
    'pdf.cr.specs_coat': 'تكوين الصفيحة الخارجية الفولاذية', 'pdf.cr.specs_coat_v': 'حديد مجلفن مطلي بالبوليستر المعقم / فولاذ مقاوم للصدأ ستانلس ستيل',
    'pdf.cr.faq_title': 'الأسئلة الشائعة حول غرف التعقيم النظيفة',

    // Product wall technical translations (inside pdf)
    'pdf.wall.seo_title': 'ألواح الجدران الساندوتش الفاخرة | ASP-WA | آسه بانل',
    'pdf.wall.h1': 'أنظمة عزل فائقة للجدران والوجهات الخارجية والداخلية للمباني الفاخرة',
    'pdf.wall.title': 'نظام كسوة الجدران ASP-WA',
    'pdf.wall.body': 'تتميز ألواح آسه المحمية جدارياً بعزل خراري لا يضاهى ومقاومة إنشائية ميكانيكية ممتازة للأحمال مسبقة الصنع، لتستبدل البناء التقليدي بالبلوك والخرسانة وتنهي الإعمار خلال فترات وجيزة.',
    'pdf.wall.wap': 'ألواح الجدران القياسية (ASP-WA)',
    'pdf.wall.wap_desc': 'نظام تركيب ممتاز لجدران الصالات الرياضية ومستودعات التخزين الكبرى اللوجستية التي تتطلب تماسك عالي وسرعة عزل مميزة.',
    'pdf.wall.sfp': 'ألواح البراغي المخفية الفخمة (ASP-SF)',
    'pdf.wall.sfp_desc': 'تصميم هندسي يضم شفة تراكب تستر براغي التثبيت بالداخل بالكامل، لتمنح منشأتك لوحات ناعمة خالية من البقع البصرية مثالية للواجهات والمعارض والمكاتب الفاخرة.',
    'pdf.wall.sheet_status': 'جودة تصنيع المعادن المكسوة',
    'pdf.wall.sheet_body': 'يتم تشكيل الألواح من الفولاذ المجلفن المعزز، صفيحة اليوزنك الفاخرة، أو وجهات الألمنيوم العياري، المقاوم لثلوج الشتاء ورطوبة الصيف المطلقة.',
    'pdf.wall.rockwool_launch': 'المستقبل المتقدم للعزل بحشو الصوف الصخري',
    'pdf.wall.rockwool_launch_body': 'استكمالاً الباقة حلولنا وحماية المواقع ذات الطبيعة البترولية والمصانع العملاقة، سنطلق قريباً خط حقن وبناء الصوف الصخري المقاوم المباشر للنار بشكل ممتاز.',

    // Sardsakhane translation based on landing page
    'pdf.cold.title': 'ألواح سردخانة التبريد الكبرى',
    'pdf.cold.h1': 'عوازل تبريد سوبر تحارب تسريب البرودة للمحيط دائمأ',
    'pdf.cold.body': 'نقدم بمجموعة آسه ألواح عازلة التبريد الصناعي والغل لدرجات حرارة تبلغ -٤٠ مئوية، مع آلية فاق وزبانه محكمة لتفادي فقدان هواء التبريد الثمين.',

    // Floor design translation
    'pdf.roof.title': 'ألواح عزل الأسقف المقاومة (ASP-RO)',
    'pdf.roof.h1': 'تغطية متكاملة للأسقف والمصانع مقاومة للرياح والأمطار والثلوج',
    'pdf.roof.body': 'ساندوتش بانل الأسقف المقاوم يحميك من تسريبات الشتاء ويسمح بتركيب قواعد الطاقة الشمسية دون مساس أو ثقب في صفائح اللوح المعدني.',
  }
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children }: TranslationProviderProps) {
  const [lang, setLang] = useState<Language>('fa');

  useEffect(() => {
    const saved = localStorage.getItem('aseh_lang') as Language;
    if (saved && ['fa', 'en', 'ar'].includes(saved)) {
      setLang(saved);
    }
  }, []);

  const setLanguage = (newLang: Language) => {
    setLang(newLang);
    try {
      localStorage.setItem('aseh_lang', newLang);
    } catch (e) {}
  };

  const t = (key: string): string => {
    return translations[lang]?.[key] || translations['fa']?.[key] || key;
  };

  const dir = lang === 'en' ? 'ltr' : 'rtl';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
    if (lang === 'en') {
      document.body.style.fontFamily = "'Inter', system-ui, -apple-system, sans-serif";
    } else {
      document.body.style.fontFamily = "'IRANSans', Tahoma, sans-serif";
    }
  }, [lang, dir]);

  return (
    <TranslationContext.Provider value={{ lang, setLanguage, t, dir }}>
      <div className={lang === 'en' ? 'ltr-mode' : 'rtl-mode'}>
        {children}
      </div>
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}

