// http://localhost:3000/stores
// http://localhost:3000/stores?q=종로&page=7
import { getStoresPage } from '@/lib/stores'
import Pagination from '@/components/stores/Pagination'
import Link from 'next/link'

export default async function StoresPage({
  searchParams
}: PageProps<'/stores'>) {
  const { q, page } = await searchParams
  const query = String(q || '')
  const { stores, total, current, totalPages } = await getStoresPage(
    query,
    Number(page || 1)
  )

  return (
    <>
      <h1>매장 목록</h1>
      <p>
        총 매장수: {total}개 ({current} / {totalPages})
      </p>
      <table className="border-separate border-spacing-x-4 text-left">
        <thead>
          <tr>
            <th>매장명</th>
            <th>지역</th>
            <th>매니저</th>
            <th>상태</th>
            <th>연 매출</th>
          </tr>
        </thead>
        <tbody>
          {stores.map(store => (
            <tr key={store.id}>
              <td>
                <Link href={`/stores/${store.id}`}>{store.name}</Link>
              </td>
              <td>{store.region}</td>
              <td>{store.manager}</td>
              <td>{store.status}</td>
              <td>{store.totalSales.toLocaleString('ko-KR')}만원</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        current={current}
        totalPages={totalPages}
        query={query}
      />
    </>
  )
}
