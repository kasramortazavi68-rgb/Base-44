import { Link } from 'react-router-dom'
import { ArrowRight } from '../components/Icons'
import { usePageTitle } from '../lib/usePageTitle'
import './pages.css'

export default function NotFound() {
  usePageTitle('یافت نشد — واردات قطعات خودرو مریدیان')

  return (
    <section className="notfound">
      <div>
        <p className="mono">خطای 404</p>
        <h1>این صفحه از انبار خارج شده است.</h1>
        <p>
          مرجعی که دنبالش بودید منتشر نشده است. موجودی کامل ما بیش از 12,000 قطعه
          است — از کاتالوگ شروع کنید یا شماره قطعه را برای ما بفرستید.
        </p>
        <Link to="/catalog" className="btn btn--solid">
          بازگشت به کاتالوگ
          <ArrowRight />
        </Link>
      </div>
    </section>
  )
}
