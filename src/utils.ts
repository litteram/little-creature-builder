type NumericRecord = Record<string, number | readonly number[] | readonly unknown[]>

function fnProperty(fn: (x: number, y: number) => number, base: number, prop: string, objs: NumericRecord[]): number {
  return Math.ceil(objs.map((o) => (o[prop] as number) ?? 0).reduce(fn, base))
}

export function mulp(prop: string, ...objs: NumericRecord[]) {
  return fnProperty((a, b) => a * b, 1, prop, objs)
}

export function sump(prop: string, ...objs: NumericRecord[]): number {
  return fnProperty((a, b) => a + b, 0, prop, objs)
}

export function subp(prop: string, ...objs: NumericRecord[]): number {
  return fnProperty((a, b) => a - b, 0, prop, objs)
}

export function sum(...stats: Array<number>): number {
  return stats.reduce((a, b) => a + b, 0)
}

function rnd(i: number) {
  return Math.floor(Math.random() * i) + 1
}
export const dices = {
  dx(i: number) {
    return rnd(i)
  },
  d8() {
    return rnd(8)
  },
  d12() {
    return rnd(12)
  },
  d20() {
    return rnd(20)
  },
  d100() {
    return rnd(100)
  }
}
