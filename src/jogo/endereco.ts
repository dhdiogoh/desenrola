export function ehPublico(url: string): boolean {
  let h: string
  try {
    const u = new URL(url)
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return false
    h = u.hostname.toLowerCase().replace(/\.$/, '')
  } catch {
    return false
  }
  if (!h.includes('.') || h.startsWith('[')) return false
  if (h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local')) return false
  return !/^(0|10|127)\.|^192\.168\.|^169\.254\.|^172\.(1[6-9]|2\d|3[01])\./.test(h)
}

// Ordem: endereço configurado, domínio de produção da Vercel, endereço atual.
export function enderecoPublico(configurado: string | undefined, dominioVercel: string, atual: string): string | null {
  const candidatos = [configurado, dominioVercel && `https://${dominioVercel}`, atual]
  for (const c of candidatos) if (c && ehPublico(c)) return new URL(c).origin
  return null
}
