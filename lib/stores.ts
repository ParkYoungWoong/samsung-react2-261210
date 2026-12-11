import 'server-only'
import { cacheLife, cacheTag, updateTag } from 'next/cache'
import { requireSession } from '@/lib/auth'
import type { Store } from '@/types/store'

// 매장 데이터를 바꾸면 이 태그로 캐시를 만료합니다. (changeStoreStatus)
const STORES_TAG = 'stores'

// 전체 매장
export async function getStores(): Promise<Store[]> {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const res = await fetch(`${process.env.API_BASE_URL}/stores`)
  if (!res.ok) throw new Error('매장 목록을 가져오지 못했습니다.')
  return res.json()
}

const PAGE_SIZE = 20 // 한 페이지에 보여 줄 매장 수

// json-server 의 페이지 응답 중 사용하는 값
// 예: /stores?_page=2&_per_page=20 => { first: 1, prev: 1, next: 3, last: 50, pages: 50, items: 1000, data: [...] }
interface StoresPageResponse {
  data: Store[] // 이 페이지의 매장
  items: number // 조건에 맞는 매장의 전체 개수
  pages: number // 전체 페이지 수
  next: number | null // 다음 페이지 번호 (마지막 페이지면 null)
  last: number // 마지막 페이지 번호
}

// 매장 목록의 한 페이지. 검색어(query)가 있으면 매장명이나 주소에 검색어가 들어간 매장만 가져옵니다.
// 검색어와 페이지 번호가 캐시 키가 되므로, 한 번 가져온 페이지는 다시 요청하지 않습니다.
export async function getStoresPage(query: string, page: number) {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const params = new URLSearchParams({
    _page: String(Number.isSafeInteger(page) ? page : 1),
    _per_page: String(PAGE_SIZE)
  })
  if (query) {
    params.set(
      '_where',
      JSON.stringify({
        or: [{ name: { contains: query } }, { address: { contains: query } }]
      })
    )
  }

  const res = await fetch(`${process.env.API_BASE_URL}/stores?${params}`)
  if (!res.ok) throw new Error('매장 목록을 가져오지 못했습니다.')
  const { data, items, pages, next, last }: StoresPageResponse =
    await res.json()

  return {
    stores: data,
    total: items,
    totalPages: pages,
    current: next ? next - 1 : last // 범위를 벗어난 번호는 json-server 가 1이나 마지막 페이지로 맞춥니다.
  }
}

export async function getStore(storeId: string): Promise<Store | null> {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const res = await fetch(`${process.env.API_BASE_URL}/stores/${storeId}`)
  if (res.status === 404) return null
  if (!res.ok) throw new Error('매장 정보를 가져오지 못했습니다.')
  return res.json()
}

// 대시보드의 금액은 모두 억원 단위입니다. (매장 데이터의 매출은 만원 단위)

// 대시보드: 요약 숫자
export async function getSummary() {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const stores = await getStores()
  const totalSales = stores.reduce((acc, s) => acc + s.totalSales, 0)
  return {
    totalStores: stores.length,
    activeStores: stores.filter(s => s.status === '운영중').length,
    totalSales: Math.round(totalSales / 10000),
    avgSales: Math.round(totalSales / stores.length / 1000) / 10 // 소수 첫째 자리까지
  }
}

// 대시보드: 지역별 매출 (매출이 큰 순서)
export async function getRegionSales() {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const stores = await getStores()
  const map = new Map<string, number>()
  for (const s of stores) {
    map.set(s.region, (map.get(s.region) || 0) + s.totalSales)
  }
  return [...map.entries()]
    .map(([region, total]) => ({ region, total: Math.round(total / 10000) }))
    .sort((a, b) => b.total - a.total)
}

// 대시보드: 월별 전체 매출
export async function getMonthlySales() {
  'use cache'
  cacheTag(STORES_TAG)
  cacheLife('hours')

  const stores = await getStores()
  const map = new Map<string, number>()
  for (const s of stores) {
    for (const m of s.monthlySales) {
      map.set(m.month, (map.get(m.month) || 0) + m.amount)
    }
  }
  return [...map.entries()]
    .map(([month, amount]) => ({ month, amount: Math.round(amount / 10000) }))
    .sort((a, b) => a.month.localeCompare(b.month))
}

// 매장의 운영 상태를 바꿉니다.
export async function changeStoreStatus(formData: FormData) {
  'use server'
  await requireSession()

  const storeId = String(formData.get('storeId'))
  const status = formData.get('status')
  if (status !== '운영중' && status !== '휴점') {
    throw new Error('잘못된 운영 상태입니다.')
  }

  const res = await fetch(
    `${process.env.API_BASE_URL}/stores/${encodeURIComponent(storeId)}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    }
  )
  if (!res.ok) throw new Error('매장의 운영 상태를 바꾸지 못했습니다.')

  updateTag(STORES_TAG) // 매장 캐시를 만료하고, 지금 보고 있는 화면을 새 데이터로 다시 출력합니다.
}
