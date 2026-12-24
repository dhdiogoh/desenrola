// Ordem das letras: P | O | A | D | L | M
// Depois do deploy, NÃO mude a ordem: o código do QR usa o índice.
const LINHAS = `
Neymar|Pau de selfie|Trocar o pneu|Pagar mico|Titanic|Arca de Noé
Silvio Santos|Desentupidor|Fugir de um cachorro|Dor de cotovelo|O Rei Leão|Pastel de feira
Michael Jackson|Cadeira de praia|Tirar selfie|Fila do banco|Homem-Aranha|Davi e Golias
Chaves|Secador de cabelo|Passar trote|Ressaca|Avenida Brasil|Galinha Pintadinha
Torre Eiffel|Guarda-chuva|Escovar os dentes|Saudade|Frozen|Churrasco
Xuxa|Panela de pressão|Andar de salto alto|Climão|Toy Story|Selfie no elevador
Pelé|Controle remoto|Trocar fralda|Vergonha alheia|Shrek|Cristo Redentor
Faustão|Chinelo|Matar uma barata|Puxa-saco|Harry Potter|Feijoada
Ronaldinho Gaúcho|Ventilador|Chorar cortando cebola|Mão de vaca|Procurando Nemo|Carro de som
Anitta|Liquidificador|Dançar forró|Pão-duro|Chiquititas|Moisés no mar Vermelho
Ivete Sangalo|Escada rolante|Passar roupa|Fofoca|Tropa de Elite|Pipoca de micro-ondas
Roberto Carlos|Espelho|Fazer a barba|Engarrafamento|O Auto da Compadecida|Açaí
Mr. Bean|Vassoura|Dirigir na lama|Boleto atrasado|Os Trapalhões|Flanelinha
Charlie Chaplin|Rede de dormir|Pescar|Segunda-feira|Jurassic Park|Vendedor de picolé
Elvis Presley|Óculos escuros|Depilar a perna|Olho gordo|Star Wars|Bicho-preguiça
Ayrton Senna|Capacete|Trocar uma lâmpada|Amor à primeira vista|Velozes e Furiosos|Cafuné
Gugu|Máquina de lavar|Lavar o cachorro|Cara de pau|A Bela e a Fera|Ovo frito
Ana Maria Braga|Fogão|Virar uma panqueca|Dar um bolo|Branca de Neve|Louro José
Luciano Huck|Geladeira|Assaltar a geladeira|Ficar de vela|Cinderela|Caldeirão
Rodrigo Faro|Peruca|Desfilar na passarela|Sem noção|Aladdin|Lâmpada mágica
Whindersson Nunes|Celular descarregado|Gravar um vídeo|Influenciador|Os Vingadores|Meme
Gisele Bündchen|Batom|Passar maquiagem|TPM|Barbie|Salão de beleza
Zeca Pagodinho|Churrasqueira|Abrir uma garrafa|Ressaca de festa|Homem de Ferro|Pagode
Tiririca|Urna eletrônica|Votar|Promessa de político|Batman|Palanque
Albert Einstein|Lousa|Colar na prova|Vestibular|Superman|Recuperação na escola
Monalisa|Pincel|Posar para uma foto|Perrengue|Madagascar|Estátua viva
Papa Francisco|Sino|Rezar de joelhos|Fé|A Era do Gelo|Casamento na roça
Mickey Mouse|Ratoeira|Subir na cadeira|Medo de escuro|Tom e Jerry|Queijo coalho
Bob Esponja|Esponja de louça|Lavar a louça|Preguiça|Peppa Pig|Abacaxi
Scooby-Doo|Lanterna|Andar na ponta do pé|Susto|Ghostbusters|Casa mal-assombrada
Pikachu|Tomada|Levar um choque|Falta de energia|Pokémon|Vela acesa
Mônica|Coelho de pelúcia|Girar e arremessar|Dentuça|Turma da Mônica|Melancia
Cebolinha|Guarda-roupa|Se esconder|Língua presa|Os Incríveis|Plano infalível
Saci-Pererê|Cachimbo|Pular num pé só|Redemoinho|Sítio do Picapau Amarelo|Assombração
Curupira|Bússola|Andar de costas|Pegadinha|Castelo Rá-Tim-Bum|Boto
Iemanjá|Barco a remo|Pular sete ondas|Superstição|Moana|Sereia
Tarzan|Corda|Bater no peito|Selva de pedra|King Kong|Banana
Zorro|Espada|Andar a cavalo|Justiça|Piratas do Caribe|Tapa-olho
Robin Hood|Arco e flecha|Mirar num alvo|Imposto de renda|Malhação|Academia
Sherlock Holmes|Lupa|Procurar as chaves|Desconfiança|Missão Impossível|Impressão digital
Freddie Mercury|Microfone|Cantar no chuveiro|Desafinado|Grease|Banda de rock
Beyoncé|Salto alto|Fazer coreografia|Diva|High School Musical|Fone de ouvido
Messi|Chuteira|Fazer um gol|Impedimento|Esqueceram de Mim|Cartão vermelho
Usain Bolt|Cronômetro|Correr do ônibus|Atraso|Forrest Gump|Ponto de ônibus
Gusttavo Lima|Violão|Fazer serenata|Sofrência|Dois Filhos de Francisco|Modão
Joelma|Bota de cano alto|Bater o cabelo|Tecnobrega|Kung Fu Panda|Círio de Nazaré
Dona Florinda|Rolinho de cabelo|Dar um tapa|Barraco|Rebelde|Bolo de chocolate
Seu Madruga|Balde|Pintar a parede|Aluguel atrasado|Carrossel|Sanduíche de presunto
Capitão Nascimento|Apito|Fazer flexão|Pressão no trabalho|Cidade de Deus|Quartel
Carmen Miranda|Cesta de frutas|Sambar|Gingado|Rio|Escola de samba
Santos Dumont|Avião de papel|Decolar|Turbulência|E.T.|Disco voador
Princesa Isabel|Coroa|Assinar um documento|Liberdade|Encantada|Carruagem
Dom Pedro|Capa|Levantar a espada|Independência|Coração Valente|Grito do Ipiranga
Papai Noel|Chaminé|Embrulhar um presente|Amigo da onça|O Grinch|Panetone
Jesus Cristo|Cruz|Andar sobre as águas|Milagre|O Príncipe do Egito|Santa ceia
Sansão|Tesoura|Cortar o cabelo|Força de vontade|Hércules|Haltere
Noé|Martelo|Construir uma casa|Dilúvio|Vida de Inseto|Pomba branca
Adão e Eva|Maçã|Morder uma fruta|Arrependimento|A Origem|Cobra
Jonas|Âncora|Nadar|Desobediência|Free Willy|Baleia
Capivara|Boia|Boiar na piscina|Paz e amor|Avatar|Parque aquático
Galvão Bueno|Televisão|Narrar um jogo|Haja coração|Creed|Pênalti
Chacrinha|Buzina|Tocar campainha|Barulho|Os Simpsons|Sofá
Jô Soares|Caneca|Entrevistar alguém|Insônia|Matrix|Gravata borboleta
Fátima Bernardes|Jornal|Apresentar o telejornal|Fake news|Jumanji|Jogo de tabuleiro
Marilyn Monroe|Vestido rodado|Mandar beijo|Charme|Dirty Dancing|Ventania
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
