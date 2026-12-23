// Ticket Black: dados de exemplo. Pessoas, preços, viagens e ofertas são fictícios.
const HOJE=new Date();HOJE.setHours(0,0,0,0);
const maisDias=n=>{const d=new Date(HOJE);d.setDate(d.getDate()+n);return d};
const dm=d=>d.toLocaleDateString('pt-BR',{day:'numeric',month:'short'}).replace('.','').replace(' de ',' ');
const dmy=d=>dm(d)+' '+d.getFullYear();

const GENTE={
 matheus:{n:'Mateus Vinícius',u:'mateusvim',f:'m_avatar',v:1,bio:'Ecossistema Ticket Black. Viagens, emissões, hotéis e mentoria para você aproveitar as suas milhas.',c:'Brasil',pal:4812},
 camila:{n:'Camila Rocha',u:'camilarocha',f:'f1',bio:'Colecionando carimbos desde 2019.',c:'Belo Horizonte',pal:186},
 leo:{n:'Leonardo Prado',u:'leoprado',f:'f12',bio:'Engenheiro durante a semana, mochila no fim dela.',c:'São Paulo',pal:341},
 ana:{n:'Ana Beatriz Lima',u:'anablima',f:'f20',bio:'Europa de trem sempre que dá.',c:'Curitiba',pal:528},
 thiago:{n:'Thiago Nakamura',u:'thinaka',f:'f2',bio:'Comida de rua e aeroporto.',c:'São Paulo',pal:293},
 joana:{n:'Joana Farias',u:'joanafarias',f:'f11',bio:'Fotografia, praia e café.',c:'Salvador',pal:612},
 rafa:{n:'Rafael Moura',u:'rafamoura',f:'f4',bio:'Pai de dois, viajando com milhas.',c:'Brasília',pal:157},
 bruna:{n:'Bruna Teixeira',u:'brunatx',f:'f7',bio:'Próxima parada: Ásia.',c:'Porto Alegre',pal:404},
 caio:{n:'Caio Menezes',u:'caiomenezes',f:'f17',bio:'Trilha, vento e barraca.',c:'Florianópolis',pal:477},
 helena:{n:'Helena Duarte',u:'helenaduarte',f:'f13',bio:'Aposentada e com o passaporte em dia.',c:'Belo Horizonte',pal:365},
 marina:{n:'Marina Alves',u:'marinaalves',f:'f3',bio:'Primeira viagem internacional em 2026.',c:'Recife',pal:92},
 pedro:{n:'Pedro Sampaio',u:'pedrosampaio',f:'f9',bio:'Um show, uma cidade nova.',c:'Rio de Janeiro',pal:218},
 livia:{n:'Lívia Castro',u:'liviacastro',f:'f14',bio:'Hotel bom também é destino.',c:'Goiânia',pal:331},
 igor:{n:'Igor Batista',u:'igorbatista',f:'f16',bio:'Juntando pontos no mercado.',c:'Ipatinga',pal:144},
 sofia:{n:'Sofia Martins',u:'sofiamartins',f:'f19',bio:'Home office em outro fuso.',c:'Campinas',pal:267},
 otavio:{n:'Otávio Reis',u:'otavioreis',f:'f22',bio:'Vinho, museu e caminhada.',c:'Vitória',pal:190},
 duda:{n:'Eduarda Nunes',u:'dudanunes',f:'f15',bio:'Disney todo ano, sem vergonha.',c:'Fortaleza',pal:388},
 gui:{n:'Guilherme Antunes',u:'guiantunes',f:'f6',bio:'Snowboard e fondue.',c:'Curitiba',pal:121}
};
const DEST={
 paris:{n:'Paris',pais:'França',m:'France',r:'Europa',img:'paris',xy:[506,109],foram:['matheus','ana','otavio','helena','pedro','sofia'],vao:['camila','leo','bruna','rafa'],
  dicas:[['ana','Compre o Louvre com horário marcado e entre logo na abertura.',64],['otavio','Suba no Arco do Triunfo no fim da tarde: dá para ver a torre acender.',51],['helena','O passe de transporte compensa se ficar mais de três dias.',38]]},
 londres:{n:'Londres',pais:'Inglaterra',m:'United Kingdom',r:'Europa',img:'londres2',xy:[500,100],foram:['leo','sofia','otavio'],vao:['joana','igor'],
  dicas:[['sofia','No metrô, pague por aproximação com o mesmo cartão o dia todo. Existe teto diário.',47],['leo','Os grandes museus têm entrada gratuita. Reserve o horário pelo site.',42]]},
 ny:{n:'Nova York',pais:'Estados Unidos',m:'United States of America',r:'América do Norte',img:'ny',xy:[309,135],foram:['matheus','duda','pedro','livia','thiago'],vao:['marina','gui'],
  dicas:[['matheus','A balsa de Staten Island é gratuita e passa em frente à Estátua da Liberdade.',233],['livia','Atravesse a ponte do Brooklyn no sentido Manhattan, com a cidade de frente.',57]]},
 roma:{n:'Roma',pais:'Itália',m:'Italy',r:'Europa',img:'roma',xy:[532,131],foram:['ana','helena','otavio','rafa'],vao:['sofia'],
  dicas:[['rafa','Leve garrafinha: as fontes espalhadas pela cidade têm água potável.',73],['helena','Compre Coliseu e Fórum no mesmo ingresso.',44]]},
 lisboa:{n:'Lisboa',pais:'Portugal',m:'Portugal',r:'Europa',img:'lisboa',xy:[476,141],foram:['camila','joana','marina','igor','ana'],vao:['caio','duda'],
  dicas:[['camila','Pegue o elétrico 28 bem cedo. Depois das 10h a fila cresce muito.',66],['joana','Sintra merece um dia inteiro. Vá de trem.',59]]},
 santorini:{n:'Santorini',pais:'Grécia',m:'Greece',r:'Europa',img:'santorini',xy:[567,149],foram:['livia','joana'],vao:['ana','pedro'],
  dicas:[['livia','Para ver o pôr do sol em Oia, chegue uma hora antes.',81]]},
 dubai:{n:'Dubai',pais:'Emirados Árabes',m:'United Arab Emirates',r:'Oriente Médio',img:'dubai',xy:[651,185],foram:['thiago','livia','gui'],vao:['otavio'],
  dicas:[['thiago','Prefira de novembro a março. No verão o calor é muito forte.',52]]},
 kyoto:{n:'Kyoto',pais:'Japão',m:'Japan',r:'Ásia',img:'kyoto',xy:[859,153],foram:['thiago','bruna'],vao:['leo','camila','sofia'],
  dicas:[['thiago','Vá ao Fushimi Inari antes das 7h para andar pelos portais quase sem ninguém.',94]]},
 orlando:{n:'Orlando',pais:'Estados Unidos',m:'United States of America',r:'América do Norte',img:'orlando',xy:[280,175],foram:['duda','rafa','marina'],vao:['igor','helena'],
  dicas:[['duda','Deixe um dia sem parque no meio da viagem. O corpo agradece.',68]]},
 maldivas:{n:'Maldivas',pais:'Maldivas',m:'Maldives',r:'Ásia',img:'maldivas',xy:[707,257],foram:['livia'],vao:['bruna'],
  dicas:[['livia','Confira se o traslado até o hotel já está no preço. Ele costuma ser caro.',77]]},
 ba:{n:'Buenos Aires',pais:'Argentina',m:'Argentina',r:'América Latina',img:'ba2',xy:[345,380],foram:['camila','igor','pedro','gui','helena','caio'],vao:['marina','joana'],
  dicas:[['igor','Domingo é dia da feira de San Telmo. Vá com fome.',48],['gui','A livraria El Ateneo fica num teatro antigo. Entre mesmo sem comprar nada.',55]]},
 cusco:{n:'Machu Picchu',pais:'Peru',m:'Peru',r:'América Latina',img:'machu2',xy:[299,311],foram:['caio','leo','helena'],vao:['camila','thiago'],
  dicas:[['caio','Fique dois dias em Cusco antes de subir, para acostumar com a altitude.',102],['leo','O ingresso tem horário e costuma esgotar. Compre antes do resto.',71]]},
 cartagena:{n:'Cartagena',pais:'Colômbia',m:'Colombia',r:'América Latina',img:'cartagena',xy:[289,234],foram:['joana','matheus','bruna'],vao:['livia','duda'],
  dicas:[['joana','Caminhe pela muralha no fim da tarde, quando o calor baixa.',63]]},
 cancun:{n:'Cancún',pais:'México',m:'Mexico',r:'América Latina',img:'cancun',xy:[261,199],foram:['duda','rafa','gui'],vao:['pedro','igor'],
  dicas:[['duda','Passe um dia em Isla Mujeres. A balsa é rápida.',58]]},
 patagonia:{n:'Patagônia',pais:'Chile',m:'Chile',r:'América Latina',img:'patagonia',xy:[321,433],foram:['caio','gui'],vao:['leo'],
  dicas:[['caio','Leve corta-vento bom. O vento muda o passeio inteiro.',89]]},
 rio:{n:'Rio de Janeiro',pais:'Brasil',m:'Brazil',r:'América Latina',img:'rio',xy:[382,342],foram:['camila','matheus','pedro','ana','joana','sofia','igor'],vao:['otavio'],
  dicas:[['pedro','Suba o Pão de Açúcar às 16h e fique até as luzes acenderem.',85]]}
};
const noites=(a,b)=>Math.round((b-a)/864e5);
const D=(a,m,d)=>new Date(a,m-1,d);
let PROMOS=[
 {id:'p1',d:'paris',t:'Paris na primavera',ini:D(2027,4,10),fim:D(2027,4,17),por:7890,de:9450,mi:142000,vagas:8,tot:20,ate:D(2027,1,20),tag:'Mais pedida',inc:['Voo de ida e volta saindo de São Paulo','7 noites em hotel 4 estrelas com café','Passeio de barco no Sena','Seguro viagem','Grupo Ticket Black com guia em português'],cond:'10x sem juros ou 5% de desconto à vista. Valor por pessoa em quarto duplo.',v:6120,s:318,q:47},
 {id:'p2',d:'londres',t:'Londres e Inglaterra clássica',ini:D(2027,5,15),fim:D(2027,5,23),por:9480,de:10900,mi:156000,vagas:6,tot:16,ate:D(2027,2,10),tag:'Inglaterra',inc:['Voo de ida e volta','8 noites em hotel no centro','Dia em Windsor e Stonehenge','Seguro viagem','Chip de internet'],cond:'Até 10x sem juros. Autorização eletrônica de entrada não inclusa.',v:4380,s:241,q:29},
 {id:'p3',d:'ny',t:'Nova York com a turma',ini:D(2027,3,6),fim:D(2027,3,12),por:8290,de:9700,mi:98000,vagas:3,tot:18,ate:D(2027,1,12),tag:'Últimas vagas',inc:['Voo de ida e volta','6 noites em Manhattan','Mirante com horário marcado','Encontro com o Mateus na Times Square','Seguro viagem'],cond:'8x sem juros. É preciso ter visto americano válido.',v:5710,s:287,q:41},
 {id:'p4',d:'roma',t:'Roma, Florença e Veneza',ini:D(2027,9,4),fim:D(2027,9,14),por:11350,de:12900,mi:168000,vagas:11,tot:20,ate:D(2027,4,30),tag:'Três cidades',inc:['Voo de ida e volta','10 noites em três cidades','Trem rápido entre as cidades','Ingresso do Coliseu','Seguro viagem'],cond:'12x sem juros ou entrada de 20% e saldo até 30 dias antes.',v:3890,s:212,q:26},
 {id:'p5',d:'lisboa',t:'Lisboa e Porto',ini:D(2027,2,20),fim:D(2027,2,28),por:6190,de:7300,mi:108000,vagas:9,tot:20,ate:D(2027,1,15),tag:'Melhor preço da Europa',inc:['Voo de ida e volta','8 noites com café da manhã','Trem Lisboa a Porto','Dia em Sintra','Seguro viagem'],cond:'10x sem juros. Valor por pessoa em quarto duplo.',v:5240,s:301,q:38},
 {id:'p6',d:'santorini',t:'Ilhas gregas',ini:D(2027,6,12),fim:D(2027,6,21),por:12780,de:14600,mi:182000,vagas:5,tot:12,ate:D(2027,3,15),tag:'Lua de mel',inc:['Voo de ida e volta','9 noites entre Atenas e Santorini','Balsa entre as ilhas','Passeio de catamarã','Seguro viagem'],cond:'10x sem juros. Quarto com vista tem acréscimo.',v:3320,s:276,q:19},
 {id:'p7',d:'dubai',t:'Dubai com deserto',ini:D(2027,11,6),fim:D(2027,11,13),por:9990,de:11800,mi:175000,vagas:14,tot:20,ate:D(2027,6,30),tag:'Hotel 5 estrelas',inc:['Voo de ida e volta','7 noites em hotel 5 estrelas','Safári no deserto com jantar','Ingresso do mirante','Seguro viagem'],cond:'12x sem juros. Valor por pessoa em quarto duplo.',v:2960,s:168,q:15},
 {id:'p8',d:'kyoto',t:'Japão na floração',ini:D(2027,3,27),fim:D(2027,4,8),por:17900,de:20400,mi:236000,vagas:2,tot:14,ate:D(2027,1,18),tag:'Últimas vagas',inc:['Voo de ida e volta','12 noites entre Tóquio e Kyoto','Trem-bala','Guia em português por 4 dias','Seguro viagem'],cond:'Entrada de 30% e saldo em 8x sem juros.',v:4470,s:352,q:22},
 {id:'p9',d:'orlando',t:'Orlando em família',ini:D(2027,7,10),fim:D(2027,7,20),por:8740,de:9990,mi:112000,vagas:10,tot:24,ate:D(2027,4,10),tag:'Férias de julho',inc:['Voo de ida e volta','10 noites em casa ou hotel','Carro automático','4 dias de parque','Seguro viagem'],cond:'12x sem juros. É preciso ter visto americano válido.',v:4050,s:199,q:33},
 {id:'p10',d:'maldivas',t:'Maldivas sobre a água',ini:D(2027,8,14),fim:D(2027,8,22),por:21400,de:24800,mi:248000,vagas:4,tot:8,ate:D(2027,5,5),tag:'Exclusiva',inc:['Voo de ida e volta','6 noites em bangalô','Meia pensão','Traslado de hidroavião','Seguro viagem'],cond:'Entrada de 30% e saldo em 10x sem juros.',v:3610,s:341,q:11},
 {id:'p11',d:'ba',t:'Buenos Aires no feriado',ini:D(2027,4,21),fim:D(2027,4,25),por:2390,de:2980,mi:34000,vagas:12,tot:30,ate:D(2027,3,1),tag:'América Latina',inc:['Voo de ida e volta','4 noites na Recoleta','Jantar com show de tango','Traslado do aeroporto'],cond:'10x sem juros. Basta RG em bom estado ou passaporte.',v:4890,s:264,q:52},
 {id:'p12',d:'cusco',t:'Machu Picchu e Vale Sagrado',ini:D(2027,5,22),fim:D(2027,5,29),por:5260,de:6150,mi:62000,vagas:7,tot:16,ate:D(2027,2,28),tag:'América Latina',inc:['Voo de ida e volta','7 noites em Cusco e no Vale','Trem panorâmico','Ingresso de Machu Picchu','Seguro viagem'],cond:'10x sem juros. Ingresso sujeito ao horário disponível.',v:3980,s:233,q:28},
 {id:'p13',d:'cartagena',t:'Cartagena e ilhas',ini:D(2027,8,7),fim:D(2027,8,13),por:4180,de:4900,mi:54000,vagas:13,tot:20,ate:D(2027,5,20),tag:'América Latina',inc:['Voo de ida e volta','6 noites na cidade murada','Barco para as Ilhas do Rosário','Café da manhã'],cond:'10x sem juros. Certificado de vacina de febre amarela pode ser pedido.',v:2740,s:158,q:17},
 {id:'p14',d:'cancun',t:'Cancún com tudo incluído',ini:D(2027,10,9),fim:D(2027,10,16),por:6870,de:8200,mi:88000,vagas:15,tot:30,ate:D(2027,7,1),tag:'Tudo incluído',inc:['Voo de ida e volta','7 noites com tudo incluído','Dia em Chichén Itzá','Traslado','Seguro viagem'],cond:'12x sem juros. Valor por pessoa em quarto duplo.',v:4620,s:247,q:36},
 {id:'p15',d:'patagonia',t:'Patagônia chilena',ini:D(2027,11,20),fim:D(2027,11,28),por:7640,de:8750,mi:76000,vagas:6,tot:12,ate:D(2027,8,15),tag:'Aventura',inc:['Voo de ida e volta','8 noites','Entrada em Torres del Paine','Guia de trilha','Seguro viagem'],cond:'10x sem juros. Trilhas de nível moderado.',v:2510,s:174,q:12}
];
let RADAR=[
 {id:'r1',t:'Transferência com 100% de bônus',p:'Programa de pontos do banco para a companhia aérea',h:9,tipo:'Bônus',x:'Vale para quem se cadastrar antes de transferir. Só transfira se já tiver viagem em vista.',ab:812,novo:1},
 {id:'r2',t:'São Paulo a Paris por 71 mil milhas',p:'Trecho em econômica, abril e maio de 2027',h:26,tipo:'Emissão',x:'Oito datas encontradas. Taxas de embarque à parte.',ab:697,d:'paris',novo:1},
 {id:'r3',t:'Belo Horizonte a Buenos Aires por 17 mil',p:'Trecho em econômica, março de 2027',h:50,tipo:'Emissão',x:'Boa opção para o feriado. Sai também de Confins.',ab:541,d:'ba'},
 {id:'r4',t:'10 pontos por real em farmácias',p:'Compra pelo shopping de pontos',h:74,tipo:'Acúmulo',x:'Entre pelo shopping do programa antes de colocar no carrinho.',ab:438},
 {id:'r5',t:'Executiva para Lisboa por 105 mil',p:'Trecho, fevereiro de 2027',h:98,tipo:'Emissão',x:'Poucos assentos. O Mateus confere na hora do pedido.',ab:623,d:'lisboa'}
];
const TRILHAS=[
 {id:'t1',t:'Milhas do zero',img:'aviao',s:'Entenda pontos, milhas e programas sem complicação',a:[['O que é milha e o que é ponto','8 min',1],['Escolhendo o seu primeiro cartão','12 min',1],['Como transferir com bônus','14 min',1],['Quando não transferir','9 min',0],['Sua primeira emissão','18 min',0]]},
 {id:'t2',t:'Emissão na prática',img:'v6',s:'Passo a passo para achar assento e emitir',a:[['Buscando com datas flexíveis','15 min',1],['Trechos e conexões','13 min',0],['Taxas: onde olhar','7 min',0],['Executiva sem pagar executiva','21 min',0]]},
 {id:'t3',t:'Primeira viagem internacional',img:'paris2',s:'Documentos, mala, imigração e dinheiro',a:[['Passaporte e prazos','10 min',0],['O que dizer na imigração','11 min',0],['Seguro viagem sem susto','9 min',0],['Dinheiro, cartão e câmbio','14 min',0]]},
 {id:'t4',t:'Hotel melhor pelo mesmo preço',img:'hotel2',s:'Pontos, categorias e pedidos que funcionam',a:[['Programas de hotel','12 min',0],['Como pedir quarto melhor','6 min',0],['Pontos ou dinheiro','10 min',0]]}
];
const POST=(id,p,d,img,txt,h,l,pal,com,x={})=>({id,p,d,img:[].concat(img),txt,h,l,pal,com,...x});
let POSTS=[
 POST('a1','matheus',null,['m_noronha'],'Fernando de Noronha é o tipo de lugar que faz você entender por que juntar milha vale a pena. Quem já foi, conta aqui o que mais marcou.','há 1 h',1284,412,[['joana','A água da Baía do Sancho não parece real.',38],['caio','Fui em setembro e voltaria amanhã.',21],['marina','Meu sonho! Quantas milhas dá mais ou menos?',14],['matheus','Marina, abri um alerta no Radar com os trechos. Dá uma olhada.',56]],{local:'Fernando de Noronha, Brasil',fix:1}),
 POST('a2','ana','lisboa',['lisboa','lisboa3'],'O elétrico 28 às 7h40, vazio. Obrigada pela dica, Camila!','há 2 h',214,38,[['camila','Eu falei! Cedo é outra cidade.',19],['joana','Que luz bonita.',8],['duda','Vou em fevereiro, já salvei.',5]]),
 POST('a3','caio','patagonia',['patagonia','v11','v30'],'Quatro dias de trilha, vento de todos os lados e essa vista no fim. Alguém mais encara em novembro?','há 3 h',367,92,[['leo','Eu! Estou com a promoção aberta aqui.',24],['gui','O vento derruba a gente, mas compensa.',17],['ana','Que foto, Caio.',6]]),
 POST('a4','thiago','kyoto',['kyoto','toquio'],'Kyoto no fim do dia. Fiquei meia hora parado só olhando a rua.','há 4 h',498,121,[['bruna','Essa rua me fez chorar.',31],['sofia','Você ficou em qual bairro?',4],['thiago','Higashiyama, dá para fazer tudo a pé.',12]]),
 POST('a5','matheus','ny',['m_nynoite','m_nyrua'],'Times Square no frio. A turma do Ticket Black embarca para cá em março e eu vou encontrar vocês lá.','há 5 h',1092,306,[['gui','Já garanti a minha vaga.',29],['marina','Primeira vez nos Estados Unidos, que ansiedade.',33],['livia','Levem casaco de verdade.',18]]),
 POST('a6','livia','santorini',['santorini2','santorini'],'Descer essas escadas às 6h da manhã, sem ninguém, foi o melhor momento da viagem.','há 6 h',421,88,[['pedro','Salvando para a lua de mel.',22],['ana','Qual hotel?',7]]),
 POST('a7','joana','cartagena',['cartagena'],'Cada varanda de Cartagena é uma foto. Voltei com 1.200.','há 8 h',288,57,[['bruna','Saudade da comida de rua daí.',11],['matheus','Cidade linda demais. Boa, Joana!',40]]),
 POST('a8','rafa','roma',['roma','roma2'],'Emitimos quatro passagens com milhas e as crianças viram o Coliseu de perto. Não tem preço.','há 9 h',533,164,[['igor','Quatro! Quanto tempo juntando?',13],['rafa','Um ano e meio, tudo no cartão do dia a dia.',45],['helena','Que alegria de ler isso.',20]]),
 POST('a9','caio','cusco',['machu2','machu'],'Chegamos no primeiro horário. A neblina abriu dez minutos depois.','há 11 h',602,177,[['camila','Vou em maio. Precisa de guia?',9],['caio','Recomendo, a história muda tudo.',16]]),
 POST('a10','duda','orlando',['orlando','orlando2'],'Castelo sem fila só existe às 8h da manhã. Quem vai em julho me chama!','há 13 h',246,41,[['helena','Vou levar meus netos, me conta tudo.',18],['igor','Estou nessa também.',6]]),
 POST('a11','matheus',null,['m_floripa'],'Lagoinha do Leste, em Florianópolis. Nem toda viagem boa precisa de passaporte.','ontem',976,288,[['caio','Meu quintal!',27],['camila','Trilha puxada, mas compensa.',15]],{local:'Florianópolis, Brasil'}),
 POST('a12','bruna',null,['barcelona2'],'Doze minutos de pôr do sol e quarenta de fotos.','ontem',319,63,[['otavio','Essa é a Gran Vía?',5],['bruna','Isso, bem no centro!',21]],{local:'Madri, Espanha'}),
 POST('a13','sofia','londres',['londres2','londres','v29'],'Um mês trabalhando de Londres. O céu fechou, o café resolveu.','ontem',274,49,[['leo','Museu na hora do almoço é luxo.',14]]),
 POST('a14','otavio',null,['veneza2','veneza'],'Veneza no inverno: metade das pessoas e o dobro do silêncio.','ontem',233,52,[['helena','Quero exatamente isso.',12]],{local:'Veneza, Itália'}),
 POST('a15','pedro','rio',['rio','rio2'],'Moro aqui e ainda paro para olhar.','há 2 dias',458,139,[['camila','Cidade maravilhosa mesmo.',10],['sofia','Bate uma saudade.',7]]),
 POST('a16','gui',null,['suica'],'Vilarejo na Suíça onde o único barulho é o sino das vacas.','há 2 dias',391,97,[['ana','Lauterbrunnen?',8],['gui','Isso! Vá de trem.',13]],{local:'Suíça'}),
 POST('a17','matheus',null,['m_neve'],'Primeira vez na prancha. Caí mais do que desci e faria tudo de novo.','há 3 dias',1147,351,[['gui','Bem-vindo ao vício.',44],['duda','Quero ver o vídeo das quedas.',52]],{local:'Neve'}),
 POST('a18','leo',null,['v10'],'Capadócia às 5h da manhã. Acordar cedo em viagem dói só até a cortina abrir.','há 3 dias',612,201,[['joana','Está na minha lista faz anos.',19]],{local:'Capadócia, Turquia'}),
 POST('a19','helena','ba',['ba2','ba'],'Fui sozinha, aos 63, e fiz três amigas no hotel. Vão sem medo.','há 4 dias',884,342,[['marina','Que inspiração, Helena.',61],['camila','Quero viajar com você!',37],['matheus','Isso aqui é o Ticket Black. Parabéns, Helena!',88]]),
 POST('a20','igor','paris',['paris3','paris2'],'Ainda não fui, mas o cofrinho já passou da metade. Ano que vem essa foto é minha.','há 5 dias',307,118,[['rafa','Falta pouco!',16]])
];
const GRADE_M=['m_noronha','m_nynoite','m_floripa','m_paraquedas','m_heli','m_toronto','m_neve','m_barco','m_nyrua','m_mapa','m_cachoeira'];
const GRADE={camila:['lisboa3','rio2','ba','v17','v11','v2'],ana:['lisboa','paris2','v16','roma2','santorini','lisboa2'],leo:['v10','londres','v3','machu','v29','v12'],thiago:['kyoto','toquio','dubai','v22','v26','v23'],joana:['cartagena','santorini2','v15','lisboa3','v5','v18'],caio:['patagonia','machu2','v20','v10','v30','suica2'],livia:['santorini2','maldivas','hotel','hotel2','v18','ny'],helena:['ba2','roma','paris','veneza','v24','orlando2']};
let STORIES=[
 {p:'matheus',i:[{img:'m_mapa',t:'Mapa na mão e roteiro pronto',l:'Nova York'},{img:'m_barco',t:'San Andrés, que mar é esse',l:'San Andrés, Colômbia'},{img:'m_heli',t:'Próximo encontro da turma: ar ou mar?',l:'Nova York',e:['Voo panorâmico','Passeio de barco',64]},{img:'m_paraquedas',t:'Coragem! Está no roteiro de quem for',l:'San Andrés, Colômbia'}]},
 {p:'ana',i:[{img:'lisboa3',t:'Praça do Comércio agora',l:'Lisboa'},{img:'lisboa2',t:'E hoje já é Porto',l:'Porto'}]},
 {p:'caio',i:[{img:'v13',t:'Que silêncio',l:'Indonésia'},{img:'v11',t:'Mochila ou mala?',l:'Trilha',e:['Mochila','Mala',71]}]},
 {p:'livia',i:[{img:'hotel',t:'Bom dia desse jeito',l:'Hotel'},{img:'maldivas',t:'Olha a cor disso',l:'Maldivas'}]},
 {p:'thiago',i:[{img:'toquio',t:'Tóquio à noite não para',l:'Tóquio'},{img:'v26',t:'E essa parada no caminho',l:'Índia'}]},
 {p:'joana',i:[{img:'v14',t:'Achei minha praia',l:'Praia',e:['Praia','Montanha',58]}]},
 {p:'bruna',i:[{img:'v22',t:'Sonho riscado da lista',l:'Bali'}]},
 {p:'leo',i:[{img:'londres',t:'Londres vista de cima',l:'Londres'}]},
 {p:'duda',i:[{img:'orlando2',t:'Cheguei antes do parque abrir',l:'Orlando'}]},
 {p:'gui',i:[{img:'suica2',t:'Aurora! Às 2h da manhã, mas valeu',l:'Noruega'}]},
 {p:'helena',i:[{img:'v24',t:'Istambul em dois dias',l:'Istambul'}]}
];
let CAIXINHA=[
 {p:'marina',q:'Vale a pena pagar anuidade de cartão para juntar milha?',r:'Depende do quanto você gasta por mês. Na aula 2 de Milhas do zero tem a conta pronta para fazer com os seus números.',l:148},
 {p:'igor',q:'Qual o melhor mês para ir a Paris gastando menos?',r:'Olhe março e novembro. O clima ajuda e os trechos em milhas costumam aparecer mais.',l:203},
 {p:'sofia',q:'Você viaja só com mala de mão?',r:'Até sete dias, sim. Mais que isso, despacho e vou tranquilo.',l:97},
 {p:'rafa',q:'Com duas crianças, compensa emitir separado?',r:'',l:34},
 {p:'joana',q:'Vai ter grupo para a Ásia em 2027?',r:'',l:71}
];
const LIVES=[{t:'Como emitir para a Europa em 2027',q:maisDias(2),h:'20h',ins:214},{t:'Tira-dúvidas de hotel',q:maisDias(9),h:'20h',ins:96}];
const GRAV=[['Black das passagens: o que valeu','v6','1h08',842],['Roteiro de 7 dias em Lisboa','lisboa2','52 min',611],['Erros de quem começa com milhas','v29','47 min',933]];
let MISSOES=[
 {id:'m1',t:'Publique uma foto de viagem',f:0,n:1,pt:50,ic:'camera',go:'criar'},
 {id:'m2',t:'Bata palma para 5 viajantes',f:3,n:5,pt:30,ic:'hand',go:'home'},
 {id:'m3',t:'Deixe uma dica em um destino',f:0,n:1,pt:40,ic:'map-pin',go:'explorar'},
 {id:'m4',t:'Assista a uma aula de milhas',f:1,n:1,pt:40,ic:'graduation-cap',go:'aulas'},
 {id:'m5',t:'Indique uma amiga ou amigo',f:0,n:1,pt:100,ic:'gift',go:'indicar'}
];
// [quem, texto, quando, tela, argumento, nova, {b:ícone do selo, img:foto à direita, com:[outras pessoas], mais:quantas além delas}]
let NOTIF=[
 ['matheus','abriu uma promoção: Paris na primavera','há 20 min','promo','p1',1,{b:'ticket',img:'paris'}],
 ['bruna','também vão estar em Paris na mesma época','há 1 h','mesmo','paris',1,{b:'plane',img:'paris3',com:['sofia']}],
 ['leo','bateram palma para a sua viagem a Lisboa','há 2 h','destino','lisboa',1,{b:'hand',img:'lisboa',com:['helena'],mais:12}],
 ['matheus','respondeu uma pergunta na caixinha','há 3 h','caixinha','',0,{b:'circle-help'}],
 ['ana','agradeceu a sua dica de Lisboa','há 3 h','destino','lisboa',0,{b:'map-pin',img:'lisboa3'}],
 ['matheus','abriu um alerta: 100% de bônus na transferência','há 5 h','radar','',0,{b:'radar'}],
 ['joana','começou a seguir você','há 7 h','perfil','joana',0,{b:'user'}],
 ['caio','respondeu ao seu comentário','há 9 h','comentarios','a9',0,{b:'message-circle',img:'machu2'}],
 ['igor','entrou pelo seu convite','ontem','indicar','',0,{b:'gift'}],
 ['matheus','marcou uma live para esta semana','ontem','lives','',0,{b:'video'}],
 ['helena','começou a seguir você','ontem','perfil','helena',0,{b:'user'}],
 ['sofia','também querem ir para Kyoto','há 2 dias','destino','kyoto',0,{b:'heart',img:'kyoto',com:['thiago'],mais:5}]
];
const PASSADO=[['lisboa','out 2026'],['ba','mai 2026'],['rio','fev 2026']];
const VISITADOS=['France_','Portugal','Argentina','Brazil','Spain','Uruguay','Chile'].filter(x=>x!='France_');
let VIAGEM={d:'paris',ini:maisDias(12),fim:maisDias(20),loc:'TBK7Q2',voos:[
  {de:'GRU',para:'CDG',dc:'São Paulo',pc:'Paris',n:'TB 459',s:'18:25',c:'09:50',o:'+1 dia',dur:'11h25',assento:'24A',portao:'B12',term:'3',q:0},
  {de:'CDG',para:'GRU',dc:'Paris',pc:'São Paulo',n:'TB 460',s:'22:10',c:'06:15',o:'+1 dia',dur:'12h05',assento:'26C',portao:'',term:'2E',q:8}],
 vouchers:[['bed','Hotel Rive Gauche','8 noites, café incluso','HTL-88214'],['car','Traslado do aeroporto','Motorista com placa na chegada','TRF-10573'],['umbrella','Seguro viagem','Cobertura de 30 mil euros','SEG-44902'],['ticket','Passeio de barco no Sena','2 pessoas, qualquer horário','PAS-33018'],['ticket','Museu do Louvre','Entrada às 9h, 2 pessoas','PAS-33019']],
 dias:[['Chegada e Quartier Latin','Check-in às 15h. Caminhada leve e jantar perto do hotel.'],['Louvre e Tuileries','Entrada às 9h. Almoço nas Tuileries. Sena no fim do dia.'],['Torre e Trocadéro','Manhã na torre, tarde em Passy.'],['Bate-volta a Versalhes','Trem às 8h40. Leve lanche.'],['Montmartre','Sacré-Cœur cedo, ateliês à tarde.'],['Dia livre','Sugestões da comunidade salvas no app.'],['Marais e compras','Mercado de manhã, Pompidou por fora.'],['Volta para casa','Traslado às 18h30.']],
 check:[['Passaporte válido por mais de 6 meses',1],['Seguro viagem baixado no celular',1],['Avisar o banco sobre a viagem',0],['Comprar chip de internet',0],['Fazer o check-in (abre 48 h antes)',0],['Separar adaptador de tomada',0]]
};
const T={ // textos editáveis pelo painel
 slogan:'O mundo é maior com a turma certa.',entrar:'Entrar',home_promos:'Promoções de viagem',home_hoje:'Para você, hoje',home_radar:'Radar de milhas',home_missoes:'Missões da semana',home_feed:'Da comunidade',quero:'Quero ir também',promo_sub:'Escolhidas pelo Mateus, com data e condição na mesa.',promo_botao:'Quero essa viagem',ind_titulo:'Indique para uma amiga ou amigo',rec_titulo:'Essa viagem pede companhia',rec_botao:'Recomendar para uma amiga',aulas_titulo:'Aulas de milhas'
};
let CHAT=[['matheus','Oi, Camila! Os vouchers de Paris já estão no app.','09:12'],['camila','Vi agora, ficou lindo! O traslado espera se o voo atrasar?','09:20'],['matheus','Espera sim. O motorista acompanha o voo.','09:24']];
// ---------- Monetização: a mesma conta alimenta a tela de Monetização, o painel e a gestão no celular ----------
const PREM={membros:1240,compra:1.6,ticket:7600,comissao:12,emite:1.4,taxa:280,extra:85,assina:12,mensal:39.9,curso:.6,cursoP:497,grupos:6,pessoas:16,margem:1100,parceiro:1500,chama:20,premio:200};
const RECEITA=[
 {k:'pacotes',uma:'Exemplo: Paris para 2 pessoas, R$ 15.780, deixa R$ 1.894 de comissão.',n:'Pacotes e promoções',ic:'luggage',on:'Promoções, feed e destinos',x:'A pessoa vê a foto, toca em Quero ir também e o pedido chega pronto na agência. Comissão em cada pacote vendido.',tela:'promos',ex:p=>`${pct1(p.compra)} dos membros compram no mês, ticket de ${rs(p.ticket)}, comissão de ${p.comissao}%`,c:p=>p.membros*p.compra/100*p.ticket*p.comissao/100},
 {k:'grupos',uma:'Exemplo: grupo de 16 pessoas com margem de R$ 1.100 cada deixa R$ 17.600.',n:'Viagens em grupo com o Mateus',ic:'users',on:'Mesmo destino, stories e live',x:'O app mostra quem quer ir para o mesmo lugar na mesma época. Quando junta gente, vira um grupo com margem própria.',tela:'destino:ny',ex:p=>`${p.grupos} grupos por ano, ${p.pessoas} pessoas, margem de ${rs(p.margem)} por pessoa`,c:p=>p.grupos*p.pessoas*p.margem/12},
 {k:'black',uma:'Exemplo: 100 assinantes a R$ 39,90 são R$ 3.990 todo mês.',n:'Assinatura Clube Black',ic:'star',on:'Radar, aulas e lives',x:'Mensalidade para receber alertas antes, ver todas as aulas e entrar nas lives fechadas. É receita que se repete todo mês.',tela:'black',ex:p=>`${p.assina}% dos membros assinam a ${rs2(p.mensal)} por mês`,c:p=>p.membros*p.assina/100*p.mensal},
 {k:'emissao',uma:'Exemplo: 10 emissões com taxa de R$ 280 são R$ 2.800.',n:'Venda e emissão de passagens',ic:'plane',on:'Radar de milhas e cofrinho',x:'O alerta aparece, a pessoa toca em Peça para emitir por mim e paga a taxa do serviço.',tela:'radar',ex:p=>`${pct1(p.emite)} dos membros pedem no mês, taxa de ${rs(p.taxa)}`,c:p=>p.membros*p.emite/100*p.taxa},
 {k:'curso',uma:'Exemplo: 5 mentorias de R$ 497 são R$ 2.485.',n:'Mentoria e cursos',ic:'graduation-cap',on:'Comunidade MMM, caixinha e lives',x:'Quem está nas aulas do MMM e quer ir além encontra a mentoria a um toque.',tela:'mentoria',ex:p=>`${pct1(p.curso)} dos membros compram no mês, valor de ${rs(p.cursoP)}`,c:p=>p.membros*p.curso/100*p.cursoP},
 {k:'extras',uma:'Exemplo: seguro, chip e traslado deixam cerca de R$ 85 por viagem.',n:'Seguro, chip, traslado e passeios',ic:'umbrella',on:'Cartão da viagem',x:'O app sabe o destino e a data, então oferece na hora certa o que falta para a viagem.',tela:'viagem',ex:p=>`${rs(p.extra)} de comissão média por venda fechada`,c:p=>p.membros*(p.compra+p.emite)/100*p.extra},
 {k:'parceiro',uma:'Exemplo: um hotel paga R$ 1.500 para aparecer por um mês.',n:'Parceiros em destaque',ic:'megaphone',on:'Destinos e promoções',x:'Hotéis, seguradoras e marcas de viagem pagam para aparecer para um público que viaja de verdade. Sempre com o aviso Parceiro.',tela:'explorar',ex:p=>`${rs(p.parceiro)} por mês a cada mil membros`,c:p=>p.membros/1000*p.parceiro},
 {k:'indica',uma:'Exemplo: uma amiga compra Paris por R$ 7.890. São R$ 947 de comissão, menos R$ 200 de prêmio.',n:'Recomendação entre amigos',ic:'gift',on:'Início, promoções, fotos e cartão da viagem',x:'Quem gostou manda a viagem para uma amiga, com link próprio. As duas ganham crédito, e o Mateus ganha uma venda nova sem pagar anúncio.',tela:'promo:p1',ex:p=>`${p.chama}% de quem compra traz mais uma pessoa, com comissão de ${p.comissao}% e já sem os ${rs(p.premio)} de prêmio`,c:p=>Math.max(0,p.membros*p.compra/100*p.chama/100*(p.ticket*p.comissao/100-p.premio))}
];
const rs=v=>'R$ '+Math.round(v).toLocaleString('pt-BR');
const rs2=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const nf=v=>Math.round(v).toLocaleString('pt-BR');
const pct1=v=>v.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';
const ganho=p=>RECEITA.reduce((s,r)=>s+r.c(p),0);
const MESES=[...Array(12)].map((_,i)=>{const d=new Date(HOJE.getFullYear(),HOJE.getMonth()-11+i,1);return d.toLocaleDateString('pt-BR',{month:'short'}).replace('.','')});
const MEMB=[86,148,214,302,389,488,602,731,858,982,1104,1240];

// Próximas viagens da Camila. A primeira é a de Paris; as outras usam a mesma tela.
VIAGEM.quem=4;VIAGEM.extra=['Passeio em Giverny','R$ 420'];
const novaViagem=(d,ini,n,loc,cod,pc,vo,s,c,s2,c2,dur,hotel,extra,dias)=>({d,ini,fim:new Date(+ini+n*864e5),loc,quem:DEST[d].vao.length*2,extra,voos:[{de:'GRU',para:cod,dc:'São Paulo',pc,n:'TB '+vo,s,c,o:'',dur,assento:'12F',portao:'',term:'2',q:0},{de:cod,para:'GRU',dc:pc,pc:'São Paulo',n:'TB '+(vo+1),s:s2,c:c2,o:'',dur,assento:'14A',portao:'',term:'1',q:n}],
 vouchers:[['bed',hotel,n+' noites, café incluso','HTL-'+vo+'71'],['car','Traslado do aeroporto','Motorista com placa na chegada','TRF-'+vo+'20'],['umbrella','Seguro viagem','Cobertura para toda a viagem','SEG-'+vo+'33']],dias,check:[['Documento em bom estado',1],['Escolher assento',0],['Comprar chip de internet',0],['Fazer o check-in (abre 48 h antes)',0]]});
const VIAGENS=[VIAGEM,
 novaViagem('ba',D(HOJE.getFullYear()+1,4,21),4,'QX4N8B','EZE','Buenos Aires',812,'08:10','11:05','19:30','22:20','2h55','Hotel Recoleta Plaza',['Show de tango','R$ 310'],[['Chegada e Recoleta','Check-in e café no bairro.'],['San Telmo e Caminito','Feira pela manhã, La Boca à tarde.'],['Palermo','Parques, livrarias e jantar.'],['Dia livre','Compras e parrilla.']]),
 novaViagem('rio',D(HOJE.getFullYear()+1,7,9),4,'MR2W5K','SDU','Rio de Janeiro',336,'09:00','10:05','18:40','19:45','1h05','Hotel Arpoador Mar',['Passeio de barco','R$ 190'],[['Chegada e Ipanema','Praia e pôr do sol no Arpoador.'],['Pão de Açúcar','Suba às 16h e fique até anoitecer.'],['Cristo e Santa Teresa','Vá cedo para pegar pouca fila.'],['Dia livre','Praia e feira.']])];

let RECS=[['Marina Alves','p5','Abriu o link',0],['Igor Batista','p11','Viajou com você',1]];
