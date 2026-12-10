'use server'

export async function signIn(formData: FormData) {
  const id = formData.get('id')
  const pw = formData.get('pw')
  console.log(id, pw)
  // 로그인 처리!
  // 메인 페이지로 가세요!
}

export async function testFn() {
  'use cache'
  console.log('로그가 클라이언트와 서버 중, 어디에 출력되나요?!')
}
