# Plano: Desenrola

## Decisões
| Tema | Decisão | Motivo |
|---|---|---|
| Visual | SVG + CSS 3D, sem Three.js | Leve no computador da TV e texto sempre nítido |
| QR | `/#/c/CODIGO` com hash | Abre em qualquer hospedagem, sem configurar rotas |
| Endereço do QR | `VITE_PUBLIC_URL`, depois domínio de produção da Vercel, depois o endereço atual se for público | Nunca cai em localhost. Links de preview da Vercel podem pedir login |
| Recarregar com o tempo correndo | Volta pausado, com o tempo que restava | Ninguém perde a rodada e o som volta a funcionar no clique |
| Desfazer | Volta para a hora de julgar a última rodada, na mesma carta | Conserta o caso comum: clicou no time errado |
| Casa final | Marcada "todos jogam", mas quem chega nela já venceu | A regra 7 encerra o jogo na chegada |

## Dados

### Trilha (já conferida: 40 casas, distância mínima de 128px; use casas de 108px)
Área de 1430x1080 à esquerda, painel de 490px à direita. `T` todos jogam, `N` normal, `E` escolha a categoria.

```ts
const TIPOS = 'TNNTNENNTNNENTNNTNENNTNNENTNNTNENNTNENNT' // 10 T, 24 N, 6 E
const linha = (y: number, xs: number[]) => xs.map(x => ({ x, y: y + Math.round(14 * Math.sin(x / 170)) }))
const ida = Array.from({ length: 9 }, (_, i) => 248 + i * 128)
const volta = [...ida].reverse()
const CASAS = [
  ...linha(150, [120, ...ida]), { x: 1360, y: 275 },
  ...linha(400, volta), { x: 130, y: 525 },
  ...linha(650, ida), { x: 1360, y: 775 },
  ...linha(900, volta),
]
```
Em simulação simples, a partida leva cerca de 26 rodadas. As 80 cartas dão umas 3 partidas, menos com muitas trocas.

### Código do QR (já conferido: as 983.040 combinações vão e voltam sem erro)
`carta` de 0 a 79, `letra` de 0 a 5 na ordem P O A D L M, `sal` aleatório de 0 a 2047 guardado na rodada.

```ts
const M = 0x3fffffff, K = (0x2c9277b5 & M) | 1, X = 0x155a3c9
const AB = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
let KI = 1; for (let i = 0; i < 5; i++) KI = Math.imul(KI, 2 - Math.imul(K, KI))
const mix = (x: number) => x ^ (x >>> 15)
const chk = (b: number) => Math.imul(b + 1, 0x9e3779b1) >>> 22
export function codificar(carta: number, letra: number, sal: number) {
  const b = ((carta * 6 + letra) << 11) | (sal & 2047)
  const x = mix(Math.imul(mix((((b & 0xfffff) << 10) | chk(b)) ^ X), K) & M)
  let s = ''; for (let i = 25; i >= 0; i -= 5) s += AB[(x >>> i) & 31]
  return s
}
export function decodificar(s: string) {
  if (!/^[0-9A-HJKMNP-TV-Z]{6}$/.test(s)) return null
  let x = 0; for (const c of s) x = x * 32 + AB.indexOf(c)
  x = mix(Math.imul(mix(x), KI) & M) ^ X
  const b = x >>> 10
  if ((x & 1023) !== chk(b)) return null
  const n = b >>> 11
  return n < 480 ? { carta: Math.floor(n / 6), letra: n % 6 } : null
}
```
Isso embaralha, não criptografa. Serve para ninguém ler a carta pelo link.

### Cartas
`{ p, o, a, d, l, m }`, 80 vezes, em `src/jogo/cartas.ts`.
- **p** pessoa, lugar ou animal. **o** objeto. **a** ação, com verbo. **d** difícil: conceito, expressão ou profissão rara, mas possível de desenhar. **l** lazer: esporte, brincadeira, festa, música, passeio. **m** mix de tudo.
- Palavra ou expressão de até 5 palavras, que dê para desenhar ou fazer em mímica. Nada adulto, violento, ofensivo ou de marca.
- Misture Brasil (comida, bichos, festas, Norte e Nordeste) e coisas universais. Pedido do Diogo: filmes, desenhos, novelas e famosos; quase nada de Natal nas cartas.
- Escreva em blocos de 20 cartas e rode o teste a cada bloco. O teste ignora acento, maiúscula e artigo inicial ao procurar repetição. Releia também à procura de quase repetidas ("pescar" e "pescaria").

### Estado salvo
- `desenrola:partida:v1`: times (nome, posição), vez, fase, rodada, histórico (últimas 10 jogadas).
- `desenrola:cartas-usadas:v1`: índices das cartas gastas. Separado de propósito: nova partida não toca nele.
- Leitura e escrita com `try/catch`. JSON inválido volta para a tela inicial sem quebrar.

Rodada: `rodadaId, time, tipo, dado, letra, cartaId, sal, restanteMs`. `time` e `tipo` ficam congelados quando a rodada começa.

## Fluxo
```
inicio > pronto > (escolhendo) > carta > correndo <> pausado > tempoEsgotado > resultado > pronto
                                                                                        > fim
```
- **pronto**: mostra o time da vez e o tipo da casa. Botão "Jogar os dados".
- **escolhendo**: só na casa `E`. Rola o dado de número, depois 6 botões grandes de letra. Carta e QR só saem depois da escolha.
- **carta**: sorteia a carta entre as não usadas e grava como gasta. QR com 560px, número, letra e quem escaneia. Botões "Iniciar" e "Não sei, trocar carta" (mantém número e letra).
- **correndo**: QR some, 60s. Use `Date.now()` contra um fim calculado, não conte ticks. Grave `restanteMs` a cada segundo. Bipe nos 10s finais e som de fim com WebAudio, liberado no clique de "Iniciar".
- **Julgar**: em `N`, "Acertou" ou "Não acertou". Em `T` e `E`, um botão por time ("acertou primeiro") e "Ninguém acertou". Vale com o tempo correndo, pausado ou esgotado.
- **resultado**: mostra a palavra e o peão anda casa por casa (320ms cada). Depois a vez passa sempre para o outro time.
- **fim**: posição >= 39 vence. Tela de vitória com neve dourada.

Menu: nomes dos times, desfazer, corrigir posição e vez, nova partida (com confirmação), zerar cartas usadas (com confirmação e contagem), tela cheia, som.
- **Corrigir** aceita casas de 0 a 38. Com rodada em andamento, avisa que ela será cancelada, a carta fica gasta e volta para **pronto**.
- **Cartas**: avisa com 10 ou menos. Sem cartas, bloqueia o sorteio e oferece o botão de zerar, que mantém gasta a carta da rodada atual.
- **Teclado**: espaço faz a ação principal da fase, exceto julgar. Ignore `event.repeat`.
- Use `navigator.wakeLock` para a tela da TV não apagar, com `try/catch`.

## Celular (`/#/c/CODIGO`)
- Mostra a letra e a categoria. Botão enorme "Segure para ver a carta". Segurando, aparecem as 6 palavras com a sorteada bem maior e destacada.
- Esconde em `pointerup`, `pointercancel`, `lostpointercapture`, `blur` e `visibilitychange`. As palavras saem do DOM, não só ficam invisíveis.
- Desligue menu de contexto, seleção de texto e rolagem no botão.
- Código inválido: mensagem amigável pedindo para escanear de novo.
- Não há ligação entre celular e TV. Iniciar é sempre na tela principal.

## Visual
- Mesa de madeira escura, tabuleiro verde com borda grossa e sombra. Trilha de neve em relevo entre casinhas com janelas acesas, pinheiros e varal de luzes. Casinhas entre as fileiras, sem cobrir casas.
- Cores: noite `#0A1A1F`, verde `#0E2A20` e `#1F4D3A`, vermelho `#B3202C`, dourado `#E9B44C`, neve `#F4F1E6`.
- Casa normal em neve com número. Todos jogam em vermelho com ícone de duas pessoas. Escolha em dourado com estrela.
- Peões em SVG com volume (base, corpo, brilho, sombra no chão), vermelho e dourado, base clara para destacar em qualquer casa. Na mesma casa, ficam lado a lado. Pulinho a cada passo.
- Dados: cubos CSS 3D com 6 faces. Número com pontos, letra com P O A D L M. Rolam por 1,2s e param no valor já salvo.
- Fontes empacotadas com `@fontsource`: Bowlby One nos títulos e números, Figtree no resto.
- Respeite `prefers-reduced-motion`.

## Etapas
- [x] 1. Projeto: Vite, React, TypeScript, `qrcode`, fontes. Dev: Vitest, `jsqr`, `pngjs`. Playwright já está instalado no ambiente. Em `vite.config.ts`, exponha `VERCEL_PROJECT_PRODUCTION_URL` por `define`.
- [x] 2. `src/jogo/`: tabuleiro, código, endereço, regras e loja, com testes. Commit e push.
- [x] 3. As 80 cartas e o teste delas. Commit e push.
- [x] 4. Telas da partida funcionando de ponta a ponta, ainda simples. Celular. Commit e push.
- [x] 5. Visual completo, animações e sons. Commit e push.
- [x] 6. Testes abaixo, correções e push.
- [x] 7. Ajuste o README e passe ao Diogo o passo a passo da Vercel.

## Testes
**Vitest**: ida e volta do código; 80 cartas, 480 palavras sem repetir; 40 casas; quem anda em cada tipo de casa; vitória ao passar do fim; ação repetida ignorada; desfazer não devolve carta; endereço recusa localhost, 127.x, 10.x, 172.16-31.x, 192.168.x e `.local`.

**Playwright** (`e2e/partida.mjs`, build com `VITE_PUBLIC_URL=https://desenrola.example`; adiante o relógio com `page.clock`, não espere 60s de verdade):
- [x] Partida inteira até a vitória
- [x] Os 3 tipos de casa, usando "corrigir posição" para chegar neles
- [x] Recarregar em cada fase: mesma rodada, carta, número e letra; tempo volta pausado
- [x] Trocar carta: outro QR, mesmo número e letra, carta anterior gasta
- [x] Ler o QR de um print com `jsqr`, conferir o domínio e abrir a rota em outro contexto de navegador, com perfil de celular. A palavra bate com a do resultado
- [x] Segurar mostra as palavras, soltar tira do DOM
- [x] A palavra não está no DOM da tela principal de **carta** até **tempoEsgotado**
- [x] Clique duplo em jogar, trocar, iniciar e julgar conta uma vez só
- [x] Desfazer, corrigir, pausar, nova partida mantendo cartas usadas, zerar e fim das cartas
- [x] Prints em 1920x1080 e no celular. Olhe os prints e corrija corte, sobreposição e texto pequeno

O QR em celular de verdade só dá para testar depois do deploy. Diga isso ao Diogo, não marque como testado.

## Vercel
1. Com o ok do Diogo, leve a branch para a `main`. A Vercel publica a `main` como produção.
2. Em vercel.com: Add New > Project > importe `dhdiogoh/desenrola`.
3. Confira se o nome do projeto ficou `desenrola`. Se já estiver em uso, a Vercel muda a URL: use o domínio que ela mostrar.
4. Framework: Vite. Deixe o resto no padrão e clique em Deploy.
5. Abra o domínio de produção, não o link de preview. Se o jogo avisar que falta endereço, crie `VITE_PUBLIC_URL` com o domínio e faça Redeploy.
6. Antes da família chegar: escaneie um QR com o celular no 4G e teste o som na TV.
