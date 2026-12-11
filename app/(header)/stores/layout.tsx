export default function Layout({ children, modal }: LayoutProps<'/stores'>) {
  return (
    <>
      {children}
      {modal}
    </>
  )
}
