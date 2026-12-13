import { useMemo } from 'react'
import { brands, categories, products } from '../data/products'
import type { Brand, Category, Product } from '../data/products'
import { branches, company, coverage } from '../data/site'
import { useLocale, type Locale } from './locale'
import {
  zhBrands,
  zhBranches,
  zhCategories,
  zhCompany,
  zhCoverage,
  zhProducts,
} from './content.zh'
import { enBrands, enBranches, enCategories, enCompany, enCoverage, enProducts } from './content.en'
import { batchProductsZh } from './batch3.zh'
import { batchProductsEn } from './batch3.en'
import { batch4ProductsZh } from './batch4.zh'
import { batch4ProductsEn } from './batch4.en'

type CategoryText = Partial<Pick<Category, 'name' | 'short' | 'tagline' | 'description'>>
type ProductText = Partial<
  Pick<
    Product,
    'name' | 'subtitle' | 'origin' | 'summary' | 'specs' | 'compatibility' | 'features' | 'stock' | 'leadTime'
  >
>
type BrandText = Partial<Pick<Brand, 'country' | 'focus' | 'note'>>

const categoryText: Record<string, Record<string, CategoryText>> = { zh: zhCategories, en: enCategories }
const productText: Record<string, Record<string, ProductText>> = {
  zh: { ...zhProducts, ...batchProductsZh, ...batch4ProductsZh },
  en: { ...enProducts, ...batchProductsEn, ...batch4ProductsEn },
}
const brandText: Record<string, Record<string, BrandText>> = { zh: zhBrands, en: enBrands }

export function localizeCategory(category: Category, locale: Locale): Category {
  const translated = categoryText[locale]?.[category.slug]
  return translated ? { ...category, ...translated } : category
}

export function localizeProduct(product: Product, locale: Locale): Product {
  const translated = productText[locale]?.[product.slug]
  return translated ? { ...product, ...translated } : product
}

export function localizeBrand(brand: Brand, locale: Locale): Brand {
  const translated = brandText[locale]?.[brand.name]
  return translated ? { ...brand, ...translated } : brand
}

export function useCatalog() {
  const { locale } = useLocale()

  return useMemo(() => {
    const localizedProducts = products.map((product) => localizeProduct(product, locale))
    const localizedCategories = categories.map((category) => localizeCategory(category, locale))

    return {
      products: localizedProducts,
      categories: localizedCategories,
      brands: brands.map((brand) => localizeBrand(brand, locale)),
      featured: localizedProducts.filter((product) => product.featured),
      getProduct: (slug: string) => localizedProducts.find((product) => product.slug === slug),
      getCategory: (slug: string) => localizedCategories.find((category) => category.slug === slug),
    }
  }, [locale])
}

export function useSite() {
  const { locale } = useLocale()

  return useMemo(
    () => ({
      company: locale === 'zh' ? zhCompany : locale === 'en' ? enCompany : company,
      branches: locale === 'zh' ? zhBranches : locale === 'en' ? enBranches : branches,
      coverage: locale === 'zh' ? zhCoverage : locale === 'en' ? enCoverage : coverage,
    }),
    [locale],
  )
}
