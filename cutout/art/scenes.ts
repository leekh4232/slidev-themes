// 장면 묶음 목록. 덱 헤더 scene 이 묶음을, 쪽 프런트매터 art 가 그 안의 그림을 고른다.
// 새 책의 묶음: buckwheat.ts 를 본떠 파일을 만들고 아래 packs 에 이름을 더한다. 그리지 않은 자리는 다른 묶음의 그림을 빌린다.
// 자리마다 글이 놓이는 곳이 정해져 있다(styles/cutout.css 「그림에 맞춘 글자리」). 새 그림도 같은 자리를 비운다.
import buckwheat from './buckwheat'
import stars from './stars'

// 조각이 미끄러져 들어오는 쪽. 배열 순서대로 겹치고 순서대로 들어온다
export type Piece = [from: 'up' | 'down' | 'left' | 'right', svg: string]
export type Scene = { bg: 'paper' | 'blue' | 'yellow' | 'pink' | 'sky' | 'orange' | 'green'; art: Piece[] }
export type Scenes = Record<string, Scene>

const packs: Record<string, Scenes> = { buckwheat, stars }

export function findScene(pack: string, name = 'page') {
  const own = packs[pack] ?? packs.buckwheat
  const found = [own, ...Object.values(packs)].find(scenes => name in scenes)
  return found ? { name, ...found[name] } : { name: 'page', ...own.page }
}
