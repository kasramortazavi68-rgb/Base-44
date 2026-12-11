import type { PartKind } from '../components/PartFigure'

export type Category = {
  slug: string
  name: string
  short: string
  tagline: string
  description: string
  count: string
  figure: PartKind
}

export type Spec = { label: string; value: string }

export type Product = {
  slug: string
  name: string
  subtitle: string
  category: string
  brand: string
  origin: string
  oem: string
  figure: PartKind
  summary: string
  specs: Spec[]
  compatibility: { model: string; years: string; notes: string }[]
  features: string[]
  stock: string
  leadTime: string
  featured?: boolean
  wide?: boolean
}

export const categories: Category[] = [
  {
    slug: 'braking',
    name: 'سیستم ترمز',
    short: 'ترمز',
    tagline: 'دیسک، کالیپر، لنت، هیدرولیک',
    description:
      'دیسک‌های هم‌تراز حرارتی، کالیپرهای یکپارچه و ترکیبات لنت سرامیکی برای چرخه‌های کاری سنگین و پیوسته.',
    count: '2,480',
    figure: 'disc',
  },
  {
    slug: 'engine',
    name: 'موتور و فیلتراسیون',
    short: 'موتور',
    tagline: 'مجموعه توربو، کیت تایمینگ، فیلتراسیون',
    description:
      'مجموعه‌های دوار هم‌تراز با OEM، سیستم‌های تایمینگ و فیلتراسیون مهندسی‌شده در محدوده تلرانس کارخانه.',
    count: '3,120',
    figure: 'turbo',
  },
  {
    slug: 'suspension',
    name: 'تعلیق و فرمان',
    short: 'تعلیق',
    tagline: 'کمک‌فنر، طبق، جعبه فرمان',
    description:
      'قطعات تعلیق فورج و ریختگی با نرخ فنر تأییدشده، بوش‌های تقویت‌شده و هندسه تنظیم‌شده.',
    count: '2,860',
    figure: 'coilover',
  },
  {
    slug: 'electrical',
    name: 'برق و سنسورها',
    short: 'برق',
    tagline: 'سنسورهای ECU، انژکتور، سیستم جرقه',
    description:
      'سنسورهای کالیبره و تجهیزات پاشش با تلرانس آزمون‌شده روی میز تست و قابلیت ردیابی کامل.',
    count: '1,740',
    figure: 'sensor',
  },
  {
    slug: 'cooling',
    name: 'خنک‌کاری و حرارت',
    short: 'خنک‌کاری',
    tagline: 'رادیاتور، اینترکولر، ترموستات',
    description:
      'هسته‌های آلومینیومی و اینترکولرهای باراندپلیت با آزمون فشار برای بار حرارتی پیوسته.',
    count: '1,260',
    figure: 'radiator',
  },
  {
    slug: 'drivetrain',
    name: 'انتقال قدرت',
    short: 'انتقال قدرت',
    tagline: 'پلوس، فلایویل، مجموعه کلاچ',
    description:
      'قطعات انتقال قدرت عملیات حرارتی‌شده، بالانس‌شده و آب‌بندی‌شده پیش از ارسال.',
    count: '2,090',
    figure: 'axle',
  },
]

export type Brand = {
  name: string
  country: string
  since: string
  focus: string
  note: string
  mark: string
  logo?: string
  exclusive?: boolean
}

export const brands: Brand[] = [
  {
    name: 'VERTEX PART',
    country: 'چین',
    since: '—',
    focus: 'لنت ترمز و فن کلاچ',
    note: 'نمایندگی انحصاری در ایران؛ مجموعه کامل لنت‌های ترمز و فن‌های کلاچ با گارانتی و وارانتی.',
    mark: 'VP',
    exclusive: true,
  },
  {
    name: 'Cherry Gasket',
    country: 'چین',
    since: '—',
    focus: 'واشر و آب‌بندی موتور',
    note: 'واشر سرسیلندر و کیت‌های آب‌بندی موتور؛ از برندهای پرکاربرد بازار قطعات چینی و مونتاژی.',
    mark: 'CG',
    logo: '/brand/cherry-gasket.png',
  },
  {
    name: 'GMB',
    country: 'ژاپن',
    since: '—',
    focus: 'واترپمپ و گاردان',
    note: 'واترپمپ، گاردان و بلبرینگ‌های ژاپنی؛ قطعه‌ای که در سرویس‌های سنگین جواب می‌دهد.',
    mark: 'GMB',
    logo: '/brand/gmb.png',
  },
  {
    name: 'LKT',
    country: 'چین',
    since: '—',
    focus: 'قطعات موتور',
    note: 'قطعات موتوری با تلرانس کنترل‌شده برای خودروهای چینی و مونتاژی بازار ایران.',
    mark: 'LKT',
    logo: '/brand/lkt.png',
  },
  {
    name: 'SECO',
    country: 'چین',
    since: '—',
    focus: 'قطعات مصرفی و سرویس',
    note: 'قطعات مصرفی و سرویس دوره‌ای با تیراژ تأمین پایدار برای شبکه نمایندگان.',
    mark: 'S',
    logo: '/brand/seco.png',
  },
  {
    name: 'IZUMI',
    country: 'ژاپن',
    since: '—',
    focus: 'قطعات موتور',
    note: 'قطعات موتوری ساخت ژاپن با بسته‌بندی اورجینال و قابلیت ردیابی محموله.',
    mark: 'IZ',
    logo: '/brand/izumi.png',
  },
  {
    name: 'RIK',
    country: 'ژاپن',
    since: '—',
    focus: 'رینگ پیستون',
    note: 'ست رینگ پیستون با پوشش مقاوم به حرارت برای بازسازی کامل موتور.',
    mark: 'RIK',
    logo: '/brand/rik.png',
  },
  {
    name: 'DAIKIN',
    country: 'ژاپن',
    since: '—',
    focus: 'کیت کلاچ',
    note: 'کیت‌های کلاچ و دیسک با درگیری نرم و دوام بالا در ترافیک شهری.',
    mark: 'DK',
    logo: '/brand/daikin.svg',
  },
  {
    name: 'Valeo',
    country: 'فرانسه',
    since: '—',
    focus: 'کلاچ، برف‌پاک‌کن و روشنایی',
    note: 'مجموعه کلاچ، برف‌پاک‌کن و سیستم روشنایی؛ تأمین‌کننده خطوط مونتاژ جهانی.',
    mark: 'V',
    logo: '/brand/valeo.png',
  },
  {
    name: 'ART',
    country: '—',
    since: '—',
    focus: 'واشر و آب‌بندی',
    note: 'واشر و کیت‌های آب‌بندی با تلرانس کنترل‌شده؛ از اقلام پرمصرف سرویس موتور.',
    mark: 'ART',
    logo: '/brand/art.png',
  },
  {
    name: 'TEXTAR',
    country: 'آلمان',
    since: '—',
    focus: 'لنت و دیسک ترمز',
    note: 'لنت و دیسک ترمز با فرمول اصطکاک آزمون‌شده برای توقف مطمئن در ترافیک شهری.',
    mark: 'TX',
    logo: '/brand/textar.png',
  },
  {
    name: 'SKF',
    country: 'سوئد',
    since: '—',
    focus: 'بلبرینگ و کاسه چرخ',
    note: 'بلبرینگ، کاسه چرخ و هرزگرد؛ از اولین قطعاتی که در پیمایش بالا فرسوده می‌شوند.',
    mark: 'SKF',
    logo: '/brand/skf.png',
  },
  {
    name: 'MITSUBISHI',
    country: 'ژاپن',
    since: '—',
    focus: 'قطعات اصلی و مجموعه موتور',
    note: 'قطعات اصلی و مجموعه‌های موتور با کد فنی مشخص و امکان تطبیق با VIN.',
    mark: 'MC',
    logo: '/brand/mitsubishi.png',
  },
  {
    name: 'NPR',
    country: 'ژاپن',
    since: '—',
    focus: 'رینگ پیستون',
    note: 'رینگ پیستون با تلرانس کارخانه؛ انتخاب استاندارد بازسازی موتور.',
    mark: 'NPR',
    logo: '/brand/npr.png',
  },
  {
    name: 'TAIHO',
    country: 'ژاپن',
    since: '—',
    focus: 'یاتاقان موتور',
    note: 'یاتاقان‌های موتور با آلیاژ سه‌فلزی برای بارهای بالا و روغن‌کاری دشوار.',
    mark: 'TH',
    logo: '/brand/taiho.png',
  },
  {
    name: 'NDC',
    country: 'ژاپن',
    since: '—',
    focus: 'یاتاقان موتور',
    note: 'یاتاقان موتور و بوش‌های استاندارد برای بازسازی دقیق میل‌لنگ.',
    mark: 'NDC',
    logo: '/brand/ndc.png',
  },
  {
    name: 'MK Kashiyama',
    country: 'ژاپن',
    since: '—',
    focus: 'واشر و کاسکت',
    note: 'واشر سرسیلندر و کاسکت موتور با آب‌بندی پایدار در حرارت بالا.',
    mark: 'MK',
    logo: '/brand/mk-kashiyama.png',
  },
  {
    name: 'Seiken',
    country: 'ژاپن',
    since: '—',
    focus: 'کاسکت و آب‌بندی',
    note: 'کاسکت، اورینگ و آب‌بندی موتور؛ همان قطعاتی که نشتی از آن‌ها شروع می‌شود.',
    mark: 'SK',
    logo: '/brand/seiken.png',
  },
  {
    name: 'NTN',
    country: 'ژاپن',
    since: '—',
    focus: 'بلبرینگ و هرزگرد',
    note: 'بلبرینگ و هرزگرد با آزمون دوام؛ تأمین‌کننده خطوط مونتاژ جهانی.',
    mark: 'NTN',
    logo: '/brand/ntn.png',
  },
  {
    name: 'Koyo',
    country: 'ژاپن',
    since: '—',
    focus: 'بلبرینگ و کاسه چرخ',
    note: 'بلبرینگ‌های ژاپنی با تحمل بار بالا؛ گزینه‌ای مطمئن برای تعویض کاسه چرخ.',
    mark: 'KO',
    logo: '/brand/koyo.png',
  },
  {
    name: 'Nachi',
    country: 'ژاپن',
    since: '—',
    focus: 'بلبرینگ و هیدرولیک',
    note: 'بلبرینگ و مجموعه‌های هیدرولیک با تلرانس کارخانه برای سرویس‌های سنگین.',
    mark: 'NC',
    logo: '/brand/nachi.png',
  },
  {
    name: '555',
    country: 'ژاپن',
    since: '—',
    focus: 'تعلیق و فرمان',
    note: 'سیبک، طبق و قطعات فرمان؛ اقلامی که در جاده‌های ناهموار اول فرسوده می‌شوند.',
    mark: '555',
    logo: '/brand/555.png',
  },
  {
    name: 'DAE Systems',
    country: '—',
    since: '—',
    focus: 'قطعات موتور و برق',
    note: 'مجموعه‌های موتور و برق خودرو با قیمت رقابتی برای شبکه تعمیرگاهی.',
    mark: 'DAE',
    logo: '/brand/dae-systems.png',
  },
  {
    name: 'TKD Parts',
    country: '—',
    since: '—',
    focus: 'پمپ روغن و قطعات موتور',
    note: 'پمپ روغن و قطعات موتور با کنترل کیفیت روی هر محموله.',
    mark: 'TKD',
    logo: '/brand/tkd.png',
  },
  {
    name: 'Mazda',
    country: 'ژاپن',
    since: '—',
    focus: 'قطعات اصلی',
    note: 'قطعات اصلی مزدا با کد فنی مشخص و امکان تطبیق با VIN.',
    mark: 'MZ',
    logo: '/brand/mazda.png',
  },
  {
    name: 'Fownix',
    country: 'چین',
    since: '—',
    focus: 'قطعات بدنه و موتور',
    note: 'قطعات خودروهای فونیکس بازار ایران؛ تأمین مستقیم از خط تولید.',
    mark: 'FX',
    logo: '/brand/fownix.png',
  },
  {
    name: 'Cara',
    country: '—',
    since: '—',
    focus: 'قطعات مصرفی',
    note: 'قطعات مصرفی و سرویس دوره‌ای برای خودروهای چینی و مونتاژی.',
    mark: 'CA',
    logo: '/brand/cara.png',
  },
  {
    name: 'Pars Khodro',
    country: 'ایران',
    since: '—',
    focus: 'خودرو و قطعات اصلی',
    note: 'قطعات خودروهای پارس خودرو و پلتفرم‌های مشترک آن.',
    mark: 'PK',
    logo: '/brand/pars-khodro.png',
  },
]

export const products: Product[] = [
  {
    slug: 'ceramic-composite-brake-disc-380',
    name: 'دیسک ترمز کامپوزیت سرامیکی',
    subtitle: '380 × 34 میلی‌متر · سوراخ‌دار، شیاردار',
    category: 'braking',
    brand: 'Kessler Automotive',
    origin: 'آلمان',
    oem: 'KS-380-34-CM',
    figure: 'disc',
    summary:
      'دیسک کامپوزیت کربن–سرامیک برای کاربردهای سنگین، جایی که مقاومت به افت ترمز و کاهش جرم بدون فنر اهمیت یکسانی دارند. حلقه اصطکاکی دور ناف آلومینیومی ریخته می‌شود، با تلرانس لنگی 0.02 میلی‌متر ماشین‌کاری و پیش از ارسال بالانس می‌شود.',
    specs: [
      { label: 'قطر', value: '380 میلی‌متر' },
      { label: 'ضخامت', value: '34 میلی‌متر (حداقل 32)' },
      { label: 'ساختار', value: 'سرامیک–کربن با ناف آلومینیومی' },
      { label: 'وزن', value: '7.4 کیلوگرم برای هر دیسک' },
      { label: 'دمای کارکرد', value: 'تا 900 درجه سلسیوس' },
      { label: 'استاندارد', value: 'ECE R90، TÜV' },
      { label: 'گارانتی', value: '36 ماه یا 120,000 کیلومتر' },
      { label: 'منشأ', value: 'اشتوتگارت، آلمان' },
    ],
    compatibility: [
      { model: 'آئودی Q7 / SQ7 (4M)', years: '2016 – 2024', notes: 'محور جلو، نسخه 380 میلی‌متری' },
      { model: 'پورشه کاین (PO536)', years: '2018 – 2023', notes: 'حداقل رینگ 20 اینچ' },
      { model: 'فولکس‌واگن توارگ CR', years: '2018 – 2025', notes: 'خودروهای با ترمز 380 میلی‌متری کارخانه' },
    ],
    features: [
      'عملکرد بدون افت در 40 ترمز متوالی با بار بالا',
      '47٪ جرم بدون فنر کمتر نسبت به نسخه چدنی',
      'همراه با مجموعه لنت هم‌تراز و بست‌های نصب',
    ],
    stock: 'موجود · 42 عدد',
    leadTime: 'ارسال در 24 ساعت',
    featured: true,
    wide: true,
  },
  {
    slug: 'monobloc-caliper-6-piston',
    name: 'کالیپر ترمز یکپارچه',
    subtitle: '6 پیستون · نصب شعاعی',
    category: 'braking',
    brand: 'Kessler Automotive',
    origin: 'آلمان',
    oem: 'KS-6P-340',
    figure: 'caliper',
    summary:
      'کالیپر یکپارچه فورج‌شده از آلومینیوم با درجه هوافضا. قطر پیستون‌ها به‌صورت پله‌ای تنظیم شده تا سایش لنت زیر بار حرارتی پیوسته یکنواخت بماند.',
    specs: [
      { label: 'پیستون‌ها', value: '6 عدد · پله‌ای 30/34/38 میلی‌متر' },
      { label: 'محدوده دیسک', value: '365 – 390 میلی‌متر' },
      { label: 'ساختار', value: 'آلومینیوم یکپارچه فورج' },
      { label: 'وزن', value: '3.9 کیلوگرم' },
      { label: 'پوشش', value: 'آنودایز سخت گرافیتی' },
      { label: 'استاندارد', value: 'ECE R90' },
      { label: 'گارانتی', value: '24 ماه' },
      { label: 'منشأ', value: 'اشتوتگارت، آلمان' },
    ],
    compatibility: [
      { model: 'آئودی A6 / A7 (C7, C8)', years: '2011 – اکنون', notes: 'نیازمند دیسک 380 میلی‌متری' },
      { model: 'پورشه ماکان', years: '2014 – اکنون', notes: 'کیت آداپتور همراه است' },
      { model: 'فولکس‌واگن توارگ CR', years: '2018 – اکنون', notes: 'مناسب نصب کارخانه' },
    ],
    features: [
      'پیستون‌های پله‌ای برای سایش یکنواخت لنت',
      'پیچ هواگیری استیل و سپرهای حرارتی',
      'کیت بازسازی به‌صورت قلم موجود انبار',
    ],
    stock: 'موجود · 18 عدد',
    leadTime: 'ارسال در 24 ساعت',
  },
  {
    slug: 'turbocharger-assembly-20-tdi',
    name: 'مجموعه توربوشارژر',
    subtitle: '2.0 TDI · هندسه متغیر',
    category: 'engine',
    brand: 'Nordwerk',
    origin: 'آلمان',
    oem: 'NW-20T-VGT-04',
    figure: 'turbo',
    summary:
      'مجموعه کامل توربوشارژر با هندسه متغیر، بالانس‌شده روی دستگاه شنک و آزمون جریان در تمام محدوده نقشه پیش از بسته‌بندی. همراه با وکیوم، واشرها و خط روغن ارسال می‌شود.',
    specs: [
      { label: 'کاربرد', value: '2.0 TDI EA288' },
      { label: 'نوع', value: 'VGT، خنک‌شونده با آب' },
      { label: 'فشار', value: 'تا 1.8 بار' },
      { label: 'وزن', value: '9.2 کیلوگرم' },
      { label: 'بالانس', value: 'باقی‌مانده کمتر از 0.4 g·mm' },
      { label: 'استاندارد', value: 'IATF 16949' },
      { label: 'گارانتی', value: '24 ماه' },
      { label: 'منشأ', value: 'باواریا، آلمان' },
    ],
    compatibility: [
      { model: 'فولکس‌واگن پاسات B8 2.0 TDI', years: '2014 – 2020', notes: 'موتورهای CUAA / DFCA' },
      { model: 'اشکودا سوپرب III', years: '2015 – 2023', notes: 'جایگزین مستقیم' },
      { model: 'آئودی A4 B9 2.0 TDI', years: '2015 – 2023', notes: 'نیازمند هم‌سازی نرم‌افزار' },
    ],
    features: [
      'وکیوم کالیبره‌شده مطابق برگه جریان',
      'کیت کامل واشر و خط روغن همراه',
      'برنامه بازگشت قطعه فرسوده برای حساب‌های ناوگان',
    ],
    stock: 'موجود · 9 عدد',
    leadTime: 'ارسال در 48 ساعت',
    featured: true,
  },
  {
    slug: 'timing-chain-kit-ea888',
    name: 'کیت زنجیر تایمینگ',
    subtitle: 'EA888 نسل 3 · کامل',
    category: 'engine',
    brand: 'Nordwerk',
    origin: 'آلمان',
    oem: 'NW-TCK-888-3',
    figure: 'chain',
    summary:
      'سیستم کامل تایمینگ: زنجیر، تسمه‌کش، ریل‌ها و چرخ‌دنده‌ها به‌صورت یک مجموعه هم‌تراز تا سطوح سایش با هم تعویض شوند. هر زنجیر پیش‌کشیده و تحت آزمون بار است.',
    specs: [
      { label: 'کاربرد', value: '1.8 / 2.0 TSI EA888 نسل 3' },
      { label: 'محتویات کیت', value: 'زنجیر، تسمه‌کش، 3 ریل، 2 چرخ‌دنده' },
      { label: 'نوع زنجیر', value: 'سیمپلکس، پیش‌کشیده' },
      { label: 'آزمون کشش', value: '18 kN' },
      { label: 'استاندارد', value: 'IATF 16949' },
      { label: 'گارانتی', value: '24 ماه' },
      { label: 'منشأ', value: 'باواریا، آلمان' },
    ],
    compatibility: [
      { model: 'گلف VII GTI', years: '2013 – 2020', notes: 'CHHB / DKFA' },
      { model: 'آئودی S3 8V', years: '2013 – 2020', notes: 'CJXC / DJHA' },
      { model: 'سئات لئون کوپرا 5F', years: '2014 – 2020', notes: 'CJXC' },
    ],
    features: [
      'سطوح سایش هم‌تراز به‌صورت یک مجموعه',
      'تسمه‌کش نسخه به‌روزشده همراه کیت',
      'کارت گشتاور پیچ‌ها به شش زبان',
    ],
    stock: 'موجود · 64 کیت',
    leadTime: 'ارسال در 24 ساعت',
  },
  {
    slug: 'coilover-suspension-kit-55',
    name: 'کیت کمک‌فنر مجتمع',
    subtitle: '55 میلی‌متر · تنظیم ارتفاع و میرایی',
    category: 'suspension',
    brand: 'Aurelio Meccanica',
    origin: 'ایتالیا',
    oem: 'AU-CS-55-RS',
    figure: 'coilover',
    summary:
      'مجموعه کویل‌اور جاده و پیست با میرایی مونوتیوب، نشیمن‌های فنر قابل تنظیم و منحنی‌های میرایی تأییدشده. وزن‌های گوشه و مقادیر هدف تنظیم هندسه همراه هر کیت ارائه می‌شود.',
    specs: [
      { label: 'بدنه', value: 'مونوتیوب 55 میلی‌متر، گالوانیزه' },
      { label: 'تنظیم', value: '16 پله بازگشت' },
      { label: 'نرخ فنر', value: '70 N/mm جلو / 55 N/mm عقب' },
      { label: 'دامنه کاهش ارتفاع', value: '25 – 70 میلی‌متر' },
      { label: 'وزن', value: '21.4 کیلوگرم (مجموعه)' },
      { label: 'استاندارد', value: 'گواهی قطعات TÜV' },
      { label: 'گارانتی', value: '24 ماه' },
      { label: 'منشأ', value: 'تورین، ایتالیا' },
    ],
    compatibility: [
      { model: 'بی‌ام‌و سری 3 G20', years: '2019 – اکنون', notes: 'به‌جز xDrive' },
      { model: 'بی‌ام‌و سری 4 G22', years: '2020 – اکنون', notes: 'به‌جز xDrive' },
      { model: 'تویوتا سوپرا A90', years: '2019 – اکنون', notes: 'نیازمند کیت آداپتور' },
    ],
    features: [
      'منحنی میرایی تأییدشده روی دینو برای هر محور',
      'نشیمن فنر آلومینیومی آنودایز',
      'قابل سرویس — میرایی‌ها در مجموعه بازسازی می‌شوند',
    ],
    stock: 'موجود · 12 مجموعه',
    leadTime: 'ارسال در 72 ساعت',
    featured: true,
  },
  {
    slug: 'forged-control-arm-set',
    name: 'مجموعه طبق فورج',
    subtitle: 'محور جلو · بوش‌های تقویت‌شده',
    category: 'suspension',
    brand: 'Aurelio Meccanica',
    origin: 'ایتالیا',
    oem: 'AU-CA-FRT-2',
    figure: 'controlarm',
    summary:
      'طبق‌های آلومینیومی فورج با بوش‌های تقویت‌شده برای ناوگان‌هایی با بار بیشتر. هندسه با نقاط اتصال اصلی تطبیق داده شده است — بدون نیاز به هیچ تغییری.',
    specs: [
      { label: 'متریال', value: 'آلومینیوم فورج 6082-T6' },
      { label: 'محتویات مجموعه', value: '2 طبق بالا، 2 طبق پایین' },
      { label: 'بوش', value: 'پلی‌یورتان 75 Shore A' },
      { label: 'کاهش وزن', value: '3.1 کیلوگرم در هر محور' },
      { label: 'استاندارد', value: 'گواهی قطعات TÜV' },
      { label: 'گارانتی', value: '36 ماه' },
      { label: 'منشأ', value: 'تورین، ایتالیا' },
    ],
    compatibility: [
      { model: 'مرسدس اسپرینتر 907', years: '2018 – اکنون', notes: 'همه فاصله محورها' },
      { model: 'فولکس‌واگن کرفتر II', years: '2017 – اکنون', notes: 'همه فاصله محورها' },
      { model: 'MAN TGE', years: '2017 – اکنون', notes: 'همه فاصله محورها' },
    ],
    features: [
      'نصب مستقیم، بدون نیاز به اصلاح هندسه',
      'محافظت ضدخوردگی با پوشش دو مرحله‌ای',
      'بوش‌ها به‌صورت جداگانه به‌عنوان قطعه سرویس',
    ],
    stock: 'موجود · 26 مجموعه',
    leadTime: 'ارسال در 48 ساعت',
  },
  {
    slug: 'common-rail-injector-set',
    name: 'مجموعه انژکتور کومن‌ریل',
    subtitle: 'مجموعه 4 عددی · هم‌تراز روی میز تست',
    category: 'electrical',
    brand: 'Valtronic',
    origin: 'ژاپن',
    oem: 'VT-CR-4-2200',
    figure: 'injector',
    summary:
      'چهار انژکتور کومن‌ریل با اختلاف دبی کمتر از یک درصد در کل محدوده کارکرد. هر واحد روی میز تست آزمون می‌شود و کد کالیبراسیون اختصاصی خود را دارد.',
    specs: [
      { label: 'تعداد', value: '4 انژکتور' },
      { label: 'اختلاف دبی', value: '≤ 1٪ در مجموعه' },
      { label: 'فشار ریل', value: 'تا 2,200 بار' },
      { label: 'پروتکل آزمون', value: 'تست کامل نقشه روی میز' },
      { label: 'استاندارد', value: 'IATF 16949' },
      { label: 'گارانتی', value: '24 ماه' },
      { label: 'منشأ', value: 'ناگویا، ژاپن' },
    ],
    compatibility: [
      { model: 'تویوتا هایلوکس 2.4 D-4D', years: '2015 – اکنون', notes: '1GD-FTV' },
      { model: 'تویوتا لندکروزر 2.8', years: '2015 – اکنون', notes: '1GD-FTV' },
      { model: 'هینو سری 300', years: '2016 – اکنون', notes: 'N04C' },
    ],
    features: [
      'کد کالیبراسیون اختصاصی برای هر انژکتور',
      'آب‌بندی و واشر مسی همراه',
      'تعویض قطعه فرسوده با اعتبار در بازگشت',
    ],
    stock: 'موجود · 21 مجموعه',
    leadTime: 'ارسال در 24 ساعت',
  },
  {
    slug: 'ecu-sensor-pack',
    name: 'پک سنسور ECU',
    subtitle: '8 کانال · کالیبراسیون اصلی',
    category: 'electrical',
    brand: 'Valtronic',
    origin: 'ژاپن',
    oem: 'VT-SP-8-OE',
    figure: 'sensor',
    summary:
      'پک سرویس هشت سنسوری که در عیب‌یابی بیشترین تعویض را دارند: MAP، MAF، میل‌لنگ، میل‌سوپاپ، ناک، مایع خنک‌کننده، هوای ورودی و اکسیژن. هر واحد مطابق منحنی خروجی اصلی کالیبره می‌شود.',
    specs: [
      { label: 'محتویات', value: '8 سنسور + گیره‌های سیم‌کشی' },
      { label: 'تلرانس خروجی', value: '± 1.5٪' },
      { label: 'اتصال', value: 'آب‌بندی‌شده سازگار با OEM' },
      { label: 'محدوده کارکرد', value: '-40 تا +150 درجه سلسیوس' },
      { label: 'استاندارد', value: 'IATF 16949' },
      { label: 'گارانتی', value: '24 ماه' },
      { label: 'منشأ', value: 'ناگویا، ژاپن' },
    ],
    compatibility: [
      { model: 'پلتفرم‌های VAG MQB', years: '2012 – اکنون', notes: 'بنزینی و دیزل' },
      { model: 'پلتفرم‌های تویوتا TNGA', years: '2015 – اکنون', notes: 'بنزینی و هیبریدی' },
      { model: 'هیوندای / کیا GDI', years: '2011 – اکنون', notes: 'بنزینی' },
    ],
    features: [
      'شماره سری اختصاصی برای ردیابی',
      'آب‌بندی کانکتور اصلی، بدون آداپتور',
      'قیمت پک کارگاهی از 5 عدد',
    ],
    stock: 'موجود · 88 پک',
    leadTime: 'ارسال در 24 ساعت',
  },
  {
    slug: 'aluminium-radiator-42',
    name: 'رادیاتور آلومینیومی',
    subtitle: 'هسته 42 میلی‌متر · بریزد',
    category: 'cooling',
    brand: 'Hansa Kinetik',
    origin: 'آلمان',
    oem: 'HK-RAD-42-AL',
    figure: 'radiator',
    summary:
      'رادیاتور تمام‌آلومینیومی بریزد با هسته 42 میلی‌متری برای خودروهایی که زیر بار پیوسته کار می‌کنند. هر واحد با فشار 2.5 بار آزمون فشار و پیش از بسته‌بندی آزمون جریان می‌شود.',
    specs: [
      { label: 'هسته', value: '42 میلی‌متر، دو ردیف بریزد' },
      { label: 'مخزن‌ها', value: 'آلومینیوم پرس‌شده' },
      { label: 'فشار آزمون', value: '2.5 بار' },
      { label: 'وزن', value: '8.6 کیلوگرم' },
      { label: 'حجم مایع خنک‌کننده', value: '6.4 لیتر' },
      { label: 'استاندارد', value: 'ECE R90' },
      { label: 'گارانتی', value: '36 ماه' },
      { label: 'منشأ', value: 'هامبورگ، آلمان' },
    ],
    compatibility: [
      { model: 'مرسدس اسپرینتر 906', years: '2006 – 2018', notes: 'همه موتورها' },
      { model: 'فولکس‌واگن کرفتر I', years: '2006 – 2016', notes: 'همه موتورها' },
      { model: 'ایویکو دیلی VI', years: '2011 – 2019', notes: 'براکت آداپتور همراه' },
    ],
    features: [
      'آزمون فشار و جریان برای هر واحد',
      'کانال‌های کناری تقویت‌شده برای لرزش',
      'نقاط نصب اصلی حفظ شده است',
    ],
    stock: 'موجود · 15 عدد',
    leadTime: 'ارسال در 48 ساعت',
  },
  {
    slug: 'bar-and-plate-intercooler',
    name: 'اینترکولر باراندپلیت',
    subtitle: '600 × 300 × 76 میلی‌متر',
    category: 'cooling',
    brand: 'Hansa Kinetik',
    origin: 'آلمان',
    oem: 'HK-IC-600-BP',
    figure: 'intercooler',
    summary:
      'کولر هوای شارژ باراندپلیت با هسته 76 میلی‌متری برای کاربردهای تیون‌شده و بار سنگین. مخزن‌های انتهایی آلومینیوم ریختگی با جوش TIG و آزمون فشار 4 بار تولید می‌شوند.',
    specs: [
      { label: 'ابعاد هسته', value: '600 × 300 × 76 میلی‌متر' },
      { label: 'ساختار', value: 'باراندپلیت، جوش TIG' },
      { label: 'آزمون فشار', value: '4 بار' },
      { label: 'افت فشار', value: 'کمتر از 0.12 بار در 400 اسب بخار' },
      { label: 'وزن', value: '11.2 کیلوگرم' },
      { label: 'گارانتی', value: '24 ماه' },
      { label: 'منشأ', value: 'هامبورگ، آلمان' },
    ],
    compatibility: [
      { model: 'عمومی · اتصال 2.5 اینچ', years: '—', notes: 'نیازمند ساخت پایه' },
      { model: 'بی‌ام‌و N55 / B58', years: '2010 – اکنون', notes: 'با کیت آداپتور HK-IC-AD' },
      { model: 'VAG EA888', years: '2008 – اکنون', notes: 'با کیت آداپتور HK-IC-VAG' },
    ],
    features: [
      'مخزن‌های ریختگی با گذر داخلی صاف',
      'آزمون 4 بار با برگه آزمون مستند',
      'کیت نصب اختیاری برای پلتفرم‌های رایج',
    ],
    stock: 'موجود · 11 عدد',
    leadTime: 'ارسال در 48 ساعت',
  },
  {
    slug: 'cv-axle-assembly',
    name: 'مجموعه پلوس (CV)',
    subtitle: 'جلو چپ / راست · بالانس‌شده',
    category: 'drivetrain',
    brand: 'Tsuchiya Precision',
    origin: 'ژاپن',
    oem: 'TP-CV-3300-F',
    figure: 'axle',
    summary:
      'مجموعه کامل پلوس با مفاصل عملیات حرارتی‌شده، گردگیرهای مقاوم به حرارت و شفت بالانس دینامیکی. آماده نصب و همراه با بست‌های نو ارسال می‌شود.',
    specs: [
      { label: 'شفت', value: 'قطر 33 میلی‌متر، سخت‌شده القایی' },
      { label: 'مفاصل', value: 'فولاد کروم عملیات حرارتی‌شده' },
      { label: 'جنس گردگیر', value: 'TPE مقاوم به حرارت' },
      { label: 'بالانس', value: 'باقی‌مانده کمتر از 8 g·cm' },
      { label: 'استاندارد', value: 'IATF 16949' },
      { label: 'گارانتی', value: '36 ماه یا 100,000 کیلومتر' },
      { label: 'منشأ', value: 'اوساکا، ژاپن' },
    ],
    compatibility: [
      { model: 'تویوتا هایلوکس VIII', years: '2015 – اکنون', notes: 'جلو، چهارچرخ محرک' },
      { model: 'تویوتا فورچونر', years: '2015 – اکنون', notes: 'جلو، چهارچرخ محرک' },
      { model: 'ایسوزو D-Max II', years: '2012 – 2020', notes: 'جلو، چهارچرخ محرک' },
    ],
    features: [
      'گریس و بست‌ها از پیش نصب‌شده',
      'بالانس دینامیکی در سرعت کارکرد',
      'ردیابی بچ از فورج تا مونتاژ',
    ],
    stock: 'موجود · 34 عدد',
    leadTime: 'ارسال در 24 ساعت',
  },
  {
    slug: 'dual-mass-flywheel',
    name: 'فلایویل دو جرمی',
    subtitle: 'همراه کیت کلاچ · بالانس‌شده',
    category: 'drivetrain',
    brand: 'Tsuchiya Precision',
    origin: 'ژاپن',
    oem: 'TP-DMF-240-K',
    figure: 'flywheel',
    summary:
      'فلایویل دو جرمی هم‌تراز با کیت کامل کلاچ و بالانس‌شده به‌صورت یک مجموعه، تا انتقال قدرت به‌عنوان یک واحد تأییدشده نصب شود. مناسب برنامه‌های اورهال ناوگان.',
    specs: [
      { label: 'قطر', value: '240 میلی‌متر' },
      { label: 'محتویات کیت', value: 'فلایویل، کلاچ، بلبرینگ رهاکن' },
      { label: 'بالانس', value: 'باقی‌مانده کمتر از 6 g·cm' },
      { label: 'ظرفیت گشتاور', value: '420 نیوتون‌متر' },
      { label: 'استاندارد', value: 'IATF 16949' },
      { label: 'گارانتی', value: '36 ماه' },
      { label: 'منشأ', value: 'اوساکا، ژاپن' },
    ],
    compatibility: [
      { model: 'مرسدس اسپرینتر 907', years: '2018 – اکنون', notes: 'دیزل 2.0 / 2.1' },
      { model: 'فولکس‌واگن کرفتر II', years: '2017 – اکنون', notes: '2.0 TDI' },
      { model: 'MAN TGE', years: '2017 – اکنون', notes: '2.0 TDI' },
    ],
    features: [
      'بالانس مجموعه به‌صورت یک واحد',
      'ابزار هم‌ترازی همراه',
      'اعتبار قطعه فرسوده در سفارش بعدی',
    ],
    stock: 'موجود · 19 کیت',
    leadTime: 'ارسال در 48 ساعت',
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)

export const featuredProducts = products.filter((p) => p.featured)

export const stats = [
  { value: '۱۳۵۳', label: 'سال آغاز فعالیت' },
  { value: '۴', label: 'شعبه در بازار تهران' },
  { value: '۴۰', label: 'نماینده فروش در کشور' },
  { value: '۲۰+', label: 'مدل خودروی تحت پوشش' },
]
