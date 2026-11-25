import test from 'node:test'
import assert from 'node:assert/strict'
import {
  evaluateShippingPolicy,
  hasIntersectionWithIncludes,
  hasIntersectionWithSet,
  productLines,
  restrictions,
} from '../examples/policy.mjs'

test('includes and Set agree for the fictitious primitive identifiers', () => {
  assert.equal(hasIntersectionWithIncludes(productLines, restrictions.productIds), true)
  assert.equal(hasIntersectionWithSet(productLines, restrictions.productIds), true)
})

test('intersection is false for empty collections and absent matches', () => {
  assert.equal(hasIntersectionWithIncludes([], ['tea-2']), false)
  assert.equal(hasIntersectionWithSet([{ productId: 'book-1' }], []), false)
  assert.equal(hasIntersectionWithIncludes([{ productId: 'book-1' }], ['tea-2']), false)
  assert.equal(hasIntersectionWithSet([{ productId: 'book-1' }], ['tea-2']), false)
})

test('shipping policy can block, allow, or report unavailable policy', () => {
  assert.deepEqual(
    evaluateShippingPolicy({ productIds: ['tea-2'], restrictedProductIds: ['tea-2'], policyAvailable: true }),
    { status: 'blocked', productIds: ['tea-2'] },
  )
  assert.deepEqual(
    evaluateShippingPolicy({ productIds: ['book-1'], restrictedProductIds: ['tea-2'], policyAvailable: true }),
    { status: 'allowed' },
  )
  assert.deepEqual(
    evaluateShippingPolicy({ productIds: ['tea-2'], restrictedProductIds: [], policyAvailable: false }),
    { status: 'undetermined', reason: 'policy-unavailable' },
  )
})
