import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import QuoteForm from '../components/QuoteForm'
import { Mail, Pin } from '../components/Icons'
import { company } from '../data/site'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function Contact() {
  usePageTitle('تماس — واردات قطعات خودرو مریدیان')
  const [params] = useSearchParams()
  const product = params.get('product') ?? undefined

  return (
    <>
      <PageHero
        eyebrow="میز تأمین"
        title={
          <>
            بگویید
            <br />
            چه لازم دارید.
          </>
        }
        lead="شماره قطعه، VIN یا شرح خرابی را بفرستید. کارشناس ما با تطابق، موجودی و هزینه ارسال پاسخ می‌دهد — معمولاً در یک روز کاری."
        meta={[
          { label: 'ساعت کاری', value: 'شنبه تا چهارشنبه · 9 تا 18' },
          { label: 'خط فوری', value: '24/7 برای حساب‌ها' },
          { label: 'پاسخ', value: 'در یک روز کاری' },
        ]}
      />

      <section className="contact">
        <div className="container contact__grid">
          <QuoteForm product={product} />

          <aside className="contact__aside">
            <div className="contact__block">
              <h3>خط مستقیم</h3>
              <a href={company.phoneHref} dir="ltr">
                {company.phone}
              </a>
              <span className="mono">شنبه تا چهارشنبه · 9:00 – 18:00</span>
            </div>

            <div className="contact__block">
              <h3>ایمیل</h3>
              <a href={`mailto:${company.email}`} dir="ltr">
                {company.email}
              </a>
              <span className="mono">VIN یا شماره قطعه را پیوست کنید</span>
            </div>

            <div className="contact__block">
              <h3>دفتر مرکزی</h3>
              <p>
                <Pin size={14} />
                <span>{company.address}</span>
              </p>
              <span className="mono">بازدید با هماهنگی قبلی</span>
            </div>

            <div className="contact__block">
              <h3>حساب‌های فعال</h3>
              <p>
                برای درخواست‌های فوری VOR از خط مستقیم کارشناس اختصاصی خود استفاده
                کنید. خارج از ساعت کاری، خط حساب‌ها 24 ساعته پاسخگو است.
              </p>
              <a href={`mailto:${company.email}`} className="contact__link">
                <Mail size={14} />
                <span>درخواست دسترسی به حساب</span>
              </a>
            </div>

            <div className="contact__block">
              <h3>اطلاعات شرکت</h3>
              <p>{company.legal}</p>
              <span className="mono">شناسه ملی 1400 44 22 906 · شماره ثبت 118 442</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
