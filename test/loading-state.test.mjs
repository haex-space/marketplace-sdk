import assert from 'node:assert/strict'
import { test } from 'node:test'
import { useMarketplace } from '../dist/vue.mjs'

// A composable whose requests stay open until the test settles them.
function setup() {
  const pending = []
  const api = useMarketplace({
    fetch: () => new Promise((resolve) => pending.push(resolve)),
  })
  const succeed = (i) => pending[i](Response.json({ categories: [], versions: [] }))
  const fail = (i) => pending[i](Response.json({ error: 'boom' }, { status: 500 }))
  return { api, succeed, fail }
}

for (const order of [[0, 1], [1, 0]]) {
  test(`stays loading until both requests finish, order ${order}`, async () => {
    const { api, succeed } = setup()
    const requests = [api.fetchCategories(), api.fetchVersions('a')]

    succeed(order[0])
    await requests[order[0]]
    assert.equal(api.isLoading.value, true)

    succeed(order[1])
    await requests[order[1]]
    assert.equal(api.isLoading.value, false)
  })
}

test('a failed request leaves the other one loading and reports its error', async () => {
  const { api, succeed, fail } = setup()
  const failing = api.fetchCategories()
  const running = api.fetchVersions('a')

  fail(0)
  await assert.rejects(failing, /boom/)
  assert.equal(api.isLoading.value, true)
  assert.equal(api.error.value.message, 'boom')

  succeed(1)
  await running
  assert.equal(api.isLoading.value, false)
})

test('a single request ends loading on success and on failure', async () => {
  const { api, succeed, fail } = setup()

  const first = api.fetchCategories()
  assert.equal(api.isLoading.value, true)
  succeed(0)
  await first
  assert.equal(api.isLoading.value, false)

  const second = api.fetchCategories()
  assert.equal(api.isLoading.value, true)
  fail(1)
  await assert.rejects(second)
  assert.equal(api.isLoading.value, false)
})

test('instances do not share the loading state', async () => {
  const one = setup()
  const other = setup()
  one.api.fetchCategories()
  const request = other.api.fetchCategories()

  other.succeed(0)
  await request
  assert.equal(other.api.isLoading.value, false)
  assert.equal(one.api.isLoading.value, true)
})
