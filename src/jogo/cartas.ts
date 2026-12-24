// Ordem das letras: P | O | A | D | L | M
// Depois do deploy, NÃO mude a ordem: o código do QR usa o índice.
const LINHAS = `
Pastor|Pau de selfie|Trocar o pneu|Pagar mico|Titanic|Arca de Noé
Elefante|Desentupidor|Fugir de um cachorro|Dor de cotovelo|O Rei Leão|Pastel de feira
Luan Santana|Cadeira de praia|Tirar selfie|Fila do banco|Homem-Aranha|Davi e Golias
Neymar|Secador de cabelo|Costurar|Ressaca|Avenida Brasil|Galinha Pintadinha
Torre Eiffel|Guarda-chuva|Escovar os dentes|Saudade|Frozen|Churrasco
Piloto|Panela de pressão|Rebolar|Climão|Toy Story|Selfie no elevador
Tim Maia|Controle remoto|Ninar|Vergonha alheia|Shrek|Cristo Redentor
Faustão|Chinelo|Desmaiar|Puxa-saco|Harry Potter|Feijoada
Poodle|Ventilador|Chorar cortando cebola|Mão de vaca|Procurando Nemo|Carro de som
Bob Esponja|Liquidificador|Dançar forró|Pão-duro|Chiquititas|Moisés no mar Vermelho
Porco|Escada rolante|Varrer|Fofoca|Tropa de Elite|Pipoca de micro-ondas
Garçom|Espelho|Espirrar|Engarrafamento|O Auto da Compadecida|Açaí
Anitta|Vassoura|Dirigir na lama|Boleto atrasado|Os Trapalhões|Flanelinha
Cirurgião|Rede de dormir|Pescar|Segunda-feira|Jurassic Park|Vendedor de picolé
Sobrancelha|Óculos escuros|Roncar|Olho gordo|Star Wars|Bicho-preguiça
Tiririca|Capacete|Surfar|Amor à primeira vista|Velozes e Furiosos|Cafuné
Cachorro|Máquina de lavar|Patinar|Cara de pau|A Bela e a Fera|Ovo frito
Umbigo|Fogão|Bocejar|Dar um bolo|Branca de Neve|Louro José
Coruja|Geladeira|Assaltar a geladeira|Ficar de vela|Cinderela|Caldeirão
Onça-pintada|Peruca|Desfilar na passarela|Sem noção|Aladdin|Lâmpada mágica
Silvio Santos|Celular descarregado|Assobiar|Influenciador|Os Vingadores|Meme
Gato|Batom|Dormir|TPM|Barbie|Salão de beleza
Capivara|Churrasqueira|Soluçar|Ressaca de festa|Homem de Ferro|Pagode
Roberto Carlos|Urna eletrônica|Votar|Promessa de político|Batman|Palanque
Mickey Mouse|Lousa|Remar|Vestibular|Superman|Recuperação na escola
Macaco|Pincel|Posar para uma foto|Perrengue|Madagascar|Estátua viva
Ayrton Senna|Sino|Rezar de joelhos|Fé|A Era do Gelo|Casamento na roça
Galvão Bueno|Ratoeira|Subir na cadeira|Medo de escuro|Tom e Jerry|Queijo coalho
Cavalo|Esponja de louça|Espreguiçar|Preguiça|Peppa Pig|Abacaxi
Girafa|Lanterna|Tropeçar|Susto|Ghostbusters|Casa mal-assombrada
Seu Madruga|Tomada|Meditar|Falta de energia|Pokémon|Vela acesa
Vaca|Coelho de pelúcia|Gargalhar|Dentuça|Turma da Mônica|Melancia
Bigode|Guarda-roupa|Se esconder|Língua presa|Os Incríveis|Plano infalível
Careca|Cachimbo|Pular num pé só|Redemoinho|Sítio do Picapau Amarelo|Assombração
Rainha|Bússola|Engatinhar|Pegadinha|Castelo Rá-Tim-Bum|Boto
Ana Maria Braga|Barco a remo|Pular sete ondas|Superstição|Moana|Sereia
Maracanã|Corda|Bater no peito|Selva de pedra|King Kong|Banana
Mercado Ver-o-Peso|Espada|Andar a cavalo|Justiça|Piratas do Caribe|Tapa-olho
Chapeuzinho Vermelho|Arco e flecha|Escalar|Imposto de renda|Malhação|Academia
Ivete Sangalo|Lupa|Cochichar|Desconfiança|Missão Impossível|Impressão digital
Barriga|Microfone|Cantar no chuveiro|Desafinado|Grease|Banda de rock
Zebra|Salto alto|Fazer coreografia|Diva|High School Musical|Fone de ouvido
Tubarão-martelo|Chuteira|Fazer um gol|Impedimento|Esqueceram de Mim|Cartão vermelho
Nariz|Cronômetro|Correr do ônibus|Atraso|Forrest Gump|Ponto de ônibus
Cozinheiro|Violão|Fazer serenata|Sofrência|Dois Filhos de Francisco|Modão
Jacaré|Bota de cano alto|Bater o cabelo|Tecnobrega|Kung Fu Panda|Aparelhagem
Juiz de futebol|Rolinho de cabelo|Dar um tapa|Barraco|Rebelde|Bolo de chocolate
Cebolinha|Balde|Pedalar|Aluguel atrasado|Carrossel|Sanduíche de presunto
Leão|Apito|Marchar|Pressão no trabalho|Cidade de Deus|Quartel
Dentista|Cesta de frutas|Sambar|Gingado|Rio|Escola de samba
Mulher-Maravilha|Avião de papel|Decolar|Turbulência|E.T.|Disco voador
Bombeiro|Coroa|Tricotar|Liberdade|Encantada|Carruagem
Zeca Pagodinho|Capa|Levantar a espada|Independência|Coração Valente|Grito do Ipiranga
Saci-Pererê|Chaminé|Embrulhar um presente|Amigo da onça|O Grinch|Panetone
Ronaldinho Gaúcho|Cruz|Andar sobre as águas|Milagre|O Príncipe do Egito|Santa ceia
Tartaruga|Tesoura|Cortar o cabelo|Força de vontade|Hércules|Haltere
Joelho|Martelo|Cavar|Dilúvio|Vida de Inseto|Pomba branca
Joelma|Maçã|Mastigar|Arrependimento|A Origem|Cobra
Papai Noel|Âncora|Nadar|Desobediência|Free Willy|Baleia
Pinguim|Boia|Mergulhar|Paz e amor|Avatar|Parque aquático
Palhaço|Televisão|Gritar|Haja coração|Creed|Pênalti
Gusttavo Lima|Buzina|Tocar campainha|Barulho|Os Simpsons|Sofá
Urubu|Caneca|Hipnotizar|Insônia|Matrix|Gravata borboleta
Michael Jackson|Jornal|Apresentar o telejornal|Fake news|Jumanji|Jogo de tabuleiro
Caranguejo|Vestido rodado|Cozinhar|Charme|Dirty Dancing|Ventania
Jesus Cristo|Alho|Morder o pescoço|Pesadelo|Crepúsculo|Morcego
Pinóquio|Parafuso|Andar como zumbi|Gambiarra|Monstros S.A.|Choque de realidade
Arara|Bracelete|Rodopiar|Girl power|Lilo e Stitch|Laço
Canguru|Serrote|Contar uma mentira|Nariz empinado|Gato de Botas|Boneco de madeira
Camelo|Gancho|Voar|Não querer crescer|Up: Altas Aventuras|Balões
Prefeito|Cesta de piquenique|Colher flores|Falar com estranhos|Os Três Porquinhos|Lobo mau
Pavão|Pente|Fazer uma trança|Dia de cabelo ruim|Enrolados|Torre do castelo
Chaves|Xícara de chá|Acenar para o povo|Etiqueta|The Voice|Cadeira giratória
Polvo|Telefone fixo|Dar bronca no filho|Coração de mãe|Minha Mãe é uma Peça|Bobes
Miss|Claquete|Atuar numa cena|Plateia vazia|Ó Paí, Ó|Carnaval
Galinha|Carrinho de supermercado|Escorregar na casca|Trapalhada|Big Brother Brasil|Paredão
Sapo|Escada|Levar um tombo|Desastrado|A Praça é Nossa|Banco da praça
Mônica|Tênis|Amarrar o cadarço|Pressa|Super Mario|Cogumelo
Pinscher|Capa de chuva|Pisar em uma poça|Destruição|Transformers|Caminhão de lixo
Raul Seixas|Fita cassete|Cantar em dupla|Nostalgia|Carga Pesada|Vamos pular
`

export const CARTAS: string[][] = LINHAS.trim().split('\n').map((l) => l.split('|'))
