const transactions = [
  {
    id: 1796675964015,
    description: "Gengar e Pikachu",
    category: "Venda",
    price: 71,
    type: "income",
    created_at: "2026-12-07T20:39:24.015Z"
  },
  {
    id: 1796673333552,
    description: "kit natal Tamires",
    category: "Venda",
    price: 88,
    type: "income",
    created_at: "2026-12-07T19:55:33.552Z"
  },
  {
    id: 1796568551524,
    description: "Jesus e letreiro Cristina",
    category: "Venda",
    price: 76,
    type: "income",
    created_at: "2026-12-06T14:49:11.524Z"
  },
  {
    id: 1796305025243,
    description: "2 lembracinha ano novo Camili",
    category: "Venda",
    price: 7,
    type: "income",
    created_at: "2026-12-03T13:37:05.243Z"
  },
  {
    id: 1796304988064,
    description: "Boneco Morajo Dani",
    category: "Venda",
    price: 46,
    type: "income",
    created_at: "2026-12-03T13:36:28.064Z"
  },
  {
    id: 1796070187832,
    description: "2 Chaveiros Raquete + 2 de bailarina",
    category: "Venda",
    price: 28,
    type: "income",
    created_at: "2026-11-30T20:23:07.832Z"
  },
  {
    id: 1796001855565,
    description: "5 Copos Cabra macho ",
    category: "Venda",
    price: 470,
    type: "income",
    created_at: "2026-11-30T01:24:15.565Z"
  },
  {
    id: 1796001168163,
    description: "5 carimbos + Ejetor Candy lover",
    category: "Venda",
    price: 40,
    type: "income",
    created_at: "2026-11-30T01:12:48.163Z"
  },
  {
    id: 1795715741556,
    description: "50 chav. Tayane Nails",
    category: "Venda",
    price: 200,
    type: "income",
    created_at: "2026-11-26T17:55:41.556Z"
  },
  {
    id: 1795613899469,
    description: "Confeitaria 3D",
    category: "Serviço",
    price: 25,
    type: "outcome",
    created_at: "2026-11-25T13:38:19.469Z"
  },
  {
    id: 1795610629774,
    description: "10 Capela Luiz",
    category: "Venda",
    price: 50,
    type: "income",
    created_at: "2026-11-25T12:43:49.774Z"
  },
  {
    id: 1795454296107,
    description: "Secadora Creality",
    category: "Investimento",
    price: 500,
    type: "outcome",
    created_at: "2026-11-23T17:18:16.107Z"
  },
  {
    id: 1795400098270,
    description: "50 chav. NKNails Designer",
    category: "Venda",
    price: 200,
    type: "income",
    created_at: "2026-11-23T02:14:58.270Z"
  },
  {
    id: 1795193366369,
    description: "Kit Natal Nara Redenção",
    category: "Venda",
    price: 100,
    type: "income",
    created_at: "2026-11-20T16:49:26.369Z"
  },
  {
    id: 1795193298547,
    description: "Mega Sharpedo + carimbo",
    category: "Venda",
    price: 35,
    type: "income",
    created_at: "2026-11-20T16:48:18.547Z"
  },
  {
    id: 1795192963689,
    description: "Divulgação Bambam",
    category: "Investimento",
    price: 300,
    type: "income",
    created_at: "2026-11-20T16:42:43.689Z"
  },
  {
    id: 1795009440506,
    description: "14 mini JESUS",
    category: "Venda",
    price: 224,
    type: "income",
    created_at: "2026-11-18T13:44:00.506Z"
  },
  {
    id: 1795008252821,
    description: "10 Capela SB",
    category: "Venda",
    price: 50,
    type: "income",
    created_at: "2026-11-18T13:24:12.821Z"
  },
  {
    id: 1795007439375,
    description: "9 chave. Du corte",
    category: "Venda",
    price: 63,
    type: "income",
    created_at: "2026-11-18T13:10:39.375Z"
  },
  {
    id: 1794837735908,
    description: "3 capela Luiz",
    category: "Venda",
    price: 21,
    type: "income",
    created_at: "2026-11-16T14:02:15.908Z"
  },
  {
    id: 1794837709519,
    description: "10 cha. AL atualização",
    category: "Venda",
    price: 50,
    type: "income",
    created_at: "2026-11-16T14:01:49.519Z"
  },
  {
    id: 1794664570215,
    description: "Organizador Colosso Deposito",
    category: "Venda",
    price: 70,
    type: "income",
    created_at: "2026-11-14T13:56:10.215Z"
  },
  {
    id: 1794593078382,
    description: " n senhora Hebert",
    category: "Venda",
    price: 14,
    type: "income",
    created_at: "2026-11-13T18:04:38.382Z"
  },
  {
    id: 1794569891358,
    description: "18 Chaveiros Debora",
    category: "Venda",
    price: 126,
    type: "income",
    created_at: "2026-11-13T11:38:11.358Z"
  },
  {
    id: 1794314393598,
    description: "51 Capelas igreja constantinos",
    category: "Venda",
    price: 357,
    type: "income",
    created_at: "2026-11-10T12:39:53.598Z"
  },
  {
    id: 1793795580096,
    description: "fila dourado/branco",
    category: "Produto",
    price: 210,
    type: "outcome",
    created_at: "2026-11-04T12:33:00.096Z"
  },
  {
    id: 1793622109353,
    description: "Suporte controle",
    category: "Venda",
    price: 23,
    type: "income",
    created_at: "2026-11-02T12:21:49.353Z"
  },
  {
    id: 1793622092003,
    description: "Kit Natal Dani",
    category: "Venda",
    price: 115,
    type: "income",
    created_at: "2026-11-02T12:21:32.003Z"
  },
  {
    id: 1793301545624,
    description: "3 Ejetores ",
    category: "Venda",
    price: 17,
    type: "income",
    created_at: "2026-10-29T19:19:05.624Z"
  },
  {
    id: 1793301501359,
    description: "N S aparecida",
    category: "Venda",
    price: 14,
    type: "income",
    created_at: "2026-10-29T19:18:21.359Z"
  },
  {
    id: 1793301415778,
    description: "300 Clipes",
    category: "Venda",
    price: 250,
    type: "income",
    created_at: "2026-10-29T19:16:55.778Z"
  },
  {
    id: 1792759613167,
    description: "Doce e Arte Kit",
    category: "Venda",
    price: 47,
    type: "income",
    created_at: "2026-10-23T12:46:53.167Z"
  },
  {
    id: 1792759557964,
    description: "Medalha Vitoria",
    category: "Venda",
    price: 17,
    type: "income",
    created_at: "2026-10-23T12:45:57.964Z"
  },
  {
    id: 1791466211778,
    description: "AMS Lite",
    category: "Outros",
    price: 1446,
    type: "outcome",
    created_at: "2026-10-08T13:30:11.778Z"
  },
  {
    id: 1791306206224,
    description: "Tácyta Doceria ",
    category: "Venda",
    price: 88,
    type: "income",
    created_at: "2026-10-06T17:03:26.224Z"
  },
  {
    id: 1791304420776,
    description: "Hanna 30 chaveiros",
    category: "Venda",
    price: 160,
    type: "income",
    created_at: "2026-10-06T16:33:40.776Z"
  },
  {
    id: 1791304362329,
    description: "Capela SB",
    category: "Venda",
    price: 250,
    type: "income",
    created_at: "2026-10-06T16:32:42.329Z"
  },
  {
    id: 1790174038881,
    description: "Kuririn E Goku - Leandro",
    category: "Venda",
    price: 120,
    type: "income",
    created_at: "2026-09-23T14:33:58.881Z"
  },
  {
    id: 1789651167031,
    description: "Goku SSJ4 Luana",
    category: "Venda",
    price: 60,
    type: "income",
    created_at: "2026-09-17T13:19:27.031Z"
  },
  {
    id: 1789249207923,
    description: "Etech Info 30 chaveiros",
    category: "Venda",
    price: 150,
    type: "income",
    created_at: "2026-09-12T21:40:07.923Z"
  },
  {
    id: 1789047808728,
    description: "Santa Rita 10 unidades - Paroquia Redenção",
    category: "Venda",
    price: 150,
    type: "income",
    created_at: "2026-09-10T13:43:28.728Z"
  },
  {
    id: 1788754123587,
    description: "Tarcisio Almeida - organizador de laminas",
    category: "Venda",
    price: 22,
    type: "income",
    created_at: "2026-09-07T04:08:43.587Z"
  },
  {
    id: 1788754014138,
    description: "Joanete Placa Pix",
    category: "Venda",
    price: 23,
    type: "income",
    created_at: "2026-09-07T04:06:54.138Z"
  },
  {
    id: 1788573299366,
    description: "Du corte - organizador de laminas",
    category: "Venda",
    price: 22,
    type: "income",
    created_at: "2026-09-05T01:54:59.366Z"
  },
  {
    id: 1788573252152,
    description: "Fernando Metalurgica Kit placas pix/wifi",
    category: "Venda",
    price: 69,
    type: "income",
    created_at: "2026-09-05T01:54:12.152Z"
  },
  {
    id: 1788573204228,
    description: "KL Bolo - Kits ejetor safari/Cortado Spider",
    category: "Venda",
    price: 94,
    type: "income",
    created_at: "2026-09-05T01:53:24.228Z"
  },
  {
    id: 1788527598949,
    description: "Tarcisio Almeida - kit placa pix",
    category: "Venda",
    price: 43,
    type: "income",
    created_at: "2026-09-04T13:13:18.949Z"
  },
  {
    id: 1788527567498,
    description: "Du corte - Kit placas pix e wifi ",
    category: "Venda",
    price: 69,
    type: "income",
    created_at: "2026-09-04T13:12:47.498Z"
  },
  {
    id: 1788527511453,
    description: "MT Barber 30 unid",
    category: "Venda",
    price: 150,
    type: "income",
    created_at: "2026-09-04T13:11:51.453Z"
  },
  {
    id: 1788527404526,
    description: "Glais Capela 52 unidades",
    category: "Venda",
    price: 234,
    type: "income",
    created_at: "2026-09-04T13:10:04.526Z"
  },
  {
    id: 1788527205768,
    description: "Fila Preto Velvet/100 argolas/kit de pinceis acrilicos",
    category: "Outros",
    price: 220,
    type: "outcome",
    created_at: "2026-09-04T13:06:45.768Z"
  },
  {
    id: 1788123904943,
    description: "Fila Branco Off white/dourado silk",
    category: "Outros",
    price: 225,
    type: "outcome",
    created_at: "2026-08-30T21:05:04.943Z"
  },
  {
    id: 1787340856140,
    description: "Bambu A1 mini 2",
    category: "Outros",
    price: 1842,
    type: "outcome",
    created_at: "2026-08-21T19:34:16.140Z"
  },
  {
    id: 1787335755438,
    description: "Dobrador de papel - KL Bolos",
    category: "Venda",
    price: 74,
    type: "income",
    created_at: "2026-08-21T18:09:15.438Z"
  },
  {
    id: 1787335700161,
    description: "Boneco Sonic",
    category: "Venda",
    price: 50,
    type: "income",
    created_at: "2026-08-21T18:08:20.161Z"
  },
  {
    id: 1787175390995,
    description: "Vaso Spiral 10cm",
    category: "Venda",
    price: 38,
    type: "income",
    created_at: "2026-08-19T21:36:30.995Z"
  },
  {
    id: 1787105410318,
    description: "Letreiros  - Maria Clara e vitoria",
    category: "Venda",
    price: 40,
    type: "income",
    created_at: "2026-08-19T02:10:10.318Z"
  },
  {
    id: 1787105281251,
    description: "Cortadores de biscoito - KL Bolos",
    category: "Venda",
    price: 30,
    type: "income",
    created_at: "2026-08-19T02:08:01.251Z"
  },
  {
    id: 1787105196006,
    description: "5 ponteiras - Sogra",
    category: "Venda",
    price: 20,
    type: "income",
    created_at: "2026-08-19T02:06:36.006Z"
  },
  {
    id: 1786755346591,
    description: "Fila Marrom/Marrom claro/Azul/Amarelo",
    category: "Outros",
    price: 480,
    type: "outcome",
    created_at: "2026-08-15T00:55:46.591Z"
  },
  {
    id: 1786755309311,
    description: "Chaveiros New Life 100 unid",
    category: "Venda",
    price: 300,
    type: "income",
    created_at: "2026-08-15T00:55:09.311Z"
  },
  {
    id: 1786755268270,
    description: "Letreiro YK Designer",
    category: "Venda",
    price: 50,
    type: "income",
    created_at: "2026-08-15T00:54:28.270Z"
  },
  {
    id: 1786624701230,
    description: "Fila Bege/Red/Roxo + Argolas + Alicates",
    category: "Outros",
    price: 373,
    type: "outcome",
    created_at: "2026-08-13T12:38:21.230Z"
  },
  {
    id: 1786394295433,
    description: "Letreiro Maria Aurora",
    category: "Venda",
    price: 45,
    type: "income",
    created_at: "2026-08-10T20:38:15.433Z"
  },
  {
    id: 1786197127406,
    description: "Filamento Cinza/Laranja ",
    category: "Outros",
    price: 207,
    type: "outcome",
    created_at: "2026-08-08T13:52:07.406Z"
  },
  {
    id: 1785702229556,
    description: "Suporte puxa saco ACM 10 unidades",
    category: "Venda",
    price: 200,
    type: "income",
    created_at: "2026-08-02T20:23:49.556Z"
  },
  {
    id: 1785681214845,
    description: "Embalagens e kit cola tekbond ",
    category: "Outros",
    price: 106,
    type: "outcome",
    created_at: "2026-08-02T14:33:34.845Z"
  },
  {
    id: 1785524528718,
    description: "Tábua para mesa",
    category: "Outros",
    price: 100,
    type: "outcome",
    created_at: "2026-07-31T19:02:08.718Z"
  },
  {
    id: 1785524477046,
    description: "Fila Preto/Branco",
    category: "Outros",
    price: 172,
    type: "outcome",
    created_at: "2026-07-31T19:01:17.046Z"
  },
  {
    id: 1785524387192,
    description: "Argolas + Fila Rosa/Azul",
    category: "Outros",
    price: 234,
    type: "outcome",
    created_at: "2026-07-31T18:59:47.192Z"
  },
  {
    id: 1785524306628,
    description: "Hotend bico 0.2",
    category: "Outros",
    price: 77,
    type: "outcome",
    created_at: "2026-07-31T18:58:26.628Z"
  },
  {
    id: 1785524067793,
    description: "Bambu A1 mini",
    category: "Outros",
    price: 2096,
    type: "outcome",
    created_at: "2026-07-31T18:54:27.793Z"
  }
];

const monthlyGoals = {
  "2026-11": 1500,
  "2026-12": 2000
};
