export default function Layout({
  children,
  abc,
  xyz
}: LayoutProps<'/parallel'>) {
  return (
    <>
      {children}
      {abc}
      {xyz}
    </>
  )
}
