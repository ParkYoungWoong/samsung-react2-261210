import Modal from '@/components/Modal'

export default async function StoreDetailPage({
  params
}: PageProps<'/stores/[storeId]'>) {
  const { storeId } = await params
  return (
    <Modal>
      <div>경로를 가로채서 모달에 출력한다!</div>
      <a href={`/stores/${storeId}`}>상세 정보 보기</a>
    </Modal>
  )
}
