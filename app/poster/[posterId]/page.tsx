import Image from 'next/image'

export default async function PosterPage({
  params
}: PageProps<'/poster/[posterId]'>) {
  const { posterId } = await params
  return (
    <>
      <Image
        src={`https://img.omdbapi.com/?apikey=9d38c929&i=${posterId}&h=3000`}
        alt="Poster"
        width={1200}
        height={1800}
      />
    </>
  )
}
