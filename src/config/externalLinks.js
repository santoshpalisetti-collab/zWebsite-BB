const unresolvedDestination = (key, pendingIds) => Object.freeze({
  key,
  href: null,
  enabled: false,
  openMode: 'same-tab',
  pendingIds,
})

export const externalLinks = Object.freeze({
  order: unresolvedDestination('order', ['P-009']),
  announcement: unresolvedDestination('announcement', ['P-027']),
  whatsappCommunity: unresolvedDestination('whatsappCommunity', ['P-011']),
  socialPrimary: unresolvedDestination('socialPrimary', ['P-012']),
  socialInstagram: unresolvedDestination('socialInstagram', ['P-012', 'P-034']),
  socialFacebook: unresolvedDestination('socialFacebook', ['P-012', 'P-034']),
  email: unresolvedDestination('email', ['P-013']),
  phone: unresolvedDestination('phone', ['P-013']),
})

export const orderDestination = externalLinks.order
