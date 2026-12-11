'use client'
import 'leaflet/dist/leaflet.css'
import Link from 'next/link'
import { useEffect } from 'react'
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
  return (
    <MapContainer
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
