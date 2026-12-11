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

export function localizeCategory(category: Category, locale: Locale): Category {
  if (locale !== 'zh') return category
  const zh = zhCategories[category.slug]
  return zh ? { ...category, ...zh } : category
}

export function localizeProduct(product: Product, locale: Locale): Product {
  if (locale !== 'zh') return product
  const zh = zhProducts[product.slug]
  return zh ? { ...product, ...zh } : product
}

export function localizeBrand(brand: Brand, locale: Locale): Brand {
  if (locale !== 'zh') return brand
  const zh = zhBrands[brand.name]
  return zh ? { ...brand, ...zh } : brand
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
      company: locale === 'zh' ? zhCompany : company,
      branches: locale === 'zh' ? zhBranches : branches,
      coverage: locale === 'zh' ? zhCoverage : coverage,
    }),
    [locale],
  )
}
