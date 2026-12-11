'use client'
import 'leaflet/dist/leaflet.css'
import Link from 'next/link'
import { useEffect, useLayoutEffect, useState } from 'react'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMapEvents
} from 'react-leaflet'
import type { Store } from '@/types/store'

interface Props {
  stores: Store[]
  onMove: (bounds: string) => void
}

export default function LeafletMap({ stores, onMove }: Props) {
  const [mapKey, setMapKey] = useState(0)

  // cacheComponents 를 사용하면 페이지를 떠나도 컴포넌트가 사라지지 않고 숨겨집니다.(Activity)
  // 이때 MapContainer 는 Leaflet 지도를 제거하지만, 돌아오면 제거된 지도를 다시 사용해 에러가 발생합니다.
  // 그래서 숨겨질 때 key 를 바꿔, 돌아오면 지도를 새로 만들게 합니다.
  useLayoutEffect(() => {
    return () => setMapKey(key => key + 1)
  }, [])

  return (
    <MapContainer
      key={mapKey}
      center={[37.5665, 126.978]}
      zoom={11}
      className="h-96">
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap"
      />
      <BoundsWatcher onMove={onMove} />
      {stores.map(store => (
        <CircleMarker
          key={store.id}
          center={[store.lat, store.lng]}
          radius={6}>
          <Popup>
            <p>{store.name}</p>
            <Link href={`/stores/${store.id}`}>상세 보기</Link>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  )
}

function BoundsWatcher({ onMove }: { onMove: (bounds: string) => void }) {
  const map = useMapEvents({
    moveend: () => onMove(map.getBounds().toBBoxString())
  })

  useEffect(() => {
    onMove(map.getBounds().toBBoxString())
  }, [map, onMove])

  return null
}
