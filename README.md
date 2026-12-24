# Desenrola

Jogo de tabuleiro digital de mímica e desenho para jogar em família na TV. Dois times, 40 casas, a carta aparece no celular pelo QR code.

## Rodar
```bash
npm install
npm run dev      # http://localhost:5173
npm test         # regras, cartas e código do QR
npm run e2e      # partida completa no navegador (precisa do Playwright)
```
O QR só funciona com endereço público. No computador, sem publicar, o jogo mostra um aviso no lugar dele.

## Publicar na Vercel
1. Leve o código para a branch `main`.
2. Em vercel.com: **Add New > Project** e importe `dhdiogoh/desenrola`.
3. Framework **Vite**, resto no padrão, **Deploy**.
4. Abra o domínio de produção (não o link de preview). Se o jogo avisar que falta endereço, crie a variável `VITE_PUBLIC_URL` com o domínio e faça **Redeploy**.

## Antes de começar a jogar
- Abra na TV e use **Menu > Tela cheia**.
- Escaneie um QR com um celular usando 4G.
- Confira o som na TV.

## Como joga
Espaço avança a ação principal. No **Menu**: desfazer, corrigir posição e vez, nova partida e zerar cartas usadas.
