/* =====================================================
   ÁREA PARA EDITAR (não precisa mexer no resto do arquivo)
   ===================================================== */

/* 1) Link do grupo do WhatsApp (vale para todos os botões do site) */
var GRUPO = "https://chat.whatsapp.com/EOrqNFT72tLHYjBCgcOIfu?s=cl&p=i&iam=2";

/* 2) Ofertas. Para adicionar uma nova, copie um bloco { ... }, cole abaixo e troque os dados.
   cat   = categoria (cria o filtro sozinho)
   emoji = desenho usado quando não há foto
   img   = endereço (https://...) da foto do produto. Deixe "" para usar o emoji
   de    = preço anterior (deixe 0 se não tiver)   por = preço promocional
   desc  = % de desconto. Deixe 0 para calcular sozinho quando houver "de" e "por"
   link  = link da oferta na loja. Deixe "" para levar ao grupo
   exemplo = true mostra a etiqueta "Exemplo". Use false nas ofertas reais */
var OFERTAS = [
 {cat:"Eletrônicos",emoji:"🎧",nome:"Produto exemplo: fone de ouvido sem fio",loja:"Loja exemplo",de:200,por:150,desc:0,img:"",link:"",exemplo:true},
 {cat:"Casa",emoji:"🍳",nome:"Produto exemplo: fritadeira elétrica",loja:"Loja exemplo",de:400,por:300,desc:0,img:"",link:"",exemplo:true},
 {cat:"Moda",emoji:"👟",nome:"Produto exemplo: tênis esportivo",loja:"Loja exemplo",de:300,por:150,desc:0,img:"",link:"",exemplo:true},
 {cat:"Beleza",emoji:"💄",nome:"Produto exemplo: kit de cuidados com a pele",loja:"Loja exemplo",de:0,por:90,desc:0,img:"",link:"",exemplo:true},
 {cat:"Pet",emoji:"🦴",nome:"Produto exemplo: petisco para cães",loja:"Loja exemplo",de:50,por:40,desc:0,img:"",link:"",exemplo:true},
 {cat:"Mercado",emoji:"🛒",nome:"Produto exemplo: item de supermercado",loja:"Loja exemplo",de:0,por:0,desc:0,img:"",link:"",exemplo:true}
];

/* 3) Cupons. Para adicionar um novo, copie um bloco { ... } e troque os dados.
   validade = texto livre (ex.: "até 30/12") ou "" para não mostrar */
var CUPONS = [
 {loja:"Loja exemplo",titulo:"10% OFF",regra:"Em compras selecionadas",codigo:"EXEMPLO10",validade:"",link:"",exemplo:true},
 {loja:"Loja exemplo",titulo:"R$ 20 OFF",regra:"Na primeira compra pelo app",codigo:"EXEMPLO20",validade:"",link:"",exemplo:true},
 {loja:"Loja exemplo",titulo:"Frete grátis",regra:"Em pedidos selecionados",codigo:"EXEMPLOFRETE",validade:"",link:"",exemplo:true}
];

/* =====================================================
   FIM DA ÁREA DE EDIÇÃO
   ===================================================== */
