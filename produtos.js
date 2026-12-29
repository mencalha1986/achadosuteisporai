window.PRECOS_CONFERIDOS_EM = "28/12/2026";
// Produtos do site achadosuteisporai.com.br
// - categoria: "treino" | "verao" | "escola" | "cozinha" | "casa" | "organizacao" | "beleza" | "tecnologia" | "pet" (a ordem de CATEGORIAS é a ordem das seções do site)
// - destaque: true no produto que aparece grande no topo quando o rodízio (DESTAQUES) estiver vazio
// - aPartir: true quando o produto tem variações com preços diferentes (mostra "a partir de")
// - fotos: fotos do anúncio (a 1ª grande no card, as outras em miniatura; troca ao passar o mouse/tocar)
// - loja: "ml" para produto do Mercado Livre (botão "Ver no Mercado Livre"); sem loja = Shopee
// - shopId/itemId: código do anúncio na Shopee (usado pra atualizar preço automaticamente)
// - esgotado: true esconde o produto do site (a página própria continua no ar com aviso)
// - novo: true mostra o selo "Novo" (produtos adicionados na semana)
// - vendidos: número de vendas do anúncio (ex.: 20000 para "+20 mil vendidos")
// - slug: endereço da página do produto (achadosuteisporai.com.br/<slug>/), só letras minúsculas e hífen
// - combina: itemId de outro produto que combina com este (aparece primeiro em "Outros achados" na página do produto)
// - nota: nota do anúncio (ex.: 4.8). Sem nota, o site considera 4,7
// - o site ordena sozinho pelos mais vendidos e bem avaliados (vendidos + nota);
//   a ordem desta lista só desempata (mais novos primeiro)
// Rodízio do "Destaque da semana": troca sozinho toda segunda-feira (00h de Brasília),
// seguindo esta ordem de itemId. A semana de 28/12/2026 é o primeiro da lista. Para mudar, é só reordenar.
window.DESTAQUES = [
  "22795170957", // 28/12 Bolsa de praia térmica (+10 mil)
  "11294878718", // 04/01 Mini ventilador portátil (+40 mil)
  "22799125551", // 11/01 Mochila impermeável (+20 mil)
  "MLB51764695", // 18/01 Estojo box (+50 mil)
  "23994387054", // 25/01 Kit Kokeshi (+200 mil)
  "22492843217", // 01/02 Capa à prova d'água, semana antes do Carnaval (+40 mil)
  "MLB74912596", // 08/02 Kit 10 potes (+50 mil)
  "23592798319" // 15/02 Organizador de roupas (+400 mil)
];

// Destaque fixo: passa na frente do rodízio até a data "ate" (inclusive, horário de Brasília)
window.DESTAQUE_FIXO = {"itemId":"18699254225","ate":"2027-01-10"};

window.CATEGORIAS = [
  { id: "treino", nome: "Treino e suplementos", icone: "💪" },
  { id: "verao", nome: "Verão e praia", icone: "☀️" },
  { id: "escola", nome: "Volta às aulas", icone: "🎒" },
  { id: "cozinha", nome: "Cozinha", icone: "🍳" },
  { id: "casa", nome: "Casa e limpeza", icone: "🏠" },
  { id: "organizacao", nome: "Organização", icone: "🗂️" },
  { id: "beleza", nome: "Beleza e pele", icone: "✨" },
  { id: "tecnologia", nome: "Tecnologia", icone: "📱" },
  { id: "pet", nome: "Pet", icone: "🐾" }
];

window.PRODUTOS = [
  {
    "nome": "Mini ventilador de mão portátil recarregável USB",
    "slug": "mini-ventilador-portatil",
    "chamada": "Vento na hora do calor, onde você estiver",
    "descricao": "Ventilador de mão recarregável no USB, com suporte pra ficar em pé na mesa do trabalho ou na cabeceira. Quatro cores no anúncio.",
    "preco": "18,46",
    "vendidos": 40000,
    "nota": 4.8,
    "img": "https://down-br.img.susercontent.com/file/sg-11134201-82610-mjykfh95375x41",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-82610-mjykfh95375x41",
      "https://down-br.img.susercontent.com/file/sg-11134201-8261q-mjykfjw3c6pw9f",
      "https://down-br.img.susercontent.com/file/sg-11134201-82612-mjykflmwyrk640",
      "https://down-br.img.susercontent.com/file/sg-11134201-8261m-mjykfnp6pbeo3a",
      "https://down-br.img.susercontent.com/file/sg-11134201-82623-mjykfpmece13cf"
    ],
    "link": "https://s.shopee.com.br/8poULaxN9v",
    "selo": "+40 mil vendidos",
    "categoria": "verao",
    "shopId": "643719371",
    "itemId": "11294878718",
    "novo": true
  },
  {
    "nome": "Bolsa de praia com compartimento térmico",
    "slug": "bolsa-de-praia-termica",
    "chamada": "Bolsa de praia e cooler numa coisa só",
    "descricao": "Em cima vão toalha, protetor e roupa; embaixo, um compartimento térmico pra levar bebida e lanche. Impermeável e grande, serve também pra piscina e piquenique.",
    "preco": "18,99",
    "vendidos": 10000,
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/sg-11134201-8258e-mr963io4muiu0f",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-8258e-mr963io4muiu0f",
      "https://down-br.img.susercontent.com/file/sg-11134201-825ah-mr963if0u80227",
      "https://down-br.img.susercontent.com/file/sg-11134201-8257t-mr963iksav4c90",
      "https://down-br.img.susercontent.com/file/sg-11134201-8259a-mr963ifhxibmb8",
      "https://down-br.img.susercontent.com/file/sg-11134201-825ad-mr963jami1vk8e"
    ],
    "link": "https://s.shopee.com.br/8KsDkfzHAq",
    "selo": "+10 mil vendidos",
    "categoria": "verao",
    "shopId": "1738819521",
    "itemId": "22795170957",
    "novo": true
  },
  {
    "nome": "Capa à prova d'água para celular universal",
    "slug": "capa-celular-prova-dagua",
    "chamada": "Celular na praia sem medo de molhar",
    "descricao": "Capinha transparente que fecha e protege o celular da água e da areia. Tamanho universal, em kits de 1, 2 ou 5 unidades. Antes de usar, teste com um papel dentro.",
    "preco": "10,99",
    "vendidos": 40000,
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/sg-11134201-82581-mwfbz6xu8aa843",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-82581-mwfbz6xu8aa843",
      "https://down-br.img.susercontent.com/file/sg-11134201-8259l-mwfejvm6yc5m9c",
      "https://down-br.img.susercontent.com/file/sg-11134201-8257u-mwfbz6ue5erxd5",
      "https://down-br.img.susercontent.com/file/sg-11134201-825ak-mwi6cmvs1o22de"
    ],
    "link": "https://s.shopee.com.br/8VBdwyydpt",
    "selo": "+40 mil vendidos",
    "categoria": "verao",
    "shopId": "1008802369",
    "itemId": "22492843217",
    "novo": true,
    "aPartir": true
  },
  {
    "nome": "Ventilador de mesa Mondial Super Power 30 cm, 6 pás",
    "slug": "ventilador-de-mesa-mondial-30cm",
    "chamada": "O ventilador com mais de 1 milhão de vendas",
    "descricao": "Mondial VSP-30-B com 6 pás, 3 velocidades, 60 W e grade removível, fácil de limpar. Oscila de um lado pro outro e inclina pra cima e pra baixo. Este anúncio é 127V: confira a voltagem da sua casa.",
    "preco": "155,90",
    "vendidos": 1000000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_620576-MLA99958768953_112025-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_620576-MLA99958768953_112025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_691252-MLA88419979617_072025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_851851-MLA88339985627_072025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_857413-MLA88079387344_072025-F.webp"
    ],
    "link": "https://meli.la/2824Bjc",
    "selo": "+1 milhão de vendidos",
    "categoria": "verao",
    "loja": "ml",
    "itemId": "MLB18932156",
    "novo": true
  },
  {
    "nome": "Mochila impermeável para notebook, escola e trabalho",
    "slug": "mochila-impermeavel-notebook",
    "chamada": "Mochila pra escola, trabalho e viagem",
    "descricao": "Tecido impermeável, espaço pra notebook e tamanho pra levar o material do dia. Várias cores no anúncio.",
    "preco": "42,99",
    "vendidos": 20000,
    "nota": 4.8,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820me-mljzudnhshdw7f",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820me-mljzudnhshdw7f",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mgn0scjpekg504",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mgn0scjmftaf61",
      "https://down-br.img.susercontent.com/file/br-11134207-820l5-mljzudnhtvyce5",
      "https://down-br.img.susercontent.com/file/sg-11134201-8259x-mg757970ts7e5d"
    ],
    "link": "https://s.shopee.com.br/80FNM40Xqo",
    "selo": "+20 mil vendidos",
    "categoria": "escola",
    "shopId": "1658947107",
    "itemId": "22799125551",
    "novo": true,
    "aPartir": true
  },
  {
    "nome": "Lancheira térmica portátil impermeável",
    "slug": "lancheira-termica-portatil",
    "chamada": "Lanche fresquinho até a hora do recreio",
    "descricao": "Bolsa térmica de poliéster com forro de alumínio, impermeável por dentro e fácil de limpar. Boa pra lanche da escola ou marmita do trabalho.",
    "preco": "22,48",
    "vendidos": 20000,
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/sg-11134201-8259h-mq3rnps5q4un49",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-8259h-mq3rnps5q4un49",
      "https://down-br.img.susercontent.com/file/sg-11134201-8258x-mq3rnprmlw5n4c",
      "https://down-br.img.susercontent.com/file/sg-11134201-8257s-mq3rnq944p3je9",
      "https://down-br.img.susercontent.com/file/sg-11134201-825al-mq3rnpsd7vgv88",
      "https://down-br.img.susercontent.com/file/sg-11134201-8259j-mq3rnprllbtbc4"
    ],
    "link": "https://s.shopee.com.br/8AYnYMzuVr",
    "selo": "+20 mil vendidos",
    "categoria": "escola",
    "shopId": "222975446",
    "itemId": "58263445010",
    "novo": true
  },
  {
    "nome": "Estojo box organizador escolar para até 100 lápis e canetas",
    "slug": "estojo-escolar-box-100-canetas",
    "chamada": "O estojo onde cabe tudo",
    "descricao": "Seis compartimentos e 24 elásticos pra guardar até 100 lápis e canetas sem bagunça. Poliéster resistente, 21 x 16 x 8 cm.",
    "preco": "17,63",
    "vendidos": 50000,
    "nota": 4.9,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_670612-MLA99639033325_112025-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_670612-MLA99639033325_112025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_968986-MLA99157652786_112025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_961734-MLA99639616977_112025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_747142-MLA99639043407_112025-F.webp"
    ],
    "link": "https://meli.la/2Sou6Xt",
    "selo": "+50 mil vendidos",
    "categoria": "escola",
    "loja": "ml",
    "itemId": "MLB51764695",
    "novo": true
  },
  {
    "nome": "Kit 60 canetas marcadoras ponta dupla com estojo",
    "slug": "kit-60-marcadores-ponta-dupla",
    "chamada": "60 cores pra desenho, resumo e lettering",
    "descricao": "Uma ponta fina e uma ponta pincel em cada caneta, já com estojo pra guardar. Bom pra desenho, lettering e material escolar.",
    "preco": "30,99",
    "vendidos": 10000,
    "nota": 4.8,
    "img": "https://down-br.img.susercontent.com/file/sg-11134201-7rbl5-lnx1q0vb81yt83",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-7rbl5-lnx1q0vb81yt83",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rbmv-lnx1q9dcs78m20",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rbmk-lnx1q408lds598",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-lq5kei7zgpwfd6"
    ],
    "link": "https://s.shopee.com.br/A00RjlA3dG",
    "selo": "+10 mil vendidos",
    "categoria": "escola",
    "shopId": "391739739",
    "itemId": "19497496630",
    "novo": true
  },
  {
    "nome": "Kit 10 potes herméticos 750 ml com trava",
    "slug": "kit-10-potes-hermeticos-750ml",
    "chamada": "Marmita da semana inteira num kit só",
    "descricao": "Dez potes transparentes de 750 ml com tampa de travas laterais. Empilham na geladeira, são livres de BPA e vão ao micro-ondas.",
    "preco": "31,99",
    "vendidos": 50000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_770265-MLA117214172384_102026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_770265-MLA117214172384_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_712745-MLA116726561687_082026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_886810-MLA116726532177_082026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_980500-MLA116726591469_082026-F.webp"
    ],
    "link": "https://meli.la/1hKrgHp",
    "selo": "+50 mil vendidos",
    "categoria": "cozinha",
    "loja": "ml",
    "itemId": "MLB74912596",
    "novo": true
  },
  {
    "nome": "Chaleira elétrica de inox 1,8 litro",
    "slug": "chaleira-eletrica-inox-1-8l",
    "chamada": "Água fervendo sem ligar o fogão",
    "descricao": "Chaleira de inox com 1,8 L e 1500 W, base que gira 360° e desligamento automático quando ferve. Confira a voltagem no anúncio antes de comprar.",
    "preco": "36,73",
    "vendidos": 50000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_811182-MLA111346833822_052026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_811182-MLA111346833822_052026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_868290-MLA112386662183_052026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_963310-MLA112386662193_052026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_810840-MLA114206453486_082026-F.webp"
    ],
    "link": "https://meli.la/2hkBNZk",
    "selo": "+50 mil vendidos",
    "categoria": "cozinha",
    "loja": "ml",
    "itemId": "MLB70393569",
    "novo": true
  },
  {
    "nome": "Kit garrafa térmica inox 500 ml com 3 xícaras",
    "slug": "garrafa-termica-inox-3-xicaras",
    "chamada": "Cafezinho quente pra levar e dividir",
    "descricao": "Garrafa térmica de inox com parede dupla e 3 xícaras no kit. Pra levar café, chá ou água gelada pro trabalho e pra viagem.",
    "preco": "31,98",
    "vendidos": 200000,
    "nota": 4.7,
    "img": "https://down-br.img.susercontent.com/file/sg-11134201-7rfgr-m9srcfiqmq8s1a",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-7rfgr-m9srcfiqmq8s1a",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rfia-m9srchldir3d56",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rfgg-m9srcjfotpk988",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rffr-m9srcllnoz9rfe"
    ],
    "link": "https://s.shopee.com.br/6VQZZL0ZBj",
    "selo": "+200 mil vendidos",
    "categoria": "cozinha",
    "shopId": "1108921660",
    "itemId": "22192647025",
    "novo": true
  },
  {
    "nome": "Percarbonato de sódio 1 kg, tira-manchas sem cloro",
    "slug": "percarbonato-de-sodio-tira-manchas",
    "chamada": "Tira mancha e clareia sem água sanitária",
    "descricao": "Pó sem cloro que solta oxigênio ativo na água e ajuda a tirar manchas de café, vinho e suor. Use junto na lavagem, seguindo o rótulo, e não misture com água sanitária ou outros produtos.",
    "preco": "24,50",
    "vendidos": 500000,
    "nota": 4.9,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_852613-MLA122591670645_112026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_852613-MLA122591670645_112026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_644752-MLA93536825360_102025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_649705-MLA113498417028_072026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_887655-MLA114763971103_072026-F.webp"
    ],
    "link": "https://meli.la/2A6UNXR",
    "selo": "+500 mil vendidos",
    "categoria": "casa",
    "loja": "ml",
    "itemId": "MLB58661685",
    "novo": true
  },
  {
    "nome": "Aspirador de pó vertical WAP High Speed Plus 1350 W, 3 em 1",
    "slug": "aspirador-de-po-vertical-wap-3-em-1",
    "chamada": "Vertical, de mão e de cantinho num só",
    "descricao": "Aspirador WAP de 1350 W que vira aspirador de mão e vem com bico pra cantos. Cabo de 4 metros. Confira a voltagem no anúncio.",
    "preco": "139,90",
    "vendidos": 250000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_887734-MLA99375017938_112025-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_887734-MLA99375017938_112025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_755199-MLA118281129606_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_676194-MLA87311299034_072025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_841093-MLA116669740751_082026-F.webp"
    ],
    "link": "https://meli.la/2vd16mJ",
    "selo": "+250 mil vendidos",
    "categoria": "casa",
    "loja": "ml",
    "itemId": "MLB22511808",
    "novo": true
  },
  {
    "nome": "Jogo de lençol queen 3 peças micropercal 400 fios",
    "slug": "jogo-de-lencol-queen-400-fios",
    "chamada": "Cama com cara de hotel gastando pouco",
    "descricao": "Lençol com elástico pra colchão queen (158 x 198 x 30 cm) e 2 fronhas. Micropercal 100% poliéster, com acabamento em ponto palito.",
    "preco": "35,90",
    "vendidos": 100000,
    "nota": 4.7,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_808562-MLA115342218281_072026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_808562-MLA115342218281_072026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_859724-MLA109404931692_042026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_844409-MLA109405286852_042026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_667951-MLA110268450101_042026-F.webp"
    ],
    "link": "https://meli.la/32mDxpE",
    "selo": "+100 mil vendidos",
    "categoria": "casa",
    "loja": "ml",
    "itemId": "MLB59866601",
    "novo": true
  },
  {
    "nome": "Lixeira automática com sensor recarregável 16 L",
    "slug": "lixeira-automatica-com-sensor",
    "chamada": "Lixeira que abre sem encostar a mão",
    "descricao": "Aproxime a mão e a tampa abre sozinha. Também abre com um toque do pé. Recarrega no USB, sem pilhas, pra cozinha ou banheiro.",
    "preco": "65,98",
    "vendidos": 10000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_903109-MLA111643871740_062026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_903109-MLA111643871740_062026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_795524-MLA116436672904_092026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_801567-MLA116437256878_092026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_699694-MLA116437343294_092026-F.webp"
    ],
    "link": "https://meli.la/2656w6c",
    "selo": "+10 mil vendidos",
    "categoria": "casa",
    "loja": "ml",
    "itemId": "MLB72160006",
    "novo": true
  },
  {
    "nome": "Parafusadeira e furadeira de impacto 21V com maleta e acessórios",
    "slug": "parafusadeira-furadeira-21v-com-maleta",
    "chamada": "Fura, parafusa e já vem com a maleta",
    "descricao": "Sem fio, bateria de 21V, função impacto e 18+3 níveis de força. Vem com maleta e acessórios. The Black Tools TB-21PZW, bivolt.",
    "preco": "124,90",
    "vendidos": 50000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_660718-MLA99503122958_112025-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_660718-MLA99503122958_112025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_929040-MLA94464525386_102025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_748752-MLA94894917829_102025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_992896-MLA94464525396_102025-F.webp"
    ],
    "link": "https://meli.la/2RreieM",
    "selo": "+50 mil vendidos",
    "categoria": "casa",
    "loja": "ml",
    "itemId": "MLB60012839",
    "novo": true
  },
  {
    "nome": "Caixa organizadora de roupas e cobertores em TNT",
    "slug": "organizador-de-roupas-e-cobertores",
    "chamada": "Guarda-roupa arrumado e sem poeira",
    "descricao": "Caixa de TNT respirável pra guardar cobertor, casaco e roupa fora de estação longe da poeira. Vendida em kits de 1 a 4 unidades.",
    "preco": "13,99",
    "vendidos": 400000,
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820me-ms990bs5pmo485",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820me-ms990bs5pmo485",
      "https://down-br.img.susercontent.com/file/br-11134207-820ld-ms990bs5r18ke3",
      "https://down-br.img.susercontent.com/file/br-11134207-820ln-ms990bs5v8xw15",
      "https://down-br.img.susercontent.com/file/br-11134207-820lq-mqy49e5uqfpj4c",
      "https://down-br.img.susercontent.com/file/br-11134207-820l5-mqy49e5td9ty78"
    ],
    "link": "https://s.shopee.com.br/6L79N21CWg",
    "selo": "+400 mil vendidos",
    "categoria": "organizacao",
    "shopId": "518270617",
    "itemId": "23592798319",
    "novo": true,
    "aPartir": true
  },
  {
    "nome": "Kit Kokeshi Pele de Porcelana + Olhos de Gueixa",
    "slug": "kit-kokeshi-pele-porcelana",
    "chamada": "A dupla de skincare com mais de 200 mil vendas",
    "descricao": "Dois hidratantes faciais: Pele de Porcelana (30 g) pro rosto e Olhos de Gueixa (15 g) pra área dos olhos. Kokeshi Cosméticos.",
    "preco": "34,90",
    "vendidos": 200000,
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820lg-mv7qrwedl8n5f6",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820lg-mv7qrwedl8n5f6",
      "https://down-br.img.susercontent.com/file/br-11134207-820la-mv7qrwedmn7leb",
      "https://down-br.img.susercontent.com/file/br-11134207-820l5-mv7qrweh52bnb8",
      "https://down-br.img.susercontent.com/file/br-11134207-820lw-mq3nf4vfnhmq33",
      "https://down-br.img.susercontent.com/file/br-11134207-820m9-mq3n8g0nyhhec6"
    ],
    "link": "https://s.shopee.com.br/5LEcBBRp6Q",
    "selo": "+200 mil vendidos",
    "categoria": "beleza",
    "shopId": "395166866",
    "itemId": "23994387054",
    "novo": true
  },
  {
    "nome": "Kit skincare Hidrabene: sabonete, sérum e protetor FPS 70",
    "slug": "kit-skincare-hidrabene-fps-70",
    "chamada": "Rotina de pele completa com FPS 70",
    "descricao": "Três passos num kit só: sabonete líquido facial (120 ml), sérum multicorretivo (30 ml) e protetor solar facial FPS 70 (50 g).",
    "preco": "64,90",
    "vendidos": 60000,
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820m8-mvoyqqp7u5tt80",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820m8-mvoyqqp7u5tt80",
      "https://down-br.img.susercontent.com/file/br-11134207-820mh-mvoyqqp7vke980",
      "https://down-br.img.susercontent.com/file/br-11134207-820ly-mvoyqqp38etc17",
      "https://down-br.img.susercontent.com/file/br-11134207-820lk-mvoyqqp7n4zl6a",
      "https://down-br.img.susercontent.com/file/br-11134207-820l5-mvoyqqp7ojk19a"
    ],
    "link": "https://s.shopee.com.br/5qAsm6Pv5V",
    "selo": "+60 mil vendidos",
    "categoria": "beleza",
    "shopId": "1860098702",
    "itemId": "58264684239",
    "novo": true
  },
  {
    "nome": "Power bank 20.000 mAh turbo 22,5 W com visor digital",
    "slug": "power-bank-20000mah-turbo",
    "chamada": "Bateria extra pra não ficar na mão",
    "descricao": "Capacidade de 20.000 mAh, carga rápida de 22,5 W e visor que mostra quanto ainda tem. Funciona com iPhone e Android, com cabo incluso.",
    "preco": "77,90",
    "vendidos": 50000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_918189-MLA113906382815_062026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_918189-MLA113906382815_062026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_742546-MLA113906117537_062026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_659131-MLA113906969479_062026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_992758-MLA113906204257_062026-F.webp"
    ],
    "link": "https://meli.la/1MxQPn9",
    "selo": "+50 mil vendidos",
    "categoria": "tecnologia",
    "loja": "ml",
    "itemId": "MLB70514530",
    "novo": true
  },
  {
    "nome": "Bebedouro fonte automático para gatos 1,8 L",
    "slug": "bebedouro-fonte-para-gatos",
    "chamada": "Água corrente e fresquinha pro seu gato",
    "descricao": "Fonte silenciosa que mantém a água circulando o dia todo. 1,8 litro, bivolt, em mais de 10 cores.",
    "preco": "42,89",
    "vendidos": 30000,
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820m3-mtwvr2smodfm9d",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820m3-mtwvr2smodfm9d",
      "https://down-br.img.susercontent.com/file/br-11134207-820lo-mtwvr2smps02c7",
      "https://down-br.img.susercontent.com/file/br-11134207-820lt-mtwvr2smve9ud5",
      "https://down-br.img.susercontent.com/file/br-11134207-820md-mtwvr2smsl4y97",
      "https://down-br.img.susercontent.com/file/br-11134207-820lj-muwbpfpgxc772a"
    ],
    "link": "https://s.shopee.com.br/AAJrw49QIJ",
    "selo": "+30 mil vendidos",
    "categoria": "pet",
    "shopId": "332617093",
    "itemId": "23393853395",
    "novo": true
  },
  {
    "nome": "Escova a vapor 3 em 1 para gatos e cães",
    "slug": "escova-a-vapor-para-pets",
    "chamada": "Escova, solta o pelo e faz carinho",
    "descricao": "O vaporzinho ajuda a juntar o pelo solto na escova em vez de espalhar pela casa. Três funções numa escova só, pra gatos e cães.",
    "preco": "15,80",
    "vendidos": 30000,
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/sg-11134201-7rdwc-m18o6r5scnjy61",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-7rdwc-m18o6r5scnjy61",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rdvd-m18o6rqvhssl10",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rdwm-m18o6sf0jvdjbd",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rdve-m18o6sxbro6y1c"
    ],
    "link": "https://s.shopee.com.br/5frSZnQYQS",
    "selo": "+30 mil vendidos",
    "categoria": "pet",
    "shopId": "1291506568",
    "itemId": "22193435436",
    "novo": true,
    "aPartir": true
  },
  {
    "nome": "Cama pet nuvem redonda 50 x 50 cm",
    "slug": "cama-pet-nuvem",
    "chamada": "A caminha que eles não largam",
    "descricao": "Caminha redonda em tecido soft, no formato de ninho. Este tamanho é o P (50 cm), pra gatos e cães pequenos.",
    "preco": "49,79",
    "vendidos": 50000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_614860-MLA109764006388_042026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_614860-MLA109764006388_042026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_758388-MLA109764304174_042026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_960825-MLA109764537506_042026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_842495-MLA109764274118_042026-F.webp"
    ],
    "link": "https://meli.la/2GaYR4k",
    "selo": "+50 mil vendidos",
    "categoria": "pet",
    "loja": "ml",
    "itemId": "MLB42172335",
    "novo": true
  },
  {
    "nome": "Creatina monohidratada Dark Lab 300g",
    "slug": "creatina-dark-lab-300g",
    "chamada": "Creatina por R$ 0,40 a dose de 3 g",
    "descricao": "Pote de 300g de creatina monohidratada, vendido pela loja oficial da Dark Lab na Shopee: rende 100 doses de 3 g. De R$74,90 por R$39,90 (preço visto em 28/12/2026), com frete grátis usando cupom. Suplemento alimentar para adultos: não é medicamento e não é indicado para gestantes, lactantes e crianças. Pode conter amendoim, leite, soja e ovo.",
    "preco": "39,90",
    "vendidos": 100000,
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820l8-ms0du9lcw8p1d3",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820l8-ms0du9lcw8p1d3",
      "https://down-br.img.susercontent.com/file/br-11134207-820mb-ms48e01aj30k4a",
      "https://down-br.img.susercontent.com/file/br-11134207-820lz-ms2tbwce2hon4b"
    ],
    "link": "https://s.shopee.com.br/8fV48mJfEn",
    "selo": "+100 mil vendidos",
    "categoria": "treino",
    "shopId": "1242044379",
    "itemId": "18699254225",
    "novo": true
  },
  {
    "nome": "Tablet VAIO TL10 8GB 128GB com teclado magnético, tela 10,4\" 2K, 4G e Wi-Fi",
    "slug": "tablet-vaio-tl10-com-teclado",
    "chamada": "Tablet com teclado que vira notebook",
    "descricao": "Tablet VAIO TL10 com teclado magnético de conexão inteligente. Tela de 10,4\" com resolução 2K (1200 x 2000), processador octa-core, 8GB de RAM e 128GB de armazenamento (expansível até 1TB com micro-SD). Bateria de 7000mAh, 4G e Wi-Fi dual band, GPS, câmera traseira de 8MP e selfie de 5MP, Android 13. De R$1.899 por R$1.469,59 em 10x R$146,96 sem juros no Mercado Livre.",
    "preco": "1.469,59",
    "vendidos": 50000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_655070-MLA121376137497_112026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_655070-MLA121376137497_112026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_629666-MLA112801174543_062026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_873868-MLA111714342792_062026-F.webp"
    ],
    "link": "https://meli.la/1QWkvnX",
    "selo": "22% OFF",
    "categoria": "tecnologia",
    "loja": "ml",
    "itemId": "MLB23612880",
    "esgotado": true
  },
  {
    "nome": "Jogo de panelas Brinox Ceramic Life Smart Plus Vanilla 8 peças",
    "slug": "jogo-de-panelas-brinox-8-pecas",
    "chamada": "Jogo de panelas que nada gruda",
    "descricao": "Revestimento cerâmico antiaderente Pro Ceramic Premium com tecnologia Mineral Resist, livre de metais pesados. Alumínio de 2,5 mm, cabos soft-touch que não esquentam e tampas de vidro temperado com saída de vapor. Vem com 2 caçarolas (24 cm 4,55 L e 20 cm 2,55 L), 2 panelas (18 cm 1,55 L e 16 cm 1,25 L), 2 frigideiras (20 cm e 14 cm), 1 grill 24 cm e 1 fervedor de 1 L. Para fogão a gás, elétrico ou vitrocerâmico (não serve em indução). Não vai à lava-louças nem ao forno.",
    "preco": "489,90",
    "vendidos": 100000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_911575-MLA115299730288_082026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_911575-MLA115299730288_082026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_763755-MLA107649296221_022026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_919304-MLA119456052269_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_779864-MLA119455282751_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_717276-MLA119455401459_102026-F.webp"
    ],
    "link": "https://meli.la/1JY1T7B",
    "selo": "+100 mil vendidos",
    "categoria": "cozinha",
    "loja": "ml",
    "itemId": "MLB32717965"
  },
  {
    "nome": "Varal de chão grande 3 andares dobrável com rodinhas, 1,70 m",
    "slug": "varal-de-chao-3-andares",
    "chamada": "Roupa secando em pé, sem ocupar a casa",
    "descricao": "Varal de chão vertical com 3 prateleiras de altura regulável, 4 rodinhas pra levar pra qualquer canto, 2 abas laterais pra cabides e barra pra sapatos. Aço e plástico, aguenta até 10 kg e tem 1,70 m de altura. Dobrável, vem com manual de montagem.",
    "preco": "69,90",
    "vendidos": 250000,
    "nota": 4.6,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_854633-MLA119226640033_102026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_854633-MLA119226640033_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_856661-MLA117612556418_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_798782-MLA110350712233_042026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_922077-MLA110350798597_042026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_856865-MLA110350404179_042026-F.webp"
    ],
    "link": "https://meli.la/1nQyMeV",
    "selo": "+250 mil vendidos",
    "categoria": "casa",
    "loja": "ml",
    "itemId": "MLB26417959"
  },
  {
    "nome": "Papel de parede adesivo tijolinho 3D, rolo 45 cm x 5 m",
    "slug": "papel-de-parede-tijolinho",
    "chamada": "Parede de tijolinho sem obra",
    "descricao": "PVC autoadesivo com textura de tijolinho: dispensa cola e corta com tesoura ou estilete. Cada rolo tem 45 cm x 5 m (até 2,25 m²) e limpa com pano úmido. Três cores: laranja com bege, marrom com bege e salmão com bege. R$27,86 com cupom.",
    "preco": "30,96",
    "vendidos": 31,
    "nota": 5,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820lz-mu6vcm48gx6p3d",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820lz-mu6vcm48gx6p3d",
      "https://down-br.img.susercontent.com/file/br-11134207-820m4-mutz31vlbfghbd",
      "https://down-br.img.susercontent.com/file/br-11134207-820lr-mutz31vkoydc2b",
      "https://down-br.img.susercontent.com/file/br-11134207-820lk-mutz31vknjswc0",
      "https://down-br.img.susercontent.com/file/br-11134207-820l4-mutz31vkm58gbf"
    ],
    "link": "https://s.shopee.com.br/8pnTnHRCDY",
    "selo": "Nota 5,0",
    "categoria": "casa",
    "shopId": "1935442881",
    "itemId": "58219794984",
    "esgotado": true
  },
  {
    "nome": "Placa de captura HDMI 4K 60fps USB 3.0, plug and play",
    "slug": "placa-de-captura-hdmi-4k",
    "chamada": "O jogo da TV aparecendo no notebook",
    "descricao": "Liga o HDMI do videogame, câmera ou decodificador na placa e um cabo no USB 3.0 do computador pra gravar ou fazer live. Captura em 4K 60fps, tem entrada e saída HDMI (continua jogando na TV) e entradas de fone e microfone. Plug and play, funciona no Windows, macOS e Linux.",
    "preco": "78,90",
    "vendidos": 5000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_610437-MLA108659991887_032026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_610437-MLA108659991887_032026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_884030-MLA108660768021_032026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_704495-MLA118468573447_092026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_636858-MLA116907177242_092026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_912616-MLA116907206954_092026-F.webp"
    ],
    "link": "https://meli.la/1yHboD5",
    "selo": "+5 mil vendidos",
    "categoria": "tecnologia",
    "loja": "ml",
    "itemId": "MLB66602339"
  },
  {
    "nome": "Fita de LED 10 metros direto na tomada, 120 LEDs por metro",
    "slug": "fita-de-led-10-metros",
    "chamada": "Quarto com luz de hotel gastando pouco",
    "descricao": "10 metros de fita com 120 LEDs por metro, ligada direto na tomada, sem fonte. Fina e flexível, já vem com dupla face pra colar em parede, sanca, móvel ou espelho. Escolha a cor da luz e a voltagem (127V ou 220V) no anúncio.",
    "preco": "48,41",
    "vendidos": 50000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_655411-MLA118107408213_092026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_655411-MLA118107408213_092026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_828991-MLA103748645052_012026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_652677-MLA104279367283_012026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_975438-MLA103749319008_012026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_686011-MLA109899317229_032026-F.webp"
    ],
    "link": "https://meli.la/131zsgV",
    "selo": "+50 mil vendidos",
    "categoria": "casa",
    "loja": "ml",
    "itemId": "MLB64099911"
  },
  {
    "nome": "Câmera lâmpada Wi-Fi 360° com visão noturna Full HD",
    "slug": "camera-lampada-wifi",
    "chamada": "Câmera que rosqueia no bocal da lâmpada",
    "descricao": "Instala no bocal padrão E27, sem obra. Full HD 1080p, visão noturna, gira 360° pelo app, detecção de movimento e áudio bidirecional (fala e escuta pelo celular).",
    "preco": "51,99",
    "vendidos": 10000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_769585-MLA120234166321_102026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_769585-MLA120234166321_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_679031-MLA120234991899_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_651077-MLA118568541014_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_941190-MLA118568158980_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_877983-MLA120233783257_102026-F.webp"
    ],
    "link": "https://meli.la/1oDYaks",
    "selo": "+10 mil vendidos",
    "categoria": "tecnologia",
    "loja": "ml",
    "itemId": "MLB81042469"
  },
  {
    "nome": "Copo térmico Stanley Pint Adventure 354ml (original)",
    "slug": "copo-stanley-pint-354ml",
    "chamada": "O copo Stanley pela metade do preço",
    "descricao": "Copo Stanley original de 354ml, com parede dupla e isolamento a vácuo. Aço inox 18/8 livre de BPA e não transpira por fora. De R$135 por R$68,18 (49% OFF), vendido pelo Mercado Livre.",
    "preco": "68,18",
    "vendidos": 500,
    "nota": 4.9,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_939934-MLA112194843981_052026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_939934-MLA112194843981_052026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_705852-MLA111183163722_052026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_756580-MLA112194754079_052026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_821681-MLA112194843997_052026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_790491-MLA112194991445_052026-F.webp"
    ],
    "link": "https://meli.la/1xtwoLt",
    "selo": "+500 vendidos",
    "categoria": "verao",
    "loja": "ml",
    "itemId": "MLB64381389",
    "combina": "MLB24221867",
    "esgotado": true
  },
  {
    "nome": "Garrafa térmica Stanley Quick Flip Go Bottle 710ml (original)",
    "slug": "garrafa-stanley-quick-flip-710ml",
    "chamada": "Stanley original, gelada por 12 horas",
    "descricao": "Garrafa Stanley Quick Flip de 710ml, por dentro e por fora em aço inox. Mantém a bebida gelada por 12 horas e quente por 8 horas. 28,3cm de altura e 410g.",
    "preco": "158,00",
    "vendidos": 100000,
    "nota": 4.9,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_699984-MLA119782608699_102026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_699984-MLA119782608699_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_873768-MLA119782580195_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_736996-MLA119781923253_102026-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_902508-MLA119782580223_102026-F.webp"
    ],
    "link": "https://meli.la/2HEdM7p",
    "selo": "+100 mil vendidos",
    "categoria": "verao",
    "loja": "ml",
    "itemId": "MLB24221867"
  },
  {
    "nome": "Cesto de roupa suja de bambu com tampa, redondo e forrado",
    "slug": "cesto-de-roupa-suja-bambu",
    "chamada": "Adeus roupa suja amontoada na cadeira",
    "descricao": "Feito à mão com bambu natural, forrado por dentro, com tampa que esconde o conteúdo e alças de corda. Dobrável para guardar. 1º mais vendido em Cestos de Roupa no Mercado Livre.",
    "preco": "59,99",
    "vendidos": 1000,
    "nota": 4.9,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_942304-MLA96090975058_102025-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_942304-MLA96090975058_102025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_754104-MLA96534928257_102025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_997147-MLA96534761285_102025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_740120-MLA96534849035_102025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_935369-MLA80333012785_102024-F.webp"
    ],
    "link": "https://meli.la/2jADUgb",
    "selo": "1º mais vendido",
    "categoria": "casa",
    "loja": "ml",
    "itemId": "MLB42478996",
    "esgotado": true
  },
  {
    "nome": "Copo térmico 473ml com caixa de som Bluetooth e tampa com abridor",
    "slug": "copo-termico-caixa-de-som",
    "chamada": "O copo que gela e toca música",
    "descricao": "Caixa de som Bluetooth removível e recarregável, com LED colorido. Aço inox, gelada por até 5 horas e quente por até 3 horas. Tampa com vedação e abridor de garrafa.",
    "preco": "65,90",
    "vendidos": 1000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_955674-MLB117337708148_102026-F-copo-termico-tampa-abridor-cerveja-caixa-som-bluetooth-473ml.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_955674-MLB117337708148_102026-F-copo-termico-tampa-abridor-cerveja-caixa-som-bluetooth-473ml.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_660072-MLB117151308901_092026-F-copo-termico-tampa-abridor-cerveja-caixa-som-bluetooth-473ml.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_626727-MLB117152729633_092026-F-copo-termico-tampa-abridor-cerveja-caixa-som-bluetooth-473ml.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_786072-MLB115700354134_092026-F-copo-termico-tampa-abridor-cerveja-caixa-som-bluetooth-473ml.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_720955-MLB115700354414_092026-F-copo-termico-tampa-abridor-cerveja-caixa-som-bluetooth-473ml.webp"
    ],
    "link": "https://meli.la/2Vj526g",
    "selo": "+1 mil vendidos",
    "categoria": "verao",
    "loja": "ml",
    "itemId": "MLB5263666062",
    "video": true
  },
  {
    "nome": "Mini compressor de ar portátil sem fio Verunto 150 PSI",
    "slug": "compressor-de-ar-portatil",
    "chamada": "Calibra o pneu em casa, sem ir ao posto",
    "descricao": "Bomba de ar sem fio com bateria de 4000mAh, display digital (PSI, bar e kPa) e lanterna LED. Serve para carro, moto, bike e bola. Recarrega no USB-C.",
    "preco": "71,09",
    "vendidos": 10000,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_695590-MLA110946316826_052026-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_695590-MLA110946316826_052026-F.webp",
      "img/bomba-v1.webp",
      "img/bomba-v2.webp"
    ],
    "link": "https://meli.la/2BWXbN2",
    "selo": "+10 mil vendidos",
    "categoria": "tecnologia",
    "loja": "ml",
    "itemId": "MLB56690567",
    "video": true
  },
  {
    "nome": "Adaptador de tomada universal 30W com 2 USB e 2 USB-C",
    "slug": "adaptador-de-tomada-universal",
    "chamada": "1 tomada que funciona em +150 países",
    "descricao": "Serve nas tomadas dos EUA, Europa, Reino Unido e Austrália e carrega 4 aparelhos juntos: 2 USB + 2 USB-C, 30W. Bivolt 127/220V.",
    "preco": "92,90",
    "vendidos": 100,
    "nota": 4.8,
    "img": "https://http2.mlstatic.com/D_NQ_NP_2X_805851-MLA99548337836_122025-F.webp",
    "fotos": [
      "https://http2.mlstatic.com/D_NQ_NP_2X_805851-MLA99548337836_122025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_928584-MLA92126004906_092025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_871436-MLA92125543114_092025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_738759-MLA92531111633_092025-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_685128-MLA92531238393_092025-F.webp"
    ],
    "link": "https://meli.la/1qFkHPN",
    "selo": "+100 vendidos",
    "categoria": "tecnologia",
    "loja": "ml",
    "itemId": "MLB47890982",
    "video": true,
    "esgotado": true
  },
  {
    "nome": "Cadeira de praia Mor alta de alumínio dobrável",
    "slug": "cadeira-de-praia-aluminio",
    "chamada": "Cadeira de praia que dura anos",
    "descricao": "Alumínio leve e resistente, modelo alto e mais confortável.",
    "preco": "119,90",
    "nota": 4.9,
    "vendidos": 10000,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7mn1mprd7b642",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7mn1mprd7b642",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7mmudfpu0xu8c",
      "https://down-br.img.susercontent.com/file/br-11134201-820lx-mr35nhelmhom07",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7mmudfpwu2qc6",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7mmudfpy8n66b"
    ],
    "link": "https://s.shopee.com.br/2LZCAsvDTw",
    "selo": "+10 mil vendidos",
    "categoria": "verao",
    "shopId": "1485007125",
    "itemId": "23498337370",
    "video": true
  },
  {
    "nome": "Esteira de praia térmica impermeável anti-areia",
    "slug": "esteira-de-praia",
    "chamada": "Esteira que não junta areia",
    "descricao": "Impermeável, dobrável e portátil. Praia e piquenique.",
    "preco": "70,20",
    "nota": 4.9,
    "img": "https://down-br.img.susercontent.com/file/sg-11134201-8261g-ml3xppx7j5zb00",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-82626-ml3xpobi2osn0f",
      "https://down-br.img.susercontent.com/file/sg-11134201-8261g-ml3xppx7j5zb00",
      "https://down-br.img.susercontent.com/file/sg-11134201-8260o-ml3xpnw3mdc381",
      "https://down-br.img.susercontent.com/file/sg-11134201-8262b-ml3xpo1c035u42",
      "https://down-br.img.susercontent.com/file/sg-11134201-82629-ml3xprfpm51g4b"
    ],
    "link": "https://s.shopee.com.br/5AtNY7sQCM",
    "selo": "+300 vendidos",
    "categoria": "verao",
    "shopId": "429262942",
    "itemId": "53706391602",
    "video": true,
    "vendidos": 330
  },
  {
    "nome": "Dispenser de detergente com suporte para esponja 500ml",
    "slug": "dispenser-de-detergente",
    "chamada": "Detergente na esponja com um aperto",
    "descricao": "Aperta a esponja e o detergente sobe. Gasta menos e a pia fica seca.",
    "preco": "31,99",
    "nota": 4.8,
    "aPartir": true,
    "vendidos": 20000,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820lq-mn5snvdj73eof6",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820lq-mn5snvdj73eof6",
      "https://down-br.img.susercontent.com/file/br-11134207-820lf-mn5snvdj02kgdd",
      "https://down-br.img.susercontent.com/file/br-11134207-820ld-mn5snvdj5ou866",
      "https://down-br.img.susercontent.com/file/br-11134207-820lt-mn5snvdj2vpcd5",
      "https://down-br.img.susercontent.com/file/br-11134207-820la-mr1sdlktvguda4"
    ],
    "link": "https://s.shopee.com.br/4qGX6JuTdw",
    "selo": "+20 mil vendidos",
    "categoria": "cozinha",
    "shopId": "402450553",
    "itemId": "18850902830",
    "video": true
  },
  {
    "nome": "Cabo carregador 3 em 1 retrátil (iPhone, USB-C e micro USB)",
    "slug": "cabo-carregador-3-em-1",
    "chamada": "Um cabo pra família toda",
    "descricao": "Serve em iPhone e Android. Recolhe e cabe na bolsa.",
    "preco": "12,80",
    "aPartir": true,
    "nota": 4.7,
    "img": "https://down-br.img.susercontent.com/file/cn-11134207-7qukw-liimcob5bofqac",
    "fotos": [
      "https://down-br.img.susercontent.com/file/cn-11134207-7qukw-liimcob5bofqac",
      "https://down-br.img.susercontent.com/file/cn-11134207-7qukw-liimcobfqq2e53",
      "https://down-br.img.susercontent.com/file/cn-11134207-7qukw-liimcobfb9tiaa",
      "https://down-br.img.susercontent.com/file/cn-11134207-7qukw-liimcobg66bac5",
      "https://down-br.img.susercontent.com/file/cn-11134207-7qukw-liimcobg66iiea"
    ],
    "link": "https://s.shopee.com.br/1LgevvBBf2",
    "categoria": "tecnologia",
    "shopId": "867108347",
    "itemId": "23391627027",
    "video": true,
    "esgotado": true
  },
  {
    "nome": "Tapete mágico de banheiro super absorvente 40x60cm",
    "slug": "tapete-de-banheiro-absorvente",
    "chamada": "A água some em segundos",
    "descricao": "Secagem rápida e antiderrapante. Sem tapete encharcado.",
    "preco": "12,99",
    "nota": 4.8,
    "aPartir": true,
    "vendidos": 10000,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820ls-msfxtq2kwpacee",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820ls-msfxtq2kwpacee",
      "https://down-br.img.susercontent.com/file/sg-11134201-823p8-moh0549lam8bd4",
      "https://down-br.img.susercontent.com/file/sg-11134201-823pn-moh054inx0jw4d",
      "https://down-br.img.susercontent.com/file/sg-11134201-823q9-moh053usc9oh47",
      "https://down-br.img.susercontent.com/file/br-11134207-820m1-mogyx7ldatc03b"
    ],
    "link": "https://s.shopee.com.br/7Kxs4nA7Zn",
    "selo": "+10 mil vendidos",
    "categoria": "casa",
    "shopId": "1833357051",
    "itemId": "58261036911",
    "video": true
  },
  {
    "nome": "Balança digital de cozinha 10kg (pilhas inclusas)",
    "slug": "balanca-digital-de-cozinha",
    "chamada": "Receita e dieta na medida certa",
    "descricao": "Pesa de 1g a 10kg, com tara. Já vem com pilhas.",
    "preco": "18,90",
    "nota": 4.9,
    "vendidos": 300000,
    "img": "https://down-br.img.susercontent.com/file/br-11134207-820ls-mqg6n5hzpc037f",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820ls-mqg6n5hzpc037f",
      "https://down-br.img.susercontent.com/file/br-11134207-820ld-mqg6n5hzqqkj29",
      "https://down-br.img.susercontent.com/file/br-11134207-820lk-mqg6n5hzs54z78",
      "https://down-br.img.susercontent.com/file/br-11134207-820ma-mqg6n5hztjpfc0"
    ],
    "link": "https://s.shopee.com.br/4fx6tzHqiW",
    "selo": "+300 mil vendidos",
    "categoria": "cozinha",
    "shopId": "847598018",
    "itemId": "17191520281",
    "video": true
  },
  {
    "nome": "Kit potes herméticos para geladeira com cesto removível",
    "slug": "potes-hermeticos-geladeira",
    "chamada": "Geladeira organizada, menos comida no lixo",
    "descricao": "Legumes e frutas duram mais e tudo fica à vista.",
    "preco": "34,90",
    "aPartir": true,
    "nota": 4.9,
    "vendidos": 10000,
    "img": "https://down-br.img.susercontent.com/file/sg-11134201-825ap-mr6baq9qnkzrc6",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-825ap-mr6baq9qnkzrc6",
      "https://down-br.img.susercontent.com/file/sg-11134201-825bb-mr6bartdwe0xdb",
      "https://down-br.img.susercontent.com/file/sg-11134201-825at-mr6batm57nk6e4",
      "https://down-br.img.susercontent.com/file/sg-11134201-8259v-mr6bav61mlmp40",
      "https://down-br.img.susercontent.com/file/sg-11134201-825ae-mr6bax0yfj0l99"
    ],
    "link": "https://s.shopee.com.br/7pu8flFjln",
    "selo": "+10 mil vendidos",
    "categoria": "organizacao",
    "shopId": "332179884",
    "itemId": "58265083673",
    "video": true
  },
  {
    "nome": "Cristaleira com espelho e fita LED (MDF)",
    "slug": "cristaleira-com-espelho-led",
    "chamada": "A cristaleira que ilumina a sala",
    "descricao": "R$914,94 no Pix com cupom. Espelho e fita LED.",
    "preco": "1.046,85",
    "nota": 4.9,
    "vendidos": 2000,
    "img": "img/cristaleira.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-7rd4m-m79avvhjdbsged",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rd5v-m79avwnfo1p2e6",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rd4o-m79avxow6lrd0e",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rd5c-m79avywqega773"
    ],
    "link": "https://s.shopee.com.br/9V2GDzFFHE",
    "selo": "+2 mil vendidos",
    "categoria": "casa",
    "shopId": "855489892",
    "itemId": "22098361574",
    "esgotado": true
  },
  {
    "nome": "Ampliador de tela 3D para celular",
    "slug": "ampliador-de-tela-celular",
    "chamada": "Transforme o celular numa telona",
    "descricao": "Filme, série, futebol e chamada de vídeo bem maiores. Não precisa de bateria nem de fio. Ótimo presente pra pais e avós.",
    "preco": "15,99",
    "nota": 4.6,
    "vendidos": 90000,
    "img": "img/lupa2.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-8259r-msm9j8fwpb0nbe",
      "https://down-br.img.susercontent.com/file/sg-11134201-8257v-mskzrs60dlvm75",
      "https://down-br.img.susercontent.com/file/sg-11134201-825aw-mskzrgf4s9oi61",
      "https://down-br.img.susercontent.com/file/sg-11134201-825ar-msm9l1cd15oi8a"
    ],
    "link": "https://s.shopee.com.br/AAHu8dfQke",
    "selo": "+90 mil vendidos",
    "categoria": "tecnologia",
    "destaque": true,
    "shopId": "461633669",
    "itemId": "14241654483"
  },
  {
    "nome": "Suporte de parede multifuncional (celular e controle)",
    "slug": "suporte-de-parede-celular",
    "chamada": "Celular carregando sem ficar no chão",
    "descricao": "Cola na parede sem furar e deixa o celular carregando em pé. Guarda controle e óculos também.",
    "preco": "9,89",
    "nota": 4.9,
    "vendidos": 100000,
    "img": "img/suporte1.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-8258x-msf4mu1o9q1124",
      "https://down-br.img.susercontent.com/file/78a5e2073ccace45f91c62559a66a70e",
      "https://down-br.img.susercontent.com/file/sg-11134201-8259f-msf4mu4r1ipw97",
      "https://down-br.img.susercontent.com/file/sg-11134201-825an-msf4mu2vm9ds5c",
      "https://down-br.img.susercontent.com/file/sg-11134201-8258s-msf4mu04v2130e"
    ],
    "link": "https://s.shopee.com.br/6VOdV4FaxG",
    "selo": "+100 mil vendidos",
    "categoria": "organizacao",
    "shopId": "832040275",
    "itemId": "23096150316",
    "aPartir": true
  },
  {
    "nome": "Organizador de pia com porta-pano e ganchos",
    "slug": "organizador-de-pia",
    "chamada": "Pia organizada sem furar nada",
    "preco": "21,90",
    "nota": 4.8,
    "vendidos": 20000,
    "img": "img/pia1.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134211-81zuj-mko49067n7cy5f",
      "https://down-br.img.susercontent.com/file/br-11134211-81ztj-mko49067olxe92",
      "https://down-br.img.susercontent.com/file/br-11134211-81ztr-mko49067q0huf8",
      "https://down-br.img.susercontent.com/file/br-11134211-81ztd-mko49067rf2a25",
      "https://down-br.img.susercontent.com/file/sg-11134201-824h8-me4wdtavxszpde"
    ],
    "link": "https://s.shopee.com.br/6fi3hOVwwo",
    "selo": "+20 mil vendidos",
    "categoria": "organizacao",
    "shopId": "988030305",
    "itemId": "22198885114",
    "video": true
  },
  {
    "nome": "Kit 7 organizadores de gaveta em acrílico",
    "slug": "organizador-de-gaveta",
    "chamada": "Gaveta bagunçada nunca mais",
    "preco": "24,90",
    "nota": 4.9,
    "vendidos": 10000,
    "img": "img/gaveta1.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-lku0lxrv5h0z0a",
      "https://down-br.img.susercontent.com/file/6b4901703134ec98403fe0ce570f6543",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m951t1ktyn9513",
      "https://down-br.img.susercontent.com/file/sg-11134201-22110-qf314928igjv75",
      "https://down-br.img.susercontent.com/file/sg-11134201-22110-wyza7be9igjv2b"
    ],
    "link": "https://s.shopee.com.br/2BFeL8Qg6S",
    "selo": "+10 mil vendidos",
    "categoria": "organizacao",
    "shopId": "455996615",
    "itemId": "21859949673",
    "aPartir": true
  },
  {
    "nome": "Mini processador sem fio 250ml",
    "slug": "mini-processador-de-alho",
    "chamada": "Pica alho e cebola em 5 segundos",
    "descricao": "Pica alho, cebola e salsinha em segundos, sem chorar e sem cheiro na mão. Recarrega no USB.",
    "preco": "22,99",
    "nota": 4.7,
    "vendidos": 100000,
    "img": "img/proc1.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820mg-mnxpmvljjwucb8",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-mc1tmmwnxynb1a",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m2xk3lc1c5c579",
      "https://down-br.img.susercontent.com/file/br-11134207-81ztc-mj3udlk9mg3q31",
      "https://down-br.img.susercontent.com/file/br-11134208-81z1k-mh4il2pxf9qd5c"
    ],
    "link": "https://s.shopee.com.br/AKbM2iw8y3",
    "selo": "+100 mil vendidos",
    "categoria": "cozinha",
    "shopId": "832036467",
    "itemId": "18931705150"
  },
  {
    "nome": "Batedor/mixer elétrico 2 em 1 recarregável",
    "slug": "mixer-batedor-de-leite",
    "chamada": "Cappuccino cremoso em 10 segundos",
    "descricao": "Faz espuma no leite e bate clara em neve. Recarregável, sem fio e cabe na gaveta.",
    "preco": "18,69",
    "nota": 4.8,
    "vendidos": 200000,
    "img": "img/mixer2.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-7rd48-lupf3z3a40mxf1",
      "https://down-br.img.susercontent.com/file/br-11134201-820la-mr34v6kcyghw97",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rd3s-lupf42ff87aked",
      "https://down-br.img.susercontent.com/file/sg-11134201-7rd5i-lupf444qqgrtc9"
    ],
    "link": "https://s.shopee.com.br/3B8BVXo5i0",
    "selo": "+200 mil vendidos",
    "categoria": "cozinha",
    "shopId": "415175805",
    "itemId": "22392992790"
  },
  {
    "nome": "Cozedor de ovos elétrico a vapor",
    "slug": "cozedor-de-ovos",
    "chamada": "Ovo cozido perfeito sem vigiar a panela",
    "descricao": "Ovo no ponto certo sem vigiar a panela. Cozinha vários de uma vez e faz legumes no vapor.",
    "preco": "30,98",
    "nota": 4.9,
    "vendidos": 70000,
    "img": "img/ovos2.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mfytb2po8gzk07",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mfytb2pyca2o3a",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mfytb2py9gxsf1",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mfytb2pyavi877",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mft5kdlizpxj1d"
    ],
    "link": "https://s.shopee.com.br/6q1TsH14Ws",
    "selo": "+70 mil vendidos",
    "categoria": "cozinha",
    "shopId": "1531826276",
    "itemId": "23199020709",
    "video": true,
    "aPartir": true
  },
  {
    "nome": "Fatiador de legumes Kitop",
    "slug": "fatiador-de-legumes",
    "chamada": "Couve fininha igual de restaurante",
    "descricao": "Couve fininha, cenoura e repolho em segundos, muito mais rápido que a faca.",
    "preco": "19,90",
    "nota": 4.8,
    "vendidos": 100000,
    "img": "img/fati1.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/2148a492309aaef6bcacf4f7158d642a",
      "https://down-br.img.susercontent.com/file/br-11134207-23030-vrlwrnk9x7nv3f",
      "https://down-br.img.susercontent.com/file/7a6e8f7f859673012ae4ef2e4c8a296f",
      "https://down-br.img.susercontent.com/file/edc0c4f22d09ed816c4e2de211d46f99",
      "https://down-br.img.susercontent.com/file/9896dc70f420805541d16635d50323e0"
    ],
    "link": "https://s.shopee.com.br/6VOdTgjrkM",
    "selo": "+100 mil vendidos",
    "categoria": "cozinha",
    "shopId": "386191827",
    "itemId": "11674191849"
  },
  {
    "nome": "Mini soprador a jato 130.000 RPM recarregável",
    "slug": "mini-soprador-recarregavel",
    "chamada": "Mini soprador que limpa tudo",
    "preco": "45,59",
    "nota": 4.8,
    "img": "img/soprador1.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-823r2-moy3i14gp0qz75",
      "https://down-br.img.susercontent.com/file/sg-11134201-823qr-moy3i0svpf67e6",
      "https://down-br.img.susercontent.com/file/sg-11134201-823pg-moy3i19ei2oe9f",
      "https://down-br.img.susercontent.com/file/sg-11134201-823pv-moy3i18ql24gd4",
      "https://down-br.img.susercontent.com/file/065fa25dc617ee4c692426cf901aacf2"
    ],
    "link": "https://s.shopee.com.br/5fpWSfxntD",
    "selo": "Nota 4,8",
    "categoria": "tecnologia",
    "shopId": "1102604016",
    "itemId": "58211751477",
    "esgotado": true
  },
  {
    "nome": "Kit clips organizadores de fios autoadesivos",
    "slug": "organizador-de-fios",
    "chamada": "Chega de fio bagunçado atrás dos móveis",
    "preco": "11,48",
    "nota": 4.9,
    "vendidos": 6000,
    "img": "img/fios.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820mf-mqcg6kpvkq2q82",
      "https://down-br.img.susercontent.com/file/br-11134207-820m2-mqcg6kpvdp8ie3",
      "https://down-br.img.susercontent.com/file/br-11134207-820l8-mqcg6kq0ewhsaa",
      "https://down-br.img.susercontent.com/file/br-11134207-820me-mqcg6kpvaw3ma8",
      "https://down-br.img.susercontent.com/file/br-11134207-820m0-mqcg6kpvf3syc8"
    ],
    "link": "https://s.shopee.com.br/4fwz2Mh2S9",
    "selo": "+6 mil vendidos",
    "categoria": "organizacao",
    "shopId": "1532748455",
    "itemId": "50113505774",
    "aPartir": true
  },
  {
    "nome": "Torneira gourmet inox com chuveirinho 360°",
    "slug": "torneira-gourmet",
    "chamada": "Pia com cara de cozinha gourmet",
    "preco": "25,88",
    "nota": 4.8,
    "vendidos": 3000,
    "img": "img/torneira.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134201-820m1-mqy5zlt9m2o726",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-ly4s9q9nfbx376",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-ly4s9q9ni51z7b",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-ly4s9q9nky6v32",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-ly4s9q9nmcrb95"
    ],
    "link": "https://s.shopee.com.br/5q8uyeNGqH",
    "selo": "+3 mil vendidos",
    "categoria": "cozinha",
    "shopId": "1007375842",
    "itemId": "23892527526",
    "aPartir": true
  },
  {
    "nome": "Desentupidor de pia, vaso e caixa de gordura",
    "slug": "desentupidor-de-pia",
    "chamada": "Pia entupida? Resolve sem encanador",
    "preco": "7,79",
    "nota": 4.7,
    "vendidos": 50000,
    "img": "img/desentupidor.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820ma-mnz1tlubehoi54",
      "https://down-br.img.susercontent.com/file/br-11134207-820mc-mnz1tlugbh8h36",
      "https://down-br.img.susercontent.com/file/br-11134207-820lj-mnz1tlueraisa5",
      "https://down-br.img.susercontent.com/file/br-11134207-820l7-mnz1tlubd34241"
    ],
    "link": "https://s.shopee.com.br/1B81zdWys",
    "selo": "+50 mil vendidos",
    "categoria": "casa",
    "shopId": "751932079",
    "itemId": "23594951442",
    "aPartir": true
  },
  {
    "nome": "10 ganchos adesivos transparentes",
    "slug": "ganchos-adesivos",
    "chamada": "Pendure tudo sem furar a parede",
    "preco": "14,99",
    "nota": 4.8,
    "vendidos": 30000,
    "img": "img/ganchos.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/sg-11134201-825bb-msuuw3fmwv7ldf",
      "https://down-br.img.susercontent.com/file/sg-11134201-8258m-msuv23au1gjt82",
      "https://down-br.img.susercontent.com/file/sg-11134201-825ay-msuuw3eq3i0wfb",
      "https://down-br.img.susercontent.com/file/sg-11134201-825a5-msthu4ksjguh2c"
    ],
    "link": "https://s.shopee.com.br/3Vl09OVY38",
    "selo": "+30 mil vendidos",
    "categoria": "organizacao",
    "shopId": "1007375842",
    "itemId": "22898052964"
  },
  {
    "nome": "Carregador portátil 10.000mAh com cabo embutido",
    "slug": "carregador-portatil-powerbank",
    "chamada": "Nunca mais fique com 0% de bateria",
    "preco": "31,99",
    "vendidos": 20000,
    "nota": 4.6,
    "img": "img/powerbank.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mf41ipxjrwg70d",
      "https://down-br.img.susercontent.com/file/br-11134207-820m6-mspwa8tdh81zb8",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mf41ipxk0buvde",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mf41xwai5o9297",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mf41ipxjupl3d8"
    ],
    "link": "https://s.shopee.com.br/3B89jsOqSq",
    "selo": "+20 mil vendidos",
    "categoria": "tecnologia",
    "shopId": "406969593",
    "itemId": "22498946021"
  },
  {
    "nome": "Removedor de bolinhas de roupa",
    "slug": "removedor-de-bolinhas",
    "chamada": "Roupa com bolinha fica nova de novo",
    "preco": "14,99",
    "nota": 4.6,
    "vendidos": 10000,
    "img": "img/bolinhas.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-7qukw-lh4pr7ab23nv06",
      "https://down-br.img.susercontent.com/file/972ae87d17dc59e1eafe9ccb620ec286",
      "https://down-br.img.susercontent.com/file/br-11134207-7qukw-lh4pr7aazaizea",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mi9khh73sk5d71",
      "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mi9khh73wrup18"
    ],
    "link": "https://s.shopee.com.br/2BFecQXgfv",
    "selo": "+10 mil vendidos",
    "categoria": "casa",
    "shopId": "569114904",
    "itemId": "19098542872"
  },
  {
    "nome": "Bomba elétrica para galão de água",
    "slug": "bomba-para-galao-de-agua",
    "chamada": "Água do galão sem esforço",
    "preco": "23,99",
    "nota": 4.7,
    "vendidos": 9000,
    "img": "img/bomba.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-23010-ajrydomaq5lv75",
      "https://down-br.img.susercontent.com/file/f16a525549ddda9cbb7b8b7f9b0d8aa5",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7kh0y5fftte21",
      "https://down-br.img.susercontent.com/file/br-11134207-23010-9r6e7ifaq5lvfc",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7kh27wqpm4q5f"
    ],
    "link": "https://s.shopee.com.br/Lo0R3efOa",
    "selo": "+9 mil vendidos",
    "categoria": "cozinha",
    "shopId": "832036467",
    "itemId": "19370925521",
    "aPartir": true
  },
  {
    "nome": "Luminária LED 60cm com sensor de movimento",
    "slug": "luminaria-led-com-sensor",
    "chamada": "Acende sozinha quando você chega",
    "preco": "45,99",
    "nota": 4.9,
    "vendidos": 10000,
    "img": "img/luz.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m127ffpuoi84a2",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m127ffpvdsg420",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m127ffpupwsk32",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m127ffpuu4hw96",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m127ffpv866c74"
    ],
    "link": "https://s.shopee.com.br/W7QdMe23d",
    "selo": "+10 mil vendidos",
    "categoria": "organizacao",
    "shopId": "1284751573",
    "itemId": "23793405864"
  },
  {
    "nome": "Luva removedora de pelos de pet",
    "slug": "luva-tira-pelos-pet",
    "chamada": "Pelo de pet sai na hora",
    "preco": "21,95",
    "nota": 4.9,
    "img": "img/luva.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820lu-mlc0f12vrabrac",
      "https://down-br.img.susercontent.com/file/sg-11134201-8261z-mkgglfhgp4p1ef",
      "https://down-br.img.susercontent.com/file/sg-11134201-8260z-mkgglge2akg085",
      "https://down-br.img.susercontent.com/file/sg-11134201-8262x-mkgglharbpc3d1",
      "https://down-br.img.susercontent.com/file/sg-11134201-825zv-mkggll0qs9ae5d"
    ],
    "link": "https://s.shopee.com.br/1BA2Rfw4Y",
    "selo": "+2 mil vendidos",
    "categoria": "pet",
    "shopId": "1323203204",
    "itemId": "58254858171",
    "video": true,
    "aPartir": true,
    "vendidos": 2000
  },
  {
    "nome": "Borrifador de azeite em vidro (air fryer)",
    "slug": "borrifador-de-azeite",
    "chamada": "Azeite na medida na air fryer",
    "preco": "30,00",
    "nota": 4.9,
    "img": "img/borrifador.webp",
    "fotos": [
      "https://down-br.img.susercontent.com/file/br-11134207-820m5-mthblqidu3up82",
      "https://down-br.img.susercontent.com/file/br-11134207-820li-mthblqibxa0zfa",
      "https://down-br.img.susercontent.com/file/br-11134207-820le-mthblqi0zz0g96",
      "https://down-br.img.susercontent.com/file/br-11134207-820mg-mthblqibugw3dd",
      "https://down-br.img.susercontent.com/file/br-11134207-820m9-mthblqiccq9vdc"
    ],
    "link": "https://s.shopee.com.br/BUaEkfIjb",
    "selo": "+900 vendidos",
    "categoria": "cozinha",
    "shopId": "1755527079",
    "itemId": "58218870510",
    "aPartir": true,
    "vendidos": 998
  }
];
