export default async function AsyncPage() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return (
    <>
      <h1>Async Page!</h1>
    </>
  )
}
