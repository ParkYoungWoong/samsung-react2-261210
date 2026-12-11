import Modal from '@/components/Modal'
import { getStore } from '@/lib/stores'
import { notFound } from 'next/navigation'

export default async function StoreDetailPage({
  params
}: PageProps<'/stores/[storeId]'>) {
  const { storeId } = await params
  const store = await getStore(storeId)
  if (!store) notFound()

  return (
    <Modal>
      <h2>
        {store.name} ({store.status})
      </h2>
      <p>{store.address}</p>
      <ul>
        <li>매니저: {store.manager}</li>
        <li>연락처: {store.phone}</li>
        <li>개점일: {store.openedAt}</li>
        <li>연 매출: {store.totalSales.toLocaleString()}만원</li>
      </ul>
      <a href={`/stores/${storeId}`}>상세 정보 보기</a>
    </Modal>
  )
}
