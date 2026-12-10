import m from 'mithril'
import b from 'bss'

export const StatHex: m.Component<{ score: number[] }> = (() => {
  const radius = 50
  const size = {
    width: radius * 2,
    height: radius * 2,
  }
  const maxScore = 30
  const unit = Math.floor(radius / maxScore)
  const sin = Math.sin(Math.PI / 6)
  const cos = Math.cos(Math.PI / 6)

  // bss builders stringify to a bare class name (no dot); mithril's class
  // attr takes that form.
  const style = b`
    fill rgb(90,90,90)
    stroke-width 1
    stroke rgb(90,45,45)
  ` as any

  function score2points(score: number[]): number[][] {
    return score.map((s: number, key: number) => {
      const p = unit * s
      let y = 0
      let x = 0

      if (key === 0) {
        x = radius + 0
        y = radius - p
      }
      if (key === 1) {
        x = radius + Math.ceil(p * cos)
        y = radius - Math.ceil(p * sin)
      }
      if (key === 2) {
        x = radius + Math.ceil(p * cos)
        y = radius + Math.ceil(p * sin)
      }
      if (key === 3) {
        x = radius + 0
        y = radius + p
      }
      if (key === 4) {
        x = radius - Math.ceil(p * cos)
        y = radius + Math.ceil(p * sin)
      }
      if (key === 5) {
        x = radius - Math.ceil(p * cos)
        y = radius - Math.ceil(p * sin)
      }

      return [x, y]
    })
  }

  return {
    view({ attrs: { score } }) {
      return m("svg",
        { ...size },
        m("polygon", {
          points: score2points(score).map((s) => s.join(',')).join(' '),
          class: String(style),
        }),
      )
    }
  }
})()
