import { assetRegistry } from '../../config/assetRegistry'

export const assetFor = (key) => {
  const entry = assetRegistry?.[key]
  return entry?.url ?? entry?.path ?? entry?.file ?? entry?.src ?? null
}
