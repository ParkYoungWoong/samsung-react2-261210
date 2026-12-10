'use client'

interface Props {
  error: Error
  retry: () => void
}

export default function Error({ error, retry }: Props) {
  return (
    <>
      <p>{error.message || '문제가 발생했습니다!'}</p>
      <button onClick={() => retry()}>다시 시도</button>
    </>
  )
}
