export const sectionIds = Object.freeze([
  'announcement',
  'site-header',
  'hero',
  'about',
  'purpose',
  'brand-ticker',
  'products',
  'testimonials',
  'featured-product',
  'faq',
  'site-footer',
])

export const internalTargets = Object.freeze({
  home: { key: 'home', targetId: 'top', href: '#top', pendingIds: ['P-010', 'P-013'] },
  about: { key: 'about', targetId: 'about', href: '#about', pendingIds: ['P-010', 'P-032'] },
  whyUs: { key: 'whyUs', targetId: 'purpose', href: '#purpose', pendingIds: ['P-010'] },
  values: { key: 'values', targetId: 'values', href: '#values', pendingIds: ['P-010'] },
  faq: { key: 'faq', targetId: 'faq', href: '#faq', pendingIds: ['P-010'] },
  products: { key: 'products', targetId: 'products', href: '#products', pendingIds: ['P-010'] },
})

export const primaryNavigation = Object.freeze([
  { id: 'nav-about', labelRecordId: 'C-NAV-001', targetKey: 'about', placement: 'left' },
  { id: 'nav-why-us', labelRecordId: 'C-NAV-002', targetKey: 'whyUs', placement: 'left' },
  { id: 'nav-values', labelRecordId: 'C-NAV-003', targetKey: 'values', placement: 'left' },
  { id: 'nav-faq', labelRecordId: 'C-NAV-005', targetKey: 'faq', placement: 'right' },
  { id: 'nav-products', labelRecordId: 'C-NAV-006', targetKey: 'products', placement: 'right' },
  { id: 'nav-order', labelRecordId: 'C-NAV-007', targetKey: 'order', placement: 'right', external: true },
])

export const footerNavigation = Object.freeze([
  { id: 'footer-home', labelRecordId: 'C-FOOTER-003', targetKey: 'home' },
  { id: 'footer-about', labelRecordId: 'C-FOOTER-004', targetKey: 'about' },
  { id: 'footer-why-us', labelRecordId: 'C-FOOTER-005', targetKey: 'whyUs' },
  { id: 'footer-values', labelRecordId: 'C-FOOTER-006', targetKey: 'values' },
  { id: 'footer-faq', labelRecordId: 'C-FOOTER-007', targetKey: 'faq' },
  { id: 'footer-products', labelRecordId: 'C-FOOTER-008', targetKey: 'products' },
  { id: 'footer-order', labelRecordId: 'C-FOOTER-009', targetKey: 'order', external: true },
])
