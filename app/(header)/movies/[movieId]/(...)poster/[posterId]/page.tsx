import Image from 'next/image'
import Modal from '@/components/Modal'

export default async function PosterPage({
  params
}: PageProps<'/poster/[posterId]'>) {
  const { posterId } = await params
  return (
    <Modal>
      <Image
        src={`https://img.omdbapi.com/?apikey=9d38c929&i=${posterId}&h=1000`}
        alt="Poster"
        width={650}
        height={1000}
      />
    </Modal>
  )
}
