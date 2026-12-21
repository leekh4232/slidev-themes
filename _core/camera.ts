// 진행자 칸의 웹캠. 쪽마다 Host 가 따로 있어도 스트림은 하나를 나눠 쓴다.
// 마지막 사용자가 놓으면 잠깐(HOLD ms) 기다렸다가 모든 트랙을 stop() 해 카메라 불을 끈다. 다음 쪽에도 진행자가 있으면 그 사이에 다시 잡아 깜빡이지 않는다.
// 한 번 실패하면(권한 거부 · 장치 없음 · http 주소) 그 창에서는 다시 묻지 않는다. 크롬은 거듭 거절된 권한 요청을 자동 차단으로 바꾸기 때문이다.
const HOLD = 800
let pending: Promise<MediaStream | null> | null = null
let users = 0
let timer: ReturnType<typeof setTimeout> | undefined
let failed = false

export function acquireCamera(): Promise<MediaStream | null> {
  users++
  clearTimeout(timer)
  if (failed || !globalThis.isSecureContext || !navigator.mediaDevices?.getUserMedia) return Promise.resolve(null)
  pending ??= navigator.mediaDevices.getUserMedia({ video: true, audio: false }).catch(() => {
    failed = true
    pending = null
    return null
  })
  return pending
}

export function releaseCamera() {
  if (--users > 0) return
  timer = setTimeout(() => {
    pending?.then(s => s?.getTracks().forEach(t => t.stop()))
    pending = null
  }, HOLD)
}
