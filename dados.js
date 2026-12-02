/* =====================================================
   ÁREA PARA EDITAR (não precisa mexer no resto do arquivo)
   ===================================================== */

/* 1) Link do grupo do WhatsApp (vale para todos os botões do site) */
var GRUPO = "https://chat.whatsapp.com/JaKWukusKKQLpF3wxwDy0z?s=cl&p=i&iam=2;

/* 2) Ofertas. Para adicionar uma nova, copie um bloco { ... }, cole abaixo e troque os dados.
   cat   = categoria (cria o filtro sozinho)
   emoji = desenho usado quando não há foto
   img   = endereço (https://...) da foto do produto. Deixe "" para usar o emoji
   de    = preço anterior (deixe 0 se não tiver)   por = preço promocional
   desc  = % de desconto. Deixe 0 para calcular sozinho quando houver "de" e "por"
   link  = link da oferta na loja. Deixe "" para levar ao grupo
   exemplo = true mostra a etiqueta "Exemplo". Use false nas ofertas reais */
var OFERTAS = [
 {cat:"Natal",emoji:"🎄",nome:"Kit 10 Pendentes de Pelúcia Enfeite Árvore de Natal 16cm",loja:"Mercado Livre",de:84.90,por:49.24,desc:42,img:"",link:"https://meli.la/31coXh7",exemplo:false},,
 {cat:"Casa",emoji:"👕",nome:"Kit 50 Cabides Reforçados",loja:"Mercado Livre",de:0,por:29.99,desc:0,img:"",link:"https://meli.la/2Rt2Knh",exemplo:false},
 {cat:{cat:"Suplementos",emoji:"💪",nome:"Creatina Turbo 500g Refil Black Skull USA Sem Sabor",loja:"Mercado Livre",de:78.90,por:34.90,desc:56,img:"",link:"https://meli.la/2GSQNvw",exemplo:false},
 

/* 3) Cupons. Para adicionar um novo, copie um bloco { ... } e troque os dados.
   validade = texto livre (ex.: "até 30/12") ou "" para não mostrar */
var PROMOS DO DOG =
   {cat:"Ofertas",emoji:"🛒",nome:"Ofertas no Mercado Livre — Confira aqui o que o Dog achou para você",loja:"Mercado Livre",de:0,por:0,desc:0,img:"",link:"https://mercadolivre.com/sec/2jxkxJC",exemplo:false},

/* =====================================================
   FIM DA ÁREA DE EDIÇÃO
   ===================================================== */
