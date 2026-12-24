# Traço & Gesto

Jogo de tabuleiro digital de mímica e desenho, 2 times, tema noite de Natal. Roda no computador ligado na TV; o celular só mostra a carta pelo QR. Vite + React + TypeScript, sem banco, sem login, deploy na Vercel.

O plano de execução, com as etapas e os testes, está em `docs/PLANO.md`. Siga a ordem e marque `[x]` ao concluir cada etapa.

## Com o Diogo
- Português do Brasil, respostas curtas e diretas, sem travessões. Isso vale também para os textos do jogo.
- O plano já foi aprovado para execução. Só pergunte se algo bloquear de verdade.

## Comandos
- `npm run dev`, `npm run build`, `npm run preview`
- `npm test`: Vitest (regras, cartas, código do QR)
- `npm run e2e`: Playwright em `e2e/partida.mjs`, contra o `preview`

Se o npm der `ENOTFOUND registry.npmjs.org` na sessão em nuvem, rode com `NO_PROXY=localhost no_proxy=localhost npm_config_noproxy=localhost npm install` (as três variáveis são necessárias). O acesso está liberado, mas precisa passar pelo proxy.

## Regras que não podem quebrar
1. **A tela principal nunca mostra a palavra antes do fim da rodada.** Nem no DOM, em `title`, `aria-label` ou `console`. Só `CartaCelular` e a fase `resultado` leem o texto das cartas.
2. **O QR leva só o código embaralhado** (`/#/c/XXXXXX`). Palavra, número da carta e letra nunca aparecem em claro na URL.
3. **O QR nunca aponta para localhost ou IP de rede local.** Sem endereço público, mostra um aviso no lugar do QR.
4. **Carta sorteada é carta gasta**, gravada no instante do sorteio. Nova partida, desfazer e trocar carta não devolvem carta. Só o botão separado zera, com confirmação.
5. **A ordem das cartas em `cartas.ts` não muda depois do deploy.** O código do QR usa o índice.
6. **A rota do celular não lê nem grava o localStorage da partida.**

## Arquitetura
- `src/jogo/`: lógica pura, sem React e sem DOM (exceto `loja.ts`). `regras.ts` tem o reducer. O sorteio acontece fora dele e entra pronto na ação.
- `src/jogo/loja.ts`: loja única com `useSyncExternalStore`. `despachar()` calcula, grava no localStorage de forma síncrona e só depois avisa a tela. Não salve estado por `useEffect`.
- Toda ação só vale na fase certa e leva o `rodadaId` (e o `cartaId`, se houver). Ação atrasada ou repetida é ignorada. É assim que o clique duplo é travado; botão desabilitado é só complemento.
- Animação é só visual. O resultado já está salvo antes de o dado rolar ou o peão andar, então recarregar no meio nunca muda nada.
- O palco tem 1920x1080 fixo e é escalado para caber na janela. Abaixo de 900px de largura, layout em coluna.
- O tabuleiro estático fica em camada própria. Não anime nada que use `feTurbulence`: isso trava a TV.

## Identidade
- O nome é "Traço & Gesto". Não use nome, logo, arte, layout ou cartas de jogo existente, inclusive na URL da Vercel.
- Cores em variáveis CSS (`src/estilo/tema.css`). Tipo de casa e time nunca dependem só da cor: sempre têm ícone ou nome.
- Texto na TV: mínimo de 28px no palco de 1920x1080.

## Git
- Trabalhe em `claude/great-lovelace-0f6eb9` e faça push nela. Não abra PR nem mexa na `main` sem o ok do Diogo.
- Nada de identificador de modelo em código, commit ou documentação.
