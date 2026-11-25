/** Fictitious, executable fixtures for the talk. */
export const productLines = [
  { productId: 'book-1' },
  { productId: 'tea-2' },
]

export const restrictions = {
  productIds: ['tea-2', 'medicine-3'],
}

export function hasIntersectionWithIncludes(lines, productIds) {
  return lines.some((line) => productIds.includes(line.productId))
}

export function hasIntersectionWithSet(lines, productIds) {
  const ids = new Set(productIds)
  return lines.some((line) => ids.has(line.productId))
}

/** A deliberately small model of the contract shown in the deck. */
export function evaluateShippingPolicy({ productIds, restrictedProductIds, policyAvailable }) {
  if (!policyAvailable) {
    return { status: 'undetermined', reason: 'policy-unavailable' }
  }

  const restricted = new Set(restrictedProductIds)
  const blockedProductIds = productIds.filter((id) => restricted.has(id))

  return blockedProductIds.length > 0
    ? { status: 'blocked', productIds: blockedProductIds }
    : { status: 'allowed' }
}
