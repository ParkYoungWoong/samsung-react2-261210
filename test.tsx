import Image from 'next/image'

export default function Page() {
  // ...
  return (
    <Image
      src={image.src}
      alt={image.name}
      width={100}
      height={200}
      quality={66} // 75
      quality={30} // 75
      quality={98} // 100
      preload // LCP(Largest Contentful Paint) 최적화
    />
  )
}
