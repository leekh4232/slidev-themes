// 어느 테마에서나 이름만 적어 세우는 강사 캐릭터. 그리는 것은 components/Standee.vue.
// 동작 이름은 그림 파일 이름이다. 그림을 폴더에 더하면 그 이름을 바로 쓸 수 있다. 호쌤의 그림은 _kit 과 함께 쓴다(_kit 폴더가 없으면 호쌤만 쓸 수 없다)
import { poseName } from './sea'

type Loader = () => Promise<string>
// scale: 두 사람이 나란히 서도 키가 어울리게 하는 배율 · base: 없는 동작을 적었을 때 대신 세울 동작
type Person = { scale: number; base: string; poses: Record<string, Loader> }

const byName = (files: Record<string, Loader>) => Object.fromEntries(Object.entries(files).map(([path, load]) => [poseName(path), load]))

// 쓴 그림만 받도록 하나씩 불러온다
const jju: Person = { scale: 1, base: 'explain', poses: byName(import.meta.glob<string>('./assets/cast/jju/*.webp', { import: 'default' })) }
const ho: Person = { scale: 0.84, base: 'open', poses: byName(import.meta.glob<string>(['../_kit/assets/*.webp', '!**/paper.webp'], { import: 'default' })) }

export const CAST: Record<string, Person> = { jju, ho, 쭈쌤: jju, 호쌤: ho }
