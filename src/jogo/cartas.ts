// Ordem das letras: P | O | A | D | L | M
// Depois do deploy, NÃO mude a ordem: o código do QR usa o índice.
const LINHAS = `
Papai Noel|Sino|Embrulhar um presente|Saudade|Amigo secreto|Panetone
Rena|Pisca-pisca|Montar a árvore|Esperança|Ceia de Natal|Boneco de neve
Presépio|Guirlanda|Acender uma vela|Gratidão|Coral de Natal|Peru assado
Anjo|Chaminé|Descer pela chaminé|Generosidade|Cartinha para o Noel|Rabanada
Três Reis Magos|Saco de presentes|Pendurar a meia|União|Auto de Natal|Estrela-guia
Pastor de ovelhas|Trenó|Cantar uma música|Milagre|Foto em família|Manjedoura
Belém do Pará|Castiçal|Fazer um brinde|Ansiedade|Contagem regressiva|Farofa
Duende|Bola de enfeite|Abraçar alguém|Paciência|Decorar a casa|Uva-passa
Onça-pintada|Guarda-chuva|Escovar os dentes|Fofoca|Pular corda|Arco-íris
Boto-cor-de-rosa|Panela de pressão|Varrer o chão|Preguiça matinal|Carimbó|Açaí
Capivara|Ventilador|Pescar|Engarrafamento|Boi-bumbá|Vulcão
Tucano|Rede de dormir|Lavar a louça|Apagão|Festa junina|Tacacá
Girafa|Escada|Dirigir|Dieta|Esconde-esconde|Coqueiro
Elefante|Tesoura|Cortar o cabelo|Promoção|Amarelinha|Pão de queijo
Pinguim|Relógio|Tomar banho|Senha esquecida|Queimada|Foguete
Jacaré|Chinelo|Amarrar o sapato|Sonho|Piquenique|Brigadeiro
Macaco|Liquidificador|Pintar a parede|Silêncio|Cinema|Castelo de areia
Leão|Óculos|Espirrar|Memória|Videogame|Pipoca
Tartaruga|Mochila|Andar de bicicleta|Segredo|Praia|Cachoeira
Cristo Redentor|Chave|Subir na árvore|Gravidade|Acampamento|Sorvete
Polvo|Travesseiro|Roncar|Vergonha|Dominó|Lua cheia
Coruja|Escova de cabelo|Fritar um ovo|Inveja|Xadrez|Abacaxi
Canguru|Ferro de passar|Plantar uma flor|Inflação|Boliche|Ponte
Sapo|Vassoura|Digitar no celular|Astronauta|Karaokê|Cacto
Zebra|Controle remoto|Bocejar|Democracia|Bambolê|Farol
Camelo|Lanterna|Nadar de costas|Arqueólogo|Surfe|Igreja
Borboleta|Martelo|Costurar um botão|Eco|Vôlei|Melancia
Formiga|Binóculo|Escalar uma montanha|Sombra|Quebra-cabeça|Ilha deserta
Dentista|Garfo|Fazer cócegas|Fuso horário|Patinação|Submarino
Bombeiro|Guarda-roupa|Trocar uma fralda|Orgulho|Circo|Moinho de vento
Palhaço|Geladeira|Assoprar velas|Liberdade|Jogo de argolas|Balão
Cozinheiro|Fogão|Amassar o pão|Intuição|Corrida de saco|Cogumelo
Sereia|Espelho|Passar maquiagem|Déjà vu|Cabo de guerra|Pirâmide
Pirata|Âncora|Remar um barco|Meteorologia|Parque de diversões|Tesouro escondido
Bailarina|Sapatilha|Dar uma cambalhota|Sonâmbulo|Frevo|Bolha de sabão
Carteiro|Envelope|Tocar a campainha|Burocracia|Passeio de barco|Vaga-lume
Rio Amazonas|Canoa|Atravessar a rua|Reflexo|Pingue-pongue|Sanduíche
Padeiro|Forno|Lamber um picolé|Nostalgia|Bingo|Robô
Minhoca|Regador|Regar o jardim|Economia|Jardinagem|Dragão
Fazendeiro|Balde|Ordenhar uma vaca|Honestidade|Cavalgada|Espantalho
Professor|Lápis|Apontar o lápis|Imaginação|Desenho animado|Dinossauro
Médico|Termômetro|Tossir|Alergia|Caminhada|Ambulância
Mágico|Cartola|Desaparecer|Ilusão de ótica|Teatro|Coelho
Jardineiro|Carrinho de mão|Cavar um buraco|Fotossíntese|Rapel|Caracol
Goleiro|Luva|Defender um pênalti|Torcida organizada|Futebol de botão|Troféu
Mergulhador|Máscara de mergulho|Prender a respiração|Pressa|Stand up paddle|Cavalo-marinho
Motorista de ônibus|Volante|Frear de repente|Trabalho em equipe|Excursão|Semáforo
Cantor de ópera|Microfone|Aplaudir de pé|Timidez|Show de talentos|Violino
Astrônomo|Telescópio|Contar estrelas|Infinito|Planetário|Cometa
Manicure|Lixa de unha|Pintar as unhas|Vaidade|Spa|Joaninha
Noiva|Aliança|Jogar o buquê|Compromisso|Festa de casamento|Bolo de três andares
Bebê|Chupeta|Engatinhar|Inocência|Caixa de areia|Mamadeira
Vovó|Agulha de tricô|Fazer crochê|Sabedoria|Álbum de fotos|Cadeira de balanço
Ratinho|Ratoeira|Roer queijo|Desconfiança|Teatro de fantoches|Queijo coalho
Mosquito|Raquete elétrica|Coçar as costas|Insônia|Noite de pijama|Repelente
Arara-azul|Poleiro|Bater as asas|Extinção|Observar pássaros|Floresta
Vaqueiro|Berrante|Laçar um boi|Seca no sertão|Vaquejada|Mandacaru
Jangadeiro|Jangada|Puxar a rede|Maré baixa|Passeio de buggy|Água de coco
Feirante|Carrinho de feira|Pechinchar|Troco errado|Conversa na calçada|Caldo de cana
Ribeirinho|Paneiro|Subir no açaizeiro|Chuva das duas|Banho de igarapé|Maniçoba
Sorveteiro|Casquinha|Derreter|Calor de rachar|Guerra de água|Cupuaçu
Garçom|Bandeja|Equilibrar pratos|Gorjeta|Rodízio de pizza|Lasanha
Lixeiro|Caçamba|Reciclar garrafas|Poluição|Mutirão|Planeta Terra
Pintor famoso|Cavalete|Desenhar um retrato|Abstrato|Museu|Moldura
Camaleão|Pincel|Se camuflar|Disfarce|Caça ao tesouro|Mapa antigo
Porco-espinho|Alfinete|Encher uma bexiga|Arrepio|Festa de aniversário|Língua de sogra
Cegonha|Berço|Ninar um bebê|Responsabilidade|Chá de bebê|Ursinho de pelúcia
Flamingo|Boia|Ficar num pé só|Equilíbrio|Piscina|Protetor solar
Morcego|Capacete|Plantar bananeira|Radar|Trilha na mata|Caverna
Beija-flor|Peneira|Coar um café|Metamorfose|Café da tarde|Tapioca
Cachorro|Coleira|Passear com o pet|Lealdade|Banho de chuva|Osso
Gato|Novelo de lã|Ronronar|Curiosidade|Pintura de rosto|Aquário
Baleia|Mangueira|Esguichar água|Profundidade|Cruzeiro|Iceberg
Abelha|Colher de pau|Mexer a panela|Colmeia|Fogueira de São João|Mel
Galo|Despertador|Acordar atrasado|Pontualidade|Alvorada|Cuscuz
Papagaio|Telefone antigo|Imitar uma voz|Sotaque|Trava-língua|Pirulito
Pato|Capa de chuva|Pular na poça|Enchente|Patinete|Galocha
Urso-polar|Cachecol|Tremer de frio|Aquecimento global|Descer de tirolesa|Chocolate quente
Burrinho|Carroça|Empacar no caminho|Teimosia|Passeio de trenzinho|Cenoura
Porteiro|Interfone|Abrir a porta|Hospitalidade|Churrasco|Tapete de entrada
`

export const CARTAS: string[][] = LINHAS.trim().split('\n').map((l) => l.split('|'))
