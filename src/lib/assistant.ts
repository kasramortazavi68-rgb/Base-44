import type { Brand, Category, Product } from '../data/products'
import type { Locale } from '../i18n/locale'

export type AnswerLink = { label: string; to: string }
export type Answer = { text: string; links: AnswerLink[] }

type Company = { phone: string; email: string; address: string; hours: string }
type ServiceItem = { title: string; text: string }

export type AssistantContext = {
  locale: Locale
  company: Company
  branches: { name: string; address: string }[]
  coverage: string[]
  products: Product[]
  categories: Category[]
  brands: Brand[]
  services: { items: ServiceItem[]; process: ServiceItem[] }
}

/* Panel wording for the assistant. Kept next to the answers so the feature
   carries its own copy in all three languages. */
export const assistantCopy: Record<
  Locale,
  {
    aria: string
    label: string
    hint: string
    title: string
    eyebrow: string
    close: string
    placeholder: string
    send: string
    greeting: string
    chips: string[]
  }
> = {
  fa: {
    aria: 'دستیار طزری — پرسش و پاسخ',
    label: 'بپرس',
    hint: 'دستیار هوشمند',
    title: 'دستیار طزری',
    eyebrow: 'پرسش و پاسخ',
    close: 'بستن دستیار',
    placeholder: 'سوالت را بنویس…',
    send: 'ارسال',
    greeting:
      'سلام. هر سؤالی درباره قطعات، برندها، فرایند سفارش، ارسال، گارانتی و تماس داری بپرس؛ از داده‌های همین سایت پاسخ می‌دهم.',
    chips: ['فرایند سفارش', 'گارانتی و اصالت', 'زمان ارسال', 'برندها'],
  },
  zh: {
    aria: 'Tazari 助手 — 问答',
    label: '提问',
    hint: '智能助手',
    title: 'Tazari 助手',
    eyebrow: '问答',
    close: '关闭助手',
    placeholder: '写下你的问题…',
    send: '发送',
    greeting: '你好。关于零件、品牌、下单流程、发货、保修或联系方式，随时问我；我根据本站的数据回答。',
    chips: ['下单流程', '保修与正品', '发货时间', '品牌'],
  },
  en: {
    aria: 'Tazari assistant — ask a question',
    label: 'Ask',
    hint: 'Smart assistant',
    title: 'Tazari assistant',
    eyebrow: 'Ask & answer',
    close: 'Close assistant',
    placeholder: 'Type your question…',
    send: 'Send',
    greeting:
      'Hello. Ask me about parts, brands, the ordering process, shipping, warranty or contact details — I answer from this site’s own data.',
    chips: ['Ordering process', 'Warranty & origin', 'Shipping time', 'Brands'],
  },
}

const keywords = {
  contact: ['تماس', 'تلفن', 'شماره', 'ادرس', 'آدرس', 'دفتر', 'ساعت کاری', 'phone', 'call', 'address', 'contact', 'hours', '电话', '地址', '联系', '号码', '营业'],
  shipping: ['ارسال', 'حمل', 'تحویل', 'باربری', 'پست', 'چند روز', 'زمان ارسال', 'ship', 'delivery', 'deliver', 'freight', 'lead time', '发货', '运输', '物流', '送货'],
  price: ['قیمت', 'استعلام', 'هزینه', 'تخفیف', 'price', 'cost', 'quote', 'inquiry', 'discount', '价格', '报价', '询价', '多少钱'],
  warranty: ['گارانتی', 'ضمانت', 'اصالت', 'اورجینال', 'warranty', 'guarantee', 'genuine', 'original', '保修', '质保', '正品', '原厂'],
  wholesale: ['عمده', 'توزیع', 'نمایندگی', 'حداقل سفارش', 'moq', 'wholesale', 'distributor', 'bulk', '批发', '代理', '起订'],
  process: ['فرایند', 'فرآیند', 'مراحل', 'سفارش', 'واردات', 'چطور', 'چگونه', 'process', 'order', 'import', 'how', '流程', '下单', '进口', '怎么'],
  brands: ['برند', 'brand', '品牌'],
  categories: ['دسته', 'گروه', 'categor', '分类', '类别'],
  catalog: ['کاتالوگ', 'محصول', 'قطعه', 'catalog', 'product', 'part', '零件', '产品', '目录'],
  greeting: ['سلام', 'درود', 'hi', 'hello', 'hey', '你好', '您好'],
  thanks: ['ممنون', 'مرسی', 'سپاس', 'thanks', 'thank', '谢谢'],
}

const norm = (value: string) =>
  value
    .toLowerCase()
    .replace(/\u200c/g, ' ')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/* Answers are built only from what the site itself holds: the catalogue, the
   brand list, the company details and the service/process copy. */
export function answer(question: string, ctx: AssistantContext): Answer {
  const text = norm(question)
  const hit = (list: string[]) => list.some((key) => text.includes(key))
  const L = (fa: string, zh: string, en: string) =>
    ctx.locale === 'zh' ? zh : ctx.locale === 'en' ? en : fa
  const link = (fa: string, zh: string, en: string, to: string) => ({ label: L(fa, zh, en), to })

  const catalogLink = link('مشاهده کاتالوگ', '产品目录', 'Browse the catalog', '/catalog')
  const contactLink = link('تماس با میز تأمین', '联系采购台', 'Contact the supply desk', '/contact')
  const brandsLink = link('همه برندها', '全部品牌', 'All brands', '/brands')
  const servicesLink = link('صفحه خدمات', '服务页', 'Services', '/services')

  if (hit(keywords.contact)) {
    return {
      text: L(
        `تلفن: ${ctx.company.phone}\nایمیل: ${ctx.company.email}\nنشانی: ${ctx.company.address}\nساعت کاری: ${ctx.company.hours}\n${ctx.branches.length} شعبه در بازار تهران فعال است.`,
        `电话：${ctx.company.phone}\n邮箱：${ctx.company.email}\n地址：${ctx.company.address}\n营业时间：${ctx.company.hours}\n我们在德黑兰市场有 ${ctx.branches.length} 家门店。`,
        `Phone: ${ctx.company.phone}\nEmail: ${ctx.company.email}\nAddress: ${ctx.company.address}\nHours: ${ctx.company.hours}\n${ctx.branches.length} branches operate in the Tehran market.`,
      ),
      links: [contactLink, servicesLink],
    }
  }

  if (hit(keywords.shipping)) {
    return {
      text: L(
        'ارسال به سراسر ایران از انبار تهران انجام می‌شود و زمان تأمین هر قطعه در صفحه همان محصول نوشته شده است. برای زمان دقیق، استعلام بفرستید تا کارشناس میز تأمین پاسخ دهد.',
        '我们从德黑兰仓库向伊朗全国发货，每个零件的供货时间写在该产品页面上。需要准确时间请提交询价，采购台会回复你。',
        'We ship from the Tehran warehouse across Iran, and each product page states its own lead time. Send an inquiry for an exact date and the supply desk will confirm it.',
      ),
      links: [catalogLink, contactLink],
    }
  }

  if (hit(keywords.price)) {
    return {
      text: L(
        'قیمت‌ها بر اساس استعلام اعلام می‌شود؛ فرم استعلام را پر کنید تا کارشناس، قیمت و زمان تأمین همان قطعه را برایتان بفرستد.',
        '价格按询价确定：填写询价表单，采购专员会把价格和供货时间发给你。',
        'Prices are quoted per inquiry — send the inquiry form and a specialist replies with the price and lead time for that part.',
      ),
      links: [contactLink, catalogLink],
    }
  }

  if (hit(keywords.warranty)) {
    return {
      text: L(
        'همه قطعات با ضمانت اصالت و گارانتی تأمین‌کننده عرضه می‌شوند و منشأ هر قلم قابل ردیابی است. جزئیات در صفحه خدمات آمده است.',
        '所有零件都带正品保证与供应商保修，每件的来源可追溯。详情见服务页。',
        'Every part comes with an origin guarantee and the supplier’s warranty, and each item’s source is traceable. Details are on the services page.',
      ),
      links: [servicesLink, contactLink],
    }
  }

  if (hit(keywords.wholesale)) {
    return {
      text: L(
        `فروش عمده برای تعمیرگاه‌ها، توزیع‌کنندگان و خریداران عمده انجام می‌شود. خودروهای تحت پوشش: ${ctx.coverage.join('، ')}.`,
        `我们面向修理厂、经销商和批量采购商供货。覆盖车型：${ctx.coverage.join('、')}。`,
        `We supply workshops, distributors and bulk buyers. Covered vehicles: ${ctx.coverage.join(', ')}.`,
      ),
      links: [contactLink, brandsLink],
    }
  }

  if (hit(keywords.process)) {
    const steps = ctx.services.process
      .map((step, index) => `${index + 1}) ${step.title} — ${step.text}`)
      .join('\n')
    return {
      text: L(
        `فرایند کار در ${ctx.services.process.length} مرحله:\n${steps}`,
        `合作流程共 ${ctx.services.process.length} 步：\n${steps}`,
        `The process runs in ${ctx.services.process.length} steps:\n${steps}`,
      ),
      links: [contactLink, servicesLink],
    }
  }

  if (hit(keywords.brands)) {
    const names = ctx.brands.slice(0, 8).map((brand) => brand.name)
    const rest = ctx.brands.length - names.length
    return {
      text: L(
        `در حال حاضر ${ctx.brands.length} برند تأمین می‌کنیم: ${names.join('، ')}${rest > 0 ? ` و ${rest} برند دیگر` : ''}.`,
        `我们目前供应 ${ctx.brands.length} 个品牌：${names.join('、')}${rest > 0 ? ` 等 ${rest} 个` : ''}。`,
        `We currently supply ${ctx.brands.length} brands: ${names.join(', ')}${rest > 0 ? ` and ${rest} more` : ''}.`,
      ),
      links: [brandsLink],
    }
  }

  if (hit(keywords.categories)) {
    const list = ctx.categories.map((category) => `${category.name} (${category.count})`).join(' · ')
    return {
      text: L(
        `${ctx.categories.length} دسته اصلی داریم: ${list}`,
        `我们有 ${ctx.categories.length} 个主要分类：${list}`,
        `We carry ${ctx.categories.length} main categories: ${list}`,
      ),
      links: [link('دسته‌بندی‌ها', '分类', 'Categories', '/catalog#categories'), catalogLink],
    }
  }

  /* Catalogue lookup: score products by the words in the question. */
  const tokens = text.split(' ').filter((token) => token.length > 2)
  if (tokens.length) {
    const scored = ctx.products
      .map((product) => {
        const hay = norm(
          [product.name, product.subtitle, product.category, product.brand, ...product.features].join(' '),
        )
        const score = tokens.reduce((total, token) => total + (hay.includes(token) ? 1 : 0), 0)
        return { product, score }
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)

    if (scored.length) {
      return {
        text: L(
          `${scored.length} قطعه مرتبط پیدا شد:`,
          `找到 ${scored.length} 个相关零件：`,
          `${scored.length} matching parts found:`,
        ),
        links: scored.map(({ product }) => ({ label: product.name, to: `/catalog/${product.slug}` })),
      }
    }
  }

  if (hit(keywords.catalog)) {
    return {
      text: L(
        'کاتالوگ، قطعات را با دسته، برند و خودروی سازگار نشان می‌دهد؛ اگر اسم قطعه را بنویسید، همان را برایتان پیدا می‌کنم.',
        '产品目录按分类、品牌和适配车型展示；告诉我零件名称，我可以直接帮你找。',
        'The catalog is organised by category, brand and compatible vehicle — tell me a part name and I will look it up.',
      ),
      links: [catalogLink, contactLink],
    }
  }

  if (hit(keywords.greeting)) {
    return { text: assistantCopy[ctx.locale].greeting, links: [catalogLink, contactLink] }
  }

  if (hit(keywords.thanks)) {
    return {
      text: L('خواهش می‌کنم. سؤال دیگری بود در خدمتم.', '不客气，随时再问。', 'You are welcome — ask again any time.'),
      links: [],
    }
  }

  return {
    text: L(
      'برای این سؤال پاسخ آماده‌ای در داده‌های سایت ندارم. می‌توانید کاتالوگ را ببینید یا با میز تأمین تماس بگیرید تا دقیق راهنمایی‌تان کنند.',
      '本站数据里没有这个问题的现成答案。可以查看产品目录，或联系采购台获得准确答复。',
      'I do not have a ready answer for that in the site data. Browse the catalog, or contact the supply desk for an exact answer.',
    ),
    links: [catalogLink, contactLink],
  }
}
