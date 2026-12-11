'use client'
import { useState } from 'react'
import dynamic from 'next/dynamic'
import { useQuery } from '@tanstack/react-query'
import type { Store } from '@/types/store'
// import LeafletMap from './LeafletMap'

// Leaflet 은 불러오는 순간 브라우저의 window 객체를 읽기 때문에, 서버에서는 실행할 수 없습니다.
// ssr: false 로 브라우저에서만 불러와야 합니다.
const LeafletMap = dynamic(() => import('./LeafletMap'), {
  ssr: false,
  loading: () => <p>지도를 불러오는 중...</p>
})

export default function StoreMap() {
  const [bounds, setBounds] = useState('') // 지도에 보이는 영역 '서,남,동,북'

  // 보이는 영역이 바뀔 때마다 그 영역의 매장만 API로 가져옵니다.
  // 가져온 결과는 영역마다 캐시에 남아서, 똑같은 영역으로 돌아오면 요청 없이 바로 출력합니다.
  const { data: stores = [], isFetching } = useQuery<Store[]>({
    queryKey: ['stores', bounds],
    queryFn: async () => {
      const res = await fetch(`/api/stores?bounds=${bounds}`)
      if (!res.ok) throw new Error('매장을 가져오지 못했습니다.')
      return res.json()
    },
    enabled: bounds !== '', // 지도가 영역을 알려 주기 전에는 요청하지 않습니다.
    placeholderData: prev => prev // 새 영역을 가져오는 동안 이전 마커를 그대로 둡니다.
  })

  return (
    <>
      <p>
        {isFetching
          ? '매장을 가져오는 중...'
          : `보이는 매장 ${stores.length}곳`}
      </p>
      <LeafletMap
        stores={stores}
        onMove={setBounds}
      />
    </>
  )
}
