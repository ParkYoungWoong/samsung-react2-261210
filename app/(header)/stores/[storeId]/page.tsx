import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { requireSession } from '@/lib/auth'
import { getStore, changeStoreStatus } from '@/lib/stores'

// 매장 이름을 페이지 제목으로 사용합니다.
// getStore 는 캐시 함수라서, 아래 페이지 컴포넌트와 같은 요청을 중복해서 보내지 않습니다.
export async function generateMetadata({
  params
}: PageProps<'/stores/[storeId]'>): Promise<Metadata> {
  await requireSession()
  const { storeId } = await params
  const store = await getStore(storeId)
  return { title: store?.name || '' }
}

export default async function StoreDetailPage({
  params
}: PageProps<'/stores/[storeId]'>) {
  await requireSession()

  const { storeId } = await params // 동적 세그먼트
  const store = await getStore(storeId)
  if (!store) notFound()

  return (
    <>
      <Link href="/stores">매장 목록으로</Link>
      <h1>
        {store.name} ({store.status})
      </h1>
      <p>{store.address}</p>
      <form action={changeStoreStatus}>
        <input
          type="hidden"
          name="storeId"
          value={store.id}
        />
        <input
          type="hidden"
          name="status"
          value={store.status === '운영중' ? '휴점' : '운영중'}
        />
        <button type="submit">
          {store.status === '운영중' ? '휴점으로 전환' : '운영 재개'}
        </button>
      </form>

      <h2>기본 정보</h2>
      <ul>
        <li>매니저: {store.manager}</li>
        <li>연락처: {store.phone}</li>
        <li>개점일: {store.openedAt}</li>
        <li>연 매출: {store.totalSales.toLocaleString()}만원</li>
      </ul>

      <h2>월별 매출 (만원)</h2>
    </>
  )
}
