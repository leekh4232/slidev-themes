// 책 친구와 장면이 함께 쓰는 별(가운데가 0,0)
export const STAR = `M${Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 11 : 22, a = (i * Math.PI) / 5
  return `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`
}).join('L')}z`
