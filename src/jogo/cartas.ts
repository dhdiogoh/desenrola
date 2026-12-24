// Ordem das letras: P | O | A | D | L | M
// Depois do deploy, NÃO mude a ordem: o código do QR usa o índice.
const LINHAS = `
Neymar|Pau de selfie|Trocar o pneu|Pagar mico|Titanic|Arca de Noé
Silvio Santos|Desentupidor|Fugir de um cachorro|Dor de cotovelo|O Rei Leão|Pastel de feira
Michael Jackson|Cadeira de praia|Tirar selfie|Fila do banco|Homem-Aranha|Davi e Golias
Chaves|Secador de cabelo|Costurar|Ressaca|Avenida Brasil|Galinha Pintadinha
Torre Eiffel|Guarda-chuva|Escovar os dentes|Saudade|Frozen|Churrasco
Xuxa|Panela de pressão|Rebolar|Climão|Toy Story|Selfie no elevador
Pelé|Controle remoto|Ninar|Vergonha alheia|Shrek|Cristo Redentor
Faustão|Chinelo|Desmaiar|Puxa-saco|Harry Potter|Feijoada
Ronaldinho Gaúcho|Ventilador|Chorar cortando cebola|Mão de vaca|Procurando Nemo|Carro de som
Anitta|Liquidificador|Dançar forró|Pão-duro|Chiquititas|Moisés no mar Vermelho
Ivete Sangalo|Escada rolante|Varrer|Fofoca|Tropa de Elite|Pipoca de micro-ondas
Roberto Carlos|Espelho|Espirrar|Engarrafamento|O Auto da Compadecida|Açaí
Mr. Bean|Vassoura|Dirigir na lama|Boleto atrasado|Os Trapalhões|Flanelinha
Charlie Chaplin|Rede de dormir|Pescar|Segunda-feira|Jurassic Park|Vendedor de picolé
Elvis Presley|Óculos escuros|Roncar|Olho gordo|Star Wars|Bicho-preguiça
Ayrton Senna|Capacete|Surfar|Amor à primeira vista|Velozes e Furiosos|Cafuné
Gugu|Máquina de lavar|Patinar|Cara de pau|A Bela e a Fera|Ovo frito
Ana Maria Braga|Fogão|Bocejar|Dar um bolo|Branca de Neve|Louro José
Luciano Huck|Geladeira|Assaltar a geladeira|Ficar de vela|Cinderela|Caldeirão
Rodrigo Faro|Peruca|Desfilar na passarela|Sem noção|Aladdin|Lâmpada mágica
Whindersson Nunes|Celular descarregado|Assobiar|Influenciador|Os Vingadores|Meme
Gisele Bündchen|Batom|Dormir|TPM|Barbie|Salão de beleza
Zeca Pagodinho|Churrasqueira|Soluçar|Ressaca de festa|Homem de Ferro|Pagode
Tiririca|Urna eletrônica|Votar|Promessa de político|Batman|Palanque
Albert Einstein|Lousa|Remar|Vestibular|Superman|Recuperação na escola
Monalisa|Pincel|Posar para uma foto|Perrengue|Madagascar|Estátua viva
Papa Francisco|Sino|Rezar de joelhos|Fé|A Era do Gelo|Casamento na roça
Mickey Mouse|Ratoeira|Subir na cadeira|Medo de escuro|Tom e Jerry|Queijo coalho
Bob Esponja|Esponja de louça|Espreguiçar|Preguiça|Peppa Pig|Abacaxi
Scooby-Doo|Lanterna|Tropeçar|Susto|Ghostbusters|Casa mal-assombrada
Pikachu|Tomada|Meditar|Falta de energia|Pokémon|Vela acesa
Mônica|Coelho de pelúcia|Gargalhar|Dentuça|Turma da Mônica|Melancia
Cebolinha|Guarda-roupa|Se esconder|Língua presa|Os Incríveis|Plano infalível
Saci-Pererê|Cachimbo|Pular num pé só|Redemoinho|Sítio do Picapau Amarelo|Assombração
Curupira|Bússola|Engatinhar|Pegadinha|Castelo Rá-Tim-Bum|Boto
Iemanjá|Barco a remo|Pular sete ondas|Superstição|Moana|Sereia
Tarzan|Corda|Bater no peito|Selva de pedra|King Kong|Banana
Zorro|Espada|Andar a cavalo|Justiça|Piratas do Caribe|Tapa-olho
Robin Hood|Arco e flecha|Escalar|Imposto de renda|Malhação|Academia
Sherlock Holmes|Lupa|Cochichar|Desconfiança|Missão Impossível|Impressão digital
Freddie Mercury|Microfone|Cantar no chuveiro|Desafinado|Grease|Banda de rock
Beyoncé|Salto alto|Fazer coreografia|Diva|High School Musical|Fone de ouvido
Messi|Chuteira|Fazer um gol|Impedimento|Esqueceram de Mim|Cartão vermelho
Usain Bolt|Cronômetro|Correr do ônibus|Atraso|Forrest Gump|Ponto de ônibus
Gusttavo Lima|Violão|Fazer serenata|Sofrência|Dois Filhos de Francisco|Modão
Joelma|Bota de cano alto|Bater o cabelo|Tecnobrega|Kung Fu Panda|Círio de Nazaré
Dona Florinda|Rolinho de cabelo|Dar um tapa|Barraco|Rebelde|Bolo de chocolate
Seu Madruga|Balde|Pedalar|Aluguel atrasado|Carrossel|Sanduíche de presunto
Capitão Nascimento|Apito|Marchar|Pressão no trabalho|Cidade de Deus|Quartel
Carmen Miranda|Cesta de frutas|Sambar|Gingado|Rio|Escola de samba
Santos Dumont|Avião de papel|Decolar|Turbulência|E.T.|Disco voador
Princesa Isabel|Coroa|Tricotar|Liberdade|Encantada|Carruagem
Dom Pedro|Capa|Levantar a espada|Independência|Coração Valente|Grito do Ipiranga
Papai Noel|Chaminé|Embrulhar um presente|Amigo da onça|O Grinch|Panetone
Jesus Cristo|Cruz|Andar sobre as águas|Milagre|O Príncipe do Egito|Santa ceia
Sansão|Tesoura|Cortar o cabelo|Força de vontade|Hércules|Haltere
Noé|Martelo|Cavar|Dilúvio|Vida de Inseto|Pomba branca
Adão e Eva|Maçã|Mastigar|Arrependimento|A Origem|Cobra
Jonas|Âncora|Nadar|Desobediência|Free Willy|Baleia
Capivara|Boia|Mergulhar|Paz e amor|Avatar|Parque aquático
Galvão Bueno|Televisão|Gritar|Haja coração|Creed|Pênalti
Chacrinha|Buzina|Tocar campainha|Barulho|Os Simpsons|Sofá
Jô Soares|Caneca|Hipnotizar|Insônia|Matrix|Gravata borboleta
Fátima Bernardes|Jornal|Apresentar o telejornal|Fake news|Jumanji|Jogo de tabuleiro
Marilyn Monroe|Vestido rodado|Cozinhar|Charme|Dirty Dancing|Ventania
Drácula|Alho|Morder o pescoço|Pesadelo|Crepúsculo|Morcego
Frankenstein|Parafuso|Andar como zumbi|Gambiarra|Monstros S.A.|Choque de realidade
Mulher-Maravilha|Bracelete|Rodopiar|Girl power|Lilo e Stitch|Laço
Pinóquio|Serrote|Contar uma mentira|Nariz empinado|Gato de Botas|Boneco de madeira
Peter Pan|Gancho|Voar|Não querer crescer|Up: Altas Aventuras|Balões
Chapeuzinho Vermelho|Cesta de piquenique|Colher flores|Falar com estranhos|Os Três Porquinhos|Lobo mau
Rapunzel|Pente|Fazer uma trança|Dia de cabelo ruim|Enrolados|Torre do castelo
Rainha Elizabeth|Xícara de chá|Acenar para o povo|Etiqueta|The Voice|Cadeira giratória
Paulo Gustavo|Telefone fixo|Dar bronca no filho|Coração de mãe|Minha Mãe é uma Peça|Bobes
Lázaro Ramos|Claquete|Atuar numa cena|Plateia vazia|Ó Paí, Ó|Carnaval
Renato Aragão|Carrinho de supermercado|Escorregar na casca|Trapalhada|Big Brother Brasil|Paredão
Didi Mocó|Escada|Levar um tombo|Desastrado|A Praça é Nossa|Banco da praça
Sonic|Tênis|Amarrar o cadarço|Pressa|Super Mario|Cogumelo
Godzilla|Capa de chuva|Pisar em uma poça|Destruição|Transformers|Caminhão de lixo
Sandy e Junior|Fita cassete|Cantar em dupla|Nostalgia|Carga Pesada|Vamos pular
`

export const CARTAS: string[][] = LINHAS.trim().split('\n').map((l) => l.split('|'))
