import '@fontsource/bowlby-one/400.css'
import '@fontsource/figtree/500.css'
import '@fontsource/figtree/800.css'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './estilo/tema.css'
import './estilo/jogo.css'
import './estilo/celular.css'

createRoot(document.getElementById('raiz')!).render(<App />)
