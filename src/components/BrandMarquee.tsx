import { useCatalog } from '../i18n/content'
import './brand-marquee.css'

/* The plates are 520px wide; the marquee only needs a light strip, so it uses
   the compact webp copies instead of the full-size logos. */
const markSrc = (logo: string) =>
  logo.endsWith('.svg') ? logo : logo.replace('/brand/', '/brand/marquee/').replace(/\.png$/, '.webp')

/* Faint drift of the brand marks behind a dark section: decorative only, so
   it is hidden from assistive tech and never takes pointer events. Each row
   holds two identical groups and the track slides exactly one group width, so
   the loop has no end and no seam. The rows run on CSS animations, which the
   browser keeps cycling forever; the stylesheet also pins the strip to LTR so
   the drift travels the same way on the RTL page. */
export default function BrandMarquee() {
  const { brands } = useCatalog()
  const marks = brands.filter((brand) => brand.logo).map((brand) => markSrc(brand.logo as string))

  if (!marks.length) return null

  return (
    <div className="brandmarquee" aria-hidden="true">
      {[0, 1].map((row) => (
        <div key={row} className={`brandmarquee__row brandmarquee__row--${row + 1}`}>
          <div className="brandmarquee__track">
            {[0, 1].map((copy) => (
              <div key={copy} className="brandmarquee__group">
                {marks.map((src) => (
                  <img key={src} src={src} alt="" />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
