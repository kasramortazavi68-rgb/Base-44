/* Loads that are still on the water, at customs or just landed. Quantities and
   arrival months are the desk's working estimates, edited here as shipments
   move; the page groups them by status. */
export type IncomingStatus = 'production' | 'transit' | 'customs' | 'arrived'

export type Incoming = {
  product: string
  brand: string
  category: string
  qty: string
  eta: string
  status: IncomingStatus
}

export const incomingStatusOrder: IncomingStatus[] = ['transit', 'customs', 'production', 'arrived']

export const incoming: Incoming[] = [
  { product: 'لنت ترمز جلو', brand: 'VERTEX PART', category: 'braking', qty: '۱۲۰ ست', eta: 'دی ۱۴۰۴', status: 'transit' },
  { product: 'سیبک طبق پایین کاپرا', brand: '555', category: 'suspension', qty: '۴۰۰ عدد', eta: 'دی ۱۴۰۴', status: 'transit' },
  { product: 'دنده میل سوپاپ', brand: 'متفرقه', category: 'engine', qty: '۷۰ عدد', eta: 'دی ۱۴۰۴', status: 'transit' },
  { product: 'کامپیوتر شیشه بالابر', brand: 'CHERY', category: 'electrical', qty: '۲۰۰ عدد', eta: 'آذر ۱۴۰۴', status: 'customs' },
  { product: 'دلکو پیکاپ', brand: 'متفرقه', category: 'engine', qty: '۸۰ عدد', eta: 'آذر ۱۴۰۴', status: 'customs' },
  { product: 'تسمه سه‌تیکه باندو', brand: 'BANDO', category: 'engine', qty: '۳۰۰ عدد', eta: 'بهمن ۱۴۰۴', status: 'production' },
  { product: 'اویل پمپ', brand: 'متفرقه', category: 'engine', qty: '۱۵۰ عدد', eta: 'بهمن ۱۴۰۴', status: 'production' },
  { product: 'فن کامل مزدا ۳', brand: 'TAIWAN', category: 'cooling', qty: '۱۲۰ عدد', eta: 'بهمن ۱۴۰۴', status: 'production' },
  { product: 'چراغ جلو والئو', brand: 'VALEO', category: 'electrical', qty: '۶۰ عدد', eta: 'رسیده', status: 'arrived' },
  { product: 'پمپ کلاچ', brand: 'متفرقه', category: 'drivetrain', qty: '۹۰ عدد', eta: 'رسیده', status: 'arrived' },
]
