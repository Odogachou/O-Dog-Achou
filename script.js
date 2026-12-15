(function () {
  if (typeof DADOS_SITE === "undefined") return;

  function safeUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim()) ? url.trim() : "#";
  }

  function esc(texto) {
    return String(texto == null ? "" : texto).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Faixa animada do topo
  var trilho = document.getElementById("faixa-trilho");
  if (trilho && DADOS_SITE.faixaTopo) {
    var msg = esc(DADOS_SITE.faixaTopo);
    trilho.innerHTML = "<span>" + msg + "</span><span>" + msg + "</span><span>" + msg + "</span><span>" + msg + "</span>";
  }

  // Banner do topo
  var imgTopo = document.getElementById("img-topo");
  if (imgTopo && DADOS_SITE.bannerTopo) {
    imgTopo.src = DADOS_SITE.bannerTopo;
  }

  // Grupo principal
  if (DADOS_SITE.grupoPrincipal) {
    var gp = DADOS_SITE.grupoPrincipal;
    var btnGp = document.getElementById("btn-grupo-principal");
    if (btnGp) btnGp.href = safeUrl(gp.link);
    var tGp = document.getElementById("titulo-grupo-principal");
    if (tGp && gp.titulo) tGp.textContent = gp.titulo;
    var sGp = document.getElementById("subtitulo-grupo-principal");
    if (sGp && gp.subtitulo) sGp.textContent = gp.subtitulo;
    var aGp = document.getElementById("texto-alerta-grupo");
    if (aGp && gp.alerta) aGp.textContent = gp.alerta;
  }

  // Grupo feminino
  if (DADOS_SITE.grupoFeminino) {
    var gf = DADOS_SITE.grupoFeminino;
    var btnGf = document.getElementById("btn-grupo-feminino");
    if (btnGf) btnGf.href = safeUrl(gf.link);
    var imgGf = document.getElementById("img-grupo-feminino");
    if (imgGf && gf.imagem) imgGf.src = gf.imagem;
    var tGf = document.getElementById("titulo-grupo-feminino");
    if (tGf && gf.titulo) tGf.textContent = gf.titulo;
    var sGf = document.getElementById("subtitulo-grupo-feminino");
    if (sGf && gf.subtitulo) sGf.textContent = gf.subtitulo;
  }

  // Instagram
  if (DADOS_SITE.instagram) {
    var ig = DADOS_SITE.instagram;
    var btnIg = document.getElementById("btn-instagram");
    if (btnIg) btnIg.href = safeUrl(ig.link);
    var tIg = document.getElementById("titulo-instagram");
    if (tIg && ig.titulo) tIg.textContent = ig.titulo;
    var sIg = document.getElementById("subtitulo-instagram");
    if (sIg && ig.subtitulo) sIg.textContent = ig.subtitulo;
  }

  // Cupons (opcional)
  var secaoCupons = document.getElementById("secao-cupons");
  var listaCupons = document.getElementById("lista-cupons");
  if (secaoCupons && listaCupons && Array.isArray(DADOS_SITE.cupons) && DADOS_SITE.cupons.length > 0) {
    secaoCupons.hidden = false;
    listaCupons.innerHTML = DADOS_SITE.cupons.map(function (c) {
      var cod = esc(c.codigo || "");
      var linkSeg = safeUrl(c.link);
      return (
        '<div class="cupom-item">' +
          '<div class="cupom-topo">' +
            '<strong>' + esc(c.titulo || "Cupom") + '</strong>' +
            (c.loja ? '<span class="cupom-loja">' + esc(c.loja) + '</span>' : '') +
          '</div>' +
          (c.regra ? '<p class="cupom-regra">' + esc(c.regra) + '</p>' : '') +
          '<div class="cupom-acoes">' +
            '<code class="cupom-codigo">' + cod + '</code>' +
            '<button type="button" class="btn-copiar" data-codigo="' + cod + '">Copiar</button>' +
          '</div>' +
          (linkSeg !== "#" ? '<a class="cupom-link" href="' + esc(linkSeg) + '" target="_blank" rel="noopener noreferrer">Ir para a loja ➔</a>' : '') +
        '</div>'
      );
    }).join("");

    listaCupons.addEventListener("click", function (e) {
      var btn = e.target.closest(".btn-copiar");
      if (!btn) return;
      var codigo = btn.getAttribute("data-codigo") || "";
      function feedback() {
        var orig = btn.textContent;
        btn.textContent = "Copiado!";
        btn.classList.add("copiado");
        setTimeout(function () {
          btn.textContent = orig;
          btn.classList.remove("copiado");
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codigo).then(feedback, feedback);
      } else {
        feedback();
      }
    });
  }

  // Ofertas
  var listaOfertas = document.getElementById("lista-ofertas");
  if (listaOfertas && Array.isArray(DADOS_SITE.ofertas)) {
    listaOfertas.innerHTML = DADOS_SITE.ofertas.map(function (item) {
      var estilo = item.estilo === "branco" ? "branco" : "amarelo";
      var icone = item.icone ? '<span class="oferta-icone" aria-hidden="true">' + esc(item.icone) + '</span>' : '';
      return (
        '<a href="' + esc(safeUrl(item.link)) + '" target="_blank" rel="noopener noreferrer" class="card card-oferta ' + estilo + '">' +
          '<div class="card-oferta-corpo">' +
            '<h2>' + icone + esc(item.titulo || "") + '</h2>' +
            (item.subtitulo ? '<p>' + esc(item.subtitulo) + '</p>' : '') +
          '</div>' +
          '<span class="seta-card" aria-hidden="true">➔</span>' +
        '</a>'
      );
    }).join("");
  }

  // Efeito ripple nos cards
  document.addEventListener("pointerdown", function (e) {
    var card = e.target.closest(".card");
    if (!card) return;
    var rect = card.getBoundingClientRect();
    var tamanho = Math.max(rect.width, rect.height);
    var onda = document.createElement("span");
    onda.className = "ripple-onda";
    onda.style.width = onda.style.height = tamanho + "px";
    onda.style.left = (e.clientX - rect.left - tamanho / 2) + "px";
    onda.style.top = (e.clientY - rect.top - tamanho / 2) + "px";
    card.appendChild(onda);
    setTimeout(function () {
      onda.remove();
    }, 600);
  });
})();
