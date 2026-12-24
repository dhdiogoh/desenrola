// Partida de ponta a ponta. Uso: npm run e2e (faz o build e sobe o preview sozinho)
import { execSync, spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import jsQR from 'jsqr'
import { PNG } from 'pngjs'

const require = createRequire(import.meta.url)
let pw
try {
  pw = require('playwright')
} catch {
  pw = require(execSync('npm root -g').toString().trim() + '/playwright')
}
const { chromium, devices } = pw

const PUBLICO = 'https://desenrola.example'
const URL_LOCAL = 'http://localhost:4173'
const PRINTS = 'e2e/prints'
mkdirSync(PRINTS, { recursive: true })

execSync('npx vite build', { stdio: 'ignore', env: { ...process.env, VITE_PUBLIC_URL: PUBLICO } })
const servidor = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], { stdio: 'ignore', detached: true })
for (let i = 0; i < 50; i++) {
  if (await fetch(URL_LOCAL).then((r) => r.ok, () => false)) break
  await new Promise((r) => setTimeout(r, 100))
}

let ok = 0
const falhas = []
const confere = (cond, nome) => (cond ? ok++ : falhas.push(nome))

const navegador = await chromium.launch()
const erros = []
const tv = await (await navegador.newContext({ viewport: { width: 1920, height: 1080 } })).newPage()
tv.on('pageerror', (e) => erros.push(e.message))
tv.on('console', (m) => m.type() === 'error' && erros.push(m.text()))
const celular = await (await navegador.newContext({ ...devices['iPhone 12'] })).newPage()
celular.on('pageerror', (e) => erros.push(e.message))
await tv.clock.install()

const estado = () => tv.evaluate(() => ({
  ...JSON.parse(localStorage.getItem('desenrola:partida:v1')),
  usadas: JSON.parse(localStorage.getItem('desenrola:cartas-usadas:v1') ?? '[]'),
}))
const passar = (ms) => tv.clock.runFor(ms)
const clicar = async (nome) => {
  await passar(400)
  await tv.getByRole('button', { name: nome, exact: false }).first().click()
  await passar(50)
}
const print = async (pagina, nome) => {
  if (pagina === tv) await passar(2500)
  await pagina.screenshot({ path: `${PRINTS}/${nome}.png`, animations: 'disabled' })
}

async function jogarDados() {
  await clicar('Jogar os dados')
  await passar(2100)
  if ((await estado()).fase === 'escolhendo') {
    await print(tv, '03-escolher')
    await clicar('Objeto')
  }
}

async function lerQr() {
  const img = tv.locator('img.qr')
  await img.waitFor()
  await passar(400)
  const png = PNG.sync.read(await img.screenshot({ animations: 'disabled' }))
  return jsQR(new Uint8ClampedArray(png.data), png.width, png.height)?.data
}

async function verNoCelular(url) {
  await celular.goto(url.replace(PUBLICO, URL_LOCAL))
  await celular.reload()
  confere((await celular.locator('.palavras').count()) === 0, 'celular começa escondido')
  const b = await celular.getByRole('button', { name: 'Segure' }).boundingBox()
  await celular.mouse.move(b.x + b.width / 2, b.y + b.height / 2)
  await celular.mouse.down()
  const todas = await celular.locator('.palavras li span').allTextContents()
  const sorteada = await celular.locator('.sorteada span').textContent()
  if (!verNoCelular.print) {
    await print(celular, '10-celular-carta')
    verNoCelular.print = true
  }
  await celular.mouse.up()
  confere((await celular.locator('.palavras').count()) === 0, 'soltar tira as palavras do DOM')
  confere(todas.length === 6, 'celular mostra 6 palavras')
  return { todas, sorteada }
}

const textoTv = () => tv.evaluate(() => document.documentElement.outerHTML.toLowerCase())
const temPalavra = (html, p) => html.includes(`>${p.toLowerCase()}<`) || html.includes(`"${p.toLowerCase()}"`)

async function recarregar(rotulo) {
  const antes = await estado()
  await tv.reload()
  await passar(500)
  const depois = await estado()
  const chave = (e) => JSON.stringify([e.rodada?.rodadaId, e.rodada?.cartaId, e.rodada?.letra, e.rodada?.dado, e.usadas, e.times])
  // o estado só é regravado na próxima ação, então a tela também é conferida
  confere(chave(antes) === chave(depois), `recarregar mantém tudo (${rotulo})`)
}

try {
  await tv.goto(URL_LOCAL)
  await print(tv, '01-inicio')
  await clicar('Começar partida')
  await print(tv, '02-tabuleiro')

  // casa T (início): clique duplo, trocar carta, QR, celular, recarga
  await passar(400)
  await tv.getByRole('button', { name: 'Jogar os dados' }).dblclick()
  await passar(100)
  await tv.screenshot({ path: `${PRINTS}/03-dados.png`, animations: 'disabled' })
  const rolados = (await estado()).rodada
  confere((await tv.getByRole('img', { name: `Dado: ${rolados.dado}` }).count()) === 1 && (await tv.getByRole('img', { name: `Dado: ${'POADLM'[rolados.letra]}` }).count()) === 1, 'dados mostram o valor salvo')
  await passar(2100)
  let e = await estado()
  confere(e.fase === 'carta' && e.usadas.length === 1 && e.rodada.tipo === 'T', 'casa T: um sorteio só com clique duplo')
  const url1 = await lerQr()
  confere(url1?.startsWith(`${PUBLICO}/#/c/`) && /\/c\/[0-9A-Z]{6}$/.test(url1), `QR usa o domínio público (${url1})`)
  await print(tv, '04-qr')
  await recarregar('carta')
  confere((await lerQr()) === url1, 'recarregar mostra o mesmo QR')

  await passar(400)
  await tv.getByRole('button', { name: 'trocar carta' }).dblclick()
  await passar(100)
  const e2 = await estado()
  console.log('dados', e2.rodada.dado, 'POADLM'[e2.rodada.letra])
  confere(e2.usadas.length === 2 && e2.rodada.dado === e.rodada.dado && e2.rodada.letra === e.rodada.letra, 'trocar carta mantém número e letra, gasta uma só')
  const url2 = await lerQr()
  confere(url2 !== url1, 'trocar carta gera outro QR')

  const carta = await verNoCelular(url2)
  const semPalavras = async (quando) => {
    const html = await textoTv()
    confere(carta.todas.every((p) => !temPalavra(html, p)), `TV sem palavra: ${quando}`)
  }
  await semPalavras('carta')

  await passar(400)
  await tv.getByRole('button', { name: 'Iniciar' }).dblclick()
  await passar(5000)
  e = await estado()
  confere(e.fase === 'correndo' && e.rodada.restanteMs < 56000 && e.rodada.restanteMs > 52000, 'cronômetro corre')
  await semPalavras('correndo')
  await print(tv, '05-cronometro')

  await clicar('Pausar')
  const parado = (await estado()).rodada.restanteMs
  await passar(3000)
  confere((await estado()).rodada.restanteMs === parado, 'pausa segura o tempo')
  await semPalavras('pausado')
  await clicar('Continuar o tempo')
  await passar(2000)
  await recarregar('correndo')
  e = await estado()
  confere((await tv.getByRole('button', { name: 'Continuar o tempo' }).count()) === 1, 'recarga volta pausada')

  await clicar('Continuar o tempo')
  await passar(61000)
  confere((await estado()).fase === 'tempoEsgotado', 'tempo esgota')
  await semPalavras('tempo esgotado')
  await recarregar('tempo esgotado')

  const dado = e.rodada.dado
  await passar(400)
  await tv.getByRole('button', { name: 'Time Dourado' }).last().dblclick()
  await passar(3000)
  e = await estado()
  confere(e.fase === 'resultado' && e.times[1].posicao === dado && e.times[0].posicao === 0 && e.historico.length === 1, 'todos: anda quem acertou, uma vez')
  confere((await tv.locator('.palavra').textContent()) === carta.sorteada, 'palavra do resultado é a do celular')
  await print(tv, '06-resultado')
  await recarregar('resultado')

  await clicar('Menu')
  await clicar('Desfazer última jogada')
  e = await estado()
  confere(e.times[1].posicao === 0 && e.rodada.cartaId !== null && e.usadas.length === 2, 'desfazer volta posição e não devolve carta')
  await semPalavras('depois de desfazer')
  await clicar('Time Dourado')
  await clicar('Continuar')
  confere((await estado()).vez === 1, 'vez passa para o outro time')

  // corrigir posição: casa normal (1) e de escolha (5)
  const corrigir = async (a, b, vez) => {
    await clicar('Menu')
    await tv.getByLabel('Casa do Time Vermelho').fill(String(a))
    await tv.getByLabel('Casa do Time Dourado').fill(String(b))
    await tv.getByLabel('Vez').selectOption(String(vez))
    await clicar('Corrigir')
    if (await tv.getByRole('button', { name: 'Confirmar' }).count()) await clicar('Confirmar')
  }
  await corrigir(1, 5, 0)
  await jogarDados()
  e = await estado()
  confere(e.rodada.tipo === 'N', 'casa normal')
  await clicar('Iniciar')
  confere((await tv.getByRole('button', { name: 'Time Dourado' }).count()) === 0, 'casa normal: só o time da vez')
  await clicar('Acertou')
  confere((await estado()).times[0].posicao === 1 + e.rodada.dado, 'casa normal anda o dado')
  await clicar('Continuar')

  await clicar('Jogar os dados')
  await passar(2100)
  e = await estado()
  confere(e.fase === 'escolhendo' && e.rodada.cartaId === null, 'casa de escolha espera a letra')
  await recarregar('escolhendo')
  await print(tv, '03-escolher')
  await clicar('Objeto')
  e = await estado()
  confere(e.fase === 'carta' && e.rodada.letra === 1, 'letra escolhida vale')
  await clicar('Iniciar')
  await clicar('Ninguém acertou')
  e = await estado()
  confere(e.times[1].posicao === 5, 'ninguém acertou, ninguém anda')
  await clicar('Continuar')

  // partida inteira até a vitória
  await clicar('Menu')
  await clicar('Nova partida')
  await clicar('Confirmar')
  const gastas = (await estado()).usadas.length
  confere(gastas >= 4, 'nova partida mantém cartas usadas')
  await clicar('Começar partida')
  let rodadas = 0
  while ((await estado()).fase !== 'fim' && rodadas < 60) {
    await jogarDados()
    await clicar('Iniciar')
    e = await estado()
    if (e.rodada.tipo === 'N') await clicar('Acertou')
    else await clicar(e.times[e.vez].nome)
    await passar(2500)
    if (rodadas === 8) await print(tv, '07-meio-da-partida')
    await clicar('Continuar')
    rodadas++
  }
  confere((await estado()).fase === 'fim', `partida inteira chega à vitória (${rodadas} rodadas)`)
  await print(tv, '08-vitoria')

  // fim das cartas e zerar
  await clicar('Nova partida')
  await clicar('Começar partida')
  await tv.evaluate(() => localStorage.setItem('desenrola:cartas-usadas:v1', JSON.stringify(Array.from({ length: 80 }, (_, i) => i))))
  await tv.reload()
  await passar(500)
  confere((await tv.getByText('As cartas acabaram.').count()) === 1, 'avisa que as cartas acabaram')
  await print(tv, '09-sem-cartas')
  await clicar('Zerar cartas no menu')
  await print(tv, '09-menu')
  await clicar('Zerar cartas (80')
  await clicar('Confirmar')
  confere((await estado()).usadas.length === 0, 'zerar cartas')

  // celular: código inválido, tela do jogo no celular
  await celular.goto(`${URL_LOCAL}/#/c/XXXXXX`)
  confere((await celular.getByText('Não achei essa carta').count()) === 1, 'código inválido')
  await celular.goto(URL_LOCAL)
  await print(celular, '11-celular-inicio')
  await celular.getByRole('button', { name: 'Começar partida' }).waitFor()
  await celular.waitForTimeout(400)
  await celular.getByRole('button', { name: 'Começar partida' }).click()
  await print(celular, '12-celular-jogo')
  const largura = await celular.evaluate(() => document.querySelector('.fundo').scrollWidth - innerWidth)
  confere(largura <= 1, 'celular sem rolagem lateral')
  confere(erros.length === 0, `sem erros no console (${erros.join(' | ')})`)
} catch (err) {
  falhas.push(err.message.split('\n').slice(0, 6).join(' '))
  await tv.screenshot({ path: `${PRINTS}/erro.png` })
} finally {
  await navegador.close()
  process.kill(-servidor.pid)
}

console.log(`${ok} conferências ok, ${falhas.length} falhas`)
falhas.forEach((f) => console.log(' x', f))
process.exit(falhas.length ? 1 : 0)
