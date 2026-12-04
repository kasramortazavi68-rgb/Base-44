import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { ArrowRight } from '../components/Icons'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

const services = [
  {
    title: 'واردات و ترخیص گمرکی',
    text: 'انبار گمرکی، تعیین تعرفه و بهینه‌سازی عوارض، همه درون‌سازمانی و در کریدورهای اروپا، خلیج فارس و آسیای شرقی.',
  },
  {
    title: 'تأمین قطعات اصلی',
    text: 'رابطه مستقیم با کارخانه‌ها، به‌همراه گزینه‌های معادل با مستندات هم‌ارزی — نه حدس و گمان.',
  },
  {
    title: 'تأیید تطابق با VIN',
    text: 'هر سفارش پیش از ارسال با اطلاعات ساخت خودرو بررسی می‌شود — نرخ مرجوعی ناشی از عدم تطابق زیر یک درصد است.',
  },
  {
    title: 'تجمیع و کیت‌سازی',
    text: 'سفارش‌های چندتأمین‌کننده‌ای در قالب کیت‌های زمان‌بندی‌شده: یک محموله، یک فاکتور، یک اظهار گمرکی.',
  },
  {
    title: 'تأمین عمده',
    text: 'برنامه‌های انبارش، موجودی بافر و قراردادهای سالانه قیمت برای توزیع‌کنندگان و شبکه‌های سرویس چندشعبه‌ای.',
  },
  {
    title: 'گارانتی و مرجوعی',
    text: 'رسیدگی به ادعاها با سازنده اصلی از طریق یک نقطه تماس واحد، با نتیجه مستند و پیگیری‌شده.',
  },
]

const process = [
  { title: 'درخواست', text: 'شماره قطعه، VIN یا شرح خرابی. یک پیام برای شروع کافی است.' },
  { title: 'تأمین و تأیید', text: 'موجودی در کارخانه تأیید، تطابق بررسی و مستندات آماده می‌شود.' },
  { title: 'تجمیع', text: 'کالا از نزدیک‌ترین هاب مسیر می‌شود و مطابق برنامه تحویل بسته‌بندی می‌گردد.' },
  { title: 'تحویل', text: 'ترخیص و ارسال همراه با رهگیری، برگه آزمون و گواهی‌ها.' },
]

export default function Services() {
  usePageTitle('خدمات — واردات قطعات خودرو مریدیان')

  return (
    <>
      <PageHero
        eyebrow="خدمات"
        title={
          <>
            از درِ کارخانه
            <br />
            تا کف کارگاه.
          </>
        }
        lead="تأمین، انطباق، حمل و گارانتی به‌صورت یک عملیات واحد — با یک کارشناس مشخص که پاسخگوی حساب شماست."
        meta={[
          { label: 'پاسخ‌گویی', value: 'در یک روز کاری' },
          { label: 'کریدورها', value: 'اروپا · خلیج فارس · آسیا' },
          { label: 'ادعاها', value: 'رسیدگی درون‌سازمانی' },
        ]}
      />

      <section className="services">
        <div className="container">
          <div className="svc-list">
            {services.map((service, index) => (
              <Reveal key={service.title} className="svc" delay={index * 50}>
                <span className="svc__num mono">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">فرآیند کار</p>
              <h2 className="title">چهار قدم، بدون غافلگیری.</h2>
            </div>
            <Link to="/contact" className="text-link">
              شروع درخواست
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="process">
            {process.map((step, index) => (
              <Reveal key={step.title} className="process__step" delay={index * 70}>
                <span className="mono">قدم 0{index + 1}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
