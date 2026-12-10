export default async function ParallelPage() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return (
    <>
      <h1>Parallel Page!</h1>
    </>
  )
}
