// Embaralha carta e letra num código curto para o QR. Não é criptografia.
const M = 0x3fffffff
const K = (0x2c9277b5 & M) | 1
const X = 0x155a3c9
const AB = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
let KI = 1
for (let i = 0; i < 5; i++) KI = Math.imul(KI, 2 - Math.imul(K, KI))
const mix = (x: number) => x ^ (x >>> 15)
const chk = (b: number) => Math.imul(b + 1, 0x9e3779b1) >>> 22

export function codificar(carta: number, letra: number, sal: number): string {
  const b = ((carta * 6 + letra) << 11) | (sal & 2047)
  const x = mix(Math.imul(mix((((b & 0xfffff) << 10) | chk(b)) ^ X), K) & M)
  let s = ''
  for (let i = 25; i >= 0; i -= 5) s += AB[(x >>> i) & 31]
  return s
}

export function decodificar(s: string): { carta: number; letra: number } | null {
  if (!/^[0-9A-HJKMNP-TV-Z]{6}$/.test(s)) return null
  let x = 0
  for (const c of s) x = x * 32 + AB.indexOf(c)
  x = mix(Math.imul(mix(x), KI) & M) ^ X
  const b = x >>> 10
  if ((x & 1023) !== chk(b)) return null
  const n = b >>> 11
  return n < 480 ? { carta: Math.floor(n / 6), letra: n % 6 } : null
}
