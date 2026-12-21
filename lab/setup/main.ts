// 공용 컴포넌트(_core/components)에 lab 모양(옅은 색 면)을 알린다(_core/look.ts). defineAppSetup(@slidev/types)은 쓰지 않는다(테마 폴더에서 못 찾음).
import { LOOK_KEY } from '../../_core/look'

export default function setup({ app }: { app: { provide: (key: string, value: unknown) => void } }) {
  app.provide(LOOK_KEY, 'st-tint')
}
