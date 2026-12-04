import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/Icons'
import { stats } from '../data/products'
import { images } from '../data/images'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

const principles = [
  {
    title: 'پیش از فهرست شدن، تأیید می‌شود',
    text: 'هر تأمین‌کننده پیش از ورود حتی یک مرجع به کاتالوگ، بازرسی کارخانه، بررسی استانداردها و آزمون نمونه اول را می‌گذراند.',
  },
  {
    title: 'مستند، نه ادعا',
    text: 'شماره بچ، گواهی متریال و برگه آزمون همراه کالا می‌آید. قطعه‌ای که قابل ردیابی نباشد ارسال نمی‌شود.',
  },
  {
    title: 'یک میز پاسخگو',
    text: 'تأمین، حمل، ترخیص و گارانتی زیر یک تیم است — تا هیچ‌کس مجبور نباشد تأخیر را برای سه تأمین‌کننده مختلف توضیح دهد.',
  },
]

const timeline = [
  { year: '2004', title: 'تأسیس در تهران', text: 'دو مهندس تأمین، یک انبار گمرکی و یک تأمین‌کننده اروپایی.' },
  { year: '2009', title: 'نخستین کریدور آسیای شرقی', text: 'رابطه مستقیم با سازندگان ژاپنی و کره‌ای برقرار شد.' },
  { year: '2014', title: 'هاب تجمیع دبی', text: 'هاب دوم برای کوتاه‌کردن زمان تحویل در خلیج فارس و شرق آفریقا.' },
  { year: '2019', title: 'برنامه تعمیرگاه‌ها', text: 'تطابق تأییدشده با VIN و اقلام مصرفی روز بعد برای شبکه‌های سرویس مستقل.' },
  { year: '2024', title: 'دفتر تأمین شانگهای', text: 'بازرسی و آزمون نمونه اول در مبدأ، پیش از بارگیری.' },
]

export default function About() {
  usePageTitle('درباره ما — واردات قطعات خودرو مریدیان')

  return (
    <>
      <PageHero
        eyebrow="درباره مریدیان"
        title={
          <>
            واردات،
            <br />
            یک تخصص.
          </>
        }
        lead="از سال 2004 یک خانه تأمین را حول یک ایده ساخته‌ایم: یک قطعه فقط به اندازه مستندات و برنامه زمانی پشت آن ارزش دارد."
        meta={[
          { label: 'تأسیس', value: 'تهران، 2004' },
          { label: 'تیم', value: '64 متخصص' },
          { label: 'هاب‌ها', value: 'تهران · دبی · شانگهای' },
        ]}
      />

      <section className="about">
        <div className="container">
          <div className="about-intro">
            <Reveal>
              <div className="about-body">
                <p>
                  مریدیان کار خود را با یک میز تأمین دو نفره آغاز کرد که تعمیرگاه‌های
                  تهران را با قطعات ترمز و فیلتراسیون تأمین می‌کرد. مشکل هرگز پیدا
                  کردن قطعه نبود — اعتماد به آن بود. گواهی‌ها کپی می‌شدند، بچ‌ها با
                  هم مخلوط می‌شدند و زمان تحویل وعده‌ای بود که کسی نمی‌توانست
                  بررسی‌اش کند.
                </p>
                <p>
                  دو دهه بعد، مدل تغییر نکرده، فقط مقیاس بزرگ‌تر شده است. ما کارخانه‌ها
                  را بازرسی می‌کنیم، پرونده استانداردها را تأیید می‌کنیم و محموله‌ها را
                  در هاب‌های خودمان تجمیع می‌کنیم. آنچه به کف کارگاه می‌رسد قطعه‌ای است
                  با تاریخچه مستند و برنامه‌ای که سر وقت می‌رسد.
                </p>
                <p>
                  امروز ناوگان‌ها، شبکه‌های سرویس و توزیع‌کنندگان را در 38 کشور تأمین
                  می‌کنیم — از یک درخواست فوری VOR تا برنامه‌های سالانه اورهال.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <img src={images.about} alt="قطعات خودرو در نور استودیویی" loading="lazy" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-band__grid">
          {stats.map((item) => (
            <div key={item.label} className="stats-band__item">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">روش کار ما</p>
          <h2 className="title" style={{ marginTop: '1rem', maxWidth: '22ch' }}>
            سه اصل، بدون استثنا.
          </h2>
          <div className="principles">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} className="principle" delay={index * 80}>
                <span className="mono">0{index + 1}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </Reveal>
            ))}
          </div>

          <ul className="timeline">
            {timeline.map((entry, index) => (
              <Reveal as="li" key={entry.year} delay={index * 50}>
                <span className="mono">{entry.year}</span>
                <div>
                  <strong>{entry.title}</strong>
                  <span>{entry.text}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          <div style={{ marginTop: 'clamp(2rem, 4vw, 3rem)' }}>
            <Link to="/contact" className="btn btn--dark">
              همکاری با میز تأمین
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
