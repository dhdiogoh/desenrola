// Ordem das letras: P | O | A | D | L | M
// Depois do deploy, NÃO mude a ordem: o código do QR usa o índice.
const LINHAS = `
Pastor|Suspensório|Votar|Infinito|Esgrima|Bicho-preguiça
Elefante|Guarda-chuva|Bronzear|Sorte|Pokémon|Melancia
Freddie Mercury|Algema|Serrar|Destino|Matrix|Pimenta
Neymar|Saca-rolhas|Ajoelhar|Engarrafamento|Carnaval|Milho
Torre Eiffel|Vassoura|Barbear|Imposto|Star Wars|Trem
Piloto|Cadeira de rodas|Escalar|Gravidade|Esqueceram de Mim|Submarino
Tim Maia|Seringa|Frear|Fofoca|Boliche|Zumbi
Faustão|Pente|Brigar|Rotina|Piratas do Caribe|Pastel
Poodle|Luva de boxe|Remar|Terremoto|Barbie|Ovo
Bob Esponja|Bengala|Grampear|Barulho|Fórmula 1|Espantalho
Porco|Garrafa|Depilar|Dor de cotovelo|Xadrez|Cobra
Garçom|Sofá|Arremessar|Miopia|Circo|Neve
Anitta|Rede|Tropeçar|Pé-frio|Montanha-russa|Caverna
Cirurgião|Espelho|Esconder|Olho gordo|Skate|Café
Sobrancelha|Orelhão|Desmaiar|Gambiarra|Baralho|Casamento
Tiririca|Fósforo|Explodir|Saudade|Esconde-esconde|Arca de Noé
Cachorro|Barbeador|Tremer|Paciência|Sumô|Vulcão
Umbigo|Controle remoto|Sambar|Jeitinho brasileiro|Sinuca|Elevador
Coruja|Paraquedas|Comemorar|Dívida|Titanic|Coxinha
Onça-pintada|Dado|Descascar|Eco|Natação|Múmia
Silvio Santos|Televisão|Plantar bananeira|Inveja|Vôlei|Cemitério
Gato|Cartola|Cochichar|Perdão|Karaokê|Açaí
Capivara|Panela|Gargalhar|Futuro|Batman|Dragão
Roberto Carlos|Papel higiênico|Tomar banho|Dúvida|E.T.|Pipoca
Mickey Mouse|Escova de dentes|Rebocar|Fotossíntese|Hipismo|Cebola
Macaco|Perfume|Procurar|Inflação|Piquenique|Caminhão de lixo
Ayrton Senna|Micro-ondas|Pular corda|Seca|Branca de Neve|Mosquito
Galvão Bueno|Muleta|Rezar|Vazio|O Máskara|Prisão
Cavalo|Lupa|Suar|Herança|Turma da Mônica|Brigadeiro
Girafa|Xícara|Soluçar|Justiça|Tropa de Elite|Vampiro
Seu Madruga|Sabonete|Espremer|Falência|Shrek|Praia
Vaca|Chave de fenda|Maquiar|Superstição|Boxe|Feijoada
Bigode|Cadeado|Fugir|Vergonha|Os Vingadores|Igreja
Careca|Lâmpada|Espirrar|Segredo|A Praça é Nossa|Bruxa
Rainha|Despertador|Fritar|Amnésia|Super Mario|Semáforo
Ana Maria Braga|Lanterna|Rebolar|Aposentadoria|Ginástica artística|Pirâmide
Maracanã|Liquidificador|Roncar|Arrepio|Procurando Nemo|Hospital
Mercado Ver-o-Peso|Prego|Escorregar|Ficar de vela|Queimada|Dinossauro
Chapeuzinho Vermelho|Serrote|Paquerar|Tontura|Bingo|Sereia
Ivete Sangalo|Furadeira|Pedalar|Prejuízo|Cinderela|Robô
Cabeleireiro|Apito|Assobiar|Conselho|Malhação|Ambulância
Zebra|Violão|Fotografar|Exagero|Velozes e Furiosos|Escola
Tubarão-martelo|Martelo|Imitar|Ironia|Kung Fu Panda|Helicóptero
Salva-vidas|Faca|Mastigar|Sombra|Peteca|Aranha
Cozinheiro|Pipa|Espreguiçar|Evolução|Show de rock|Cristo Redentor
Jacaré|Guitarra|Varrer|Orgulho|Toy Story|Tacacá
Juiz de futebol|Toalha|Reclamar|Pesadelo|Os Trapalhões|Borboleta
Cebolinha|Ventilador|Temperar|Telepatia|Futebol de sabão|Pizza
Leão|Tomada|Morder|Corrupção|A Era do Gelo|Davi e Golias
Dentista|Mochila|Equilibrar|Ressaca|Videogame|Coco
Mulher-Maravilha|Fone de ouvido|Espionar|Ciúme|Tênis|Churrasco
Bombeiro|Travesseiro|Cabecear|Eclipse|O Rei Leão|Aeroporto
Zeca Pagodinho|Balde|Hipnotizar|Ansiedade|Castelo Rá-Tim-Bum|Formiga
Saci-Pererê|Binóculo|Escovar os dentes|Azar|Cabo de guerra|Abacaxi
Ronaldinho Gaúcho|Ralador|Dublar|Mão de vaca|Harry Potter|Cachoeira
Tartaruga|Berço|Digitar|Maré|Homem-Aranha|Queijo
Mágico|Geladeira|Cavar|Enchente|Aladdin|Farmácia
Joelma|Batom|Afundar|Mentira|Avenida Brasil|Deserto
Papai Noel|Termômetro|Bocejar|Velocidade|Carrossel|Avião
Pinguim|Frigideira|Pescar|Energia|Acampamento|Relâmpago
Palhaço|Capacete|Dirigir|Passado|Teatro|Aniversário
Charlie Chaplin|Computador|Estacionar|Burocracia|Dominó|Baleia
Urubu|Peneira|Empurrar|Promoção|King Kong|Banana
Michael Jackson|Parafuso|Derreter|Liberdade|Arco e flecha|Barata
Caranguejo|Extintor|Engasgar|Cara de pau|Pingue-pongue|Arco-íris
Astronauta|Escada|Congelar|Promessa|Capoeira|Ponte
Pinóquio|Microfone|Mergulhar|Insônia|Jurassic Park|Sorvete
Arara|Vela|Costurar|Vingança|O Auto da Compadecida|Lua
Canguru|Câmera|Ordenhar|Coincidência|Basquete|Castelo
Camelo|Tesoura|Coçar|Quarentena|Golfe|Morcego
Goleiro|Secador|Pintar|Puxa-saco|Amarelinha|Estátua
Pavão|Mala|Assoprar|Alergia|Big Brother Brasil|Foguete
Chaves|Chinelo|Marchar|Greve|Surfe|Tesouro
Polvo|Bússola|Lamber|Vestibular|Os Simpsons|Carro de som
Miss|Gravata|Martelar|Furacão|Scooby-Doo|Lobisomem
Galinha|Carteira|Telefonar|Coragem|Cinema|Flanelinha
Sapo|Patins|Vomitar|Traição|Festa junina|Extraterrestre
Mônica|Brinco|Engatinhar|Pagar mico|Judô|Tatuagem
Pinscher|Âncora|Embrulhar|Preguiça|Tom e Jerry|Fantasma
Raul Seixas|Fogão|Cumprimentar|Democracia|Frozen|Ilha
`

export const CARTAS: string[][] = LINHAS.trim().split('\n').map((l) => l.split('|'))
