/* VERSÃO 3 — corrigida */
/* =====================================================================
   NOSSA HISTÓRIA — LÓGICA DO SITE
   ===================================================================== */
(function () {
  "use strict";

  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  var reduzMovimento = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Utilidades ---------- */

  var RESERVA = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">' +
    '<rect width="600" height="600" fill="#f8dde2"/>' +
    '<path d="M300 400c-70-52-98-86-98-121 0-28 21-46 46-46 20 0 37 11 52 32 15-21 32-32 52-32 25 0 46 18 46 46 0 35-28 69-98 121z" fill="#f2b8c4"/>' +
    '<text x="300" y="470" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="#9a7461">Sua foto aqui</text></svg>'
  );

  function criarImg(src, alt) {
    var img = new Image();
    img.alt = alt || "";
    img.loading = "lazy";
    img.decoding = "async";

    img.onerror = function () {
      console.error("ERRO AO CARREGAR IMAGEM:", src);
      img.onerror = null;
      img.src = RESERVA;
    };

    img.src = src;
    return img;
  }

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  function coracaoSvg(classe) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    if (classe) svg.setAttribute("class", classe);
    var use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#coracao");
    svg.appendChild(use);
    return svg;
  }

  /* ---------- 1) Capa ---------- */

  function montarCapa() {
    var c = S.capa;
    var foto = document.getElementById("capaFoto");

    if (foto) {
      foto.onerror = function () {
        console.error("ERRO AO CARREGAR FOTO DA CAPA:", c.foto);
        foto.onerror = null;
        foto.src = RESERVA;
      };
      foto.src = c.foto;
    }

    var set = function (id, txt) {
      var e = $(id);
      if (e) e.textContent = txt;
    };

    set("capaLegenda", c.legenda);
    set("capaTitulo", c.titulo);
    set("capaFrase", c.frase);
    set("capaBotao", c.botao);

    document.title = c.titulo + " · " +
      S.casal.nome1 + " & " + S.casal.nome2;
  }

  /* ---------- 2) Contador ---------- */

  function iniciarContador() {
    var inicio = new Date(S.casal.inicio).getTime();
    var elDias = $("cDias");
    var elH = $("cHoras");
    var elM = $("cMin");
    var elS = $("cSeg");
    var nota = $("contadorNota");

    var dois = function (n) {
      return n < 10 ? "0" + n : "" + n;
    };

    function atualizar() {
      var agora = Date.now();
      var diff = Math.max(0, agora - inicio);
      var seg = Math.floor(diff / 1000);
      var dias = Math.floor(seg / 86400);
      var horas = Math.floor((seg % 86400) / 3600);
      var min = Math.floor((seg % 3600) / 60);
      var s = seg % 60;

      if (elDias) elDias.textContent = dias;
      if (elH) elH.textContent = dois(horas);
      if (elM) elM.textContent = dois(min);
      if (elS) elS.textContent = dois(s);

      if (nota) {
        if (agora < inicio) {
          nota.textContent = "nossa contagem começa em breve…";
        } else if (dias >= 365 && dias < 366) {
          nota.textContent = "Hoje fazemos 1 ano juntos! 🎉";
        } else if (dias >= 366) {
          nota.textContent =
            "mais de um ano de nós, e cada segundo vale a pena";
        }
      }
    }

    atualizar();
    setInterval(atualizar, 1000);
  }

  /* ---------- 3) Galeria ---------- */

  function montarGaleria() {
    var grade = $("galeriaGrade");
    if (!grade) return;

    S.galeria.forEach(function (item) {
      var fig = el("figure", "polaroid oculta");
      fig.tabIndex = 0;

      fig.appendChild(el("span", "fita"));

      var caixa = el("div", "polaroid-foto");
      caixa.appendChild(criarImg(item.foto, item.legenda));

      fig.appendChild(caixa);
      fig.appendChild(el("figcaption", null, item.legenda));
      fig.appendChild(coracaoSvg("coracao-solto"));

      fig.addEventListener("click", function () {
        var jaEstava = fig.classList.contains("toque");

        document.querySelectorAll(
          ".galeria .polaroid.toque"
        ).forEach(function (f) {
          f.classList.remove("toque");
        });

        if (!jaEstava) fig.classList.add("toque");
      });

      fig.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fig.click();
        }
      });

      grade.appendChild(fig);
    });
  }

  /* ---------- 4) Linha do tempo ---------- */

  function montarLinhaDoTempo() {
    var lista = $("linhaDoTempo");
    if (!lista) return;

    S.linhaDoTempo.forEach(function (m) {
      var li = el("li", "momento revelar");
      var cartao = el("div", "momento-cartao");

      cartao.appendChild(el("p", "momento-data", m.data));
      cartao.appendChild(el("h3", null, m.titulo));
      cartao.appendChild(el("p", "texto", m.texto));

      if (m.video) {
        var fig = el("figure", "polaroid");
        fig.appendChild(el("span", "fita"));

        var caixa = el("div", "polaroid-foto");
        var video = document.createElement("video");

        video.src = m.video;
        video.controls = true;
        video.preload = "metadata";
        video.playsInline = true;

        caixa.appendChild(video);
        fig.appendChild(caixa);
        cartao.appendChild(fig);

      } else if (m.foto) {
        var figFoto = el("figure", "polaroid");
        figFoto.appendChild(el("span", "fita"));

        var caixaFoto = el("div", "polaroid-foto");
        caixaFoto.appendChild(criarImg(m.foto, m.titulo));

        figFoto.appendChild(caixaFoto);
        cartao.appendChild(figFoto);
      }

      li.appendChild(cartao);
      lista.appendChild(li);
    });
  }

  /* ---------- 5) Carta ---------- */

  function montarCarta() {
    var c = S.carta;
    var papel = $("cartaPapel");
    var botao = $("botaoCarta");

    if (!papel || !botao) return;

    papel.appendChild(el("p", "abertura", c.abertura));

    c.paragrafos.forEach(function (p) {
      papel.appendChild(el("p", null, p));
    });

    papel.appendChild(el("p", "despedida", c.despedida));
    papel.appendChild(el("p", "assinatura", c.assinatura));

    botao.addEventListener("click", function () {
      var abrir = papel.hidden;
      papel.hidden = !abrir;

      botao.setAttribute(
        "aria-expanded",
        abrir ? "true" : "false"
      );

      botao.querySelector("span").textContent =
        abrir ? "Fechar a carta" : "Toque para abrir a carta";

      if (abrir) {
        chuvaDeCoracoes(8);
        papel.scrollIntoView({
          behavior: reduzMovimento ? "auto" : "smooth",
          block: "start"
        });
      }
    });
  }

  /* ---------- 6) Envelopes ---------- */

  function montarEnvelopes() {
    var grade = $("envelopesGrade");
    if (!grade) return;

    S.envelopes.forEach(function (e) {
      var b = el("button", "env revelar");
      b.type = "button";
      b.setAttribute("aria-expanded", "false");

      var corpo = el("div", "env-corpo");
      corpo.appendChild(el("div", "env-aba"));
      corpo.appendChild(coracaoSvg("env-selo"));
      corpo.appendChild(el("span", "env-rotulo", e.rotulo));
      corpo.appendChild(el("span", "env-mensagem", e.mensagem));

      b.appendChild(corpo);

      b.addEventListener("click", function () {
        var aberto = b.classList.toggle("aberto");

        b.setAttribute(
          "aria-expanded",
          aberto ? "true" : "false"
        );

        if (aberto) chuvaDeCoracoes(4);
      });

      grade.appendChild(b);
    });
  }

  /* ---------- 7) Música ---------- */

  function montarMusica() {
    var m = S.musica;

    var titulo = $("musicaTitulo");
    var subtitulo = $("musicaSub");
    var observacao = $("musicaObs");

    if (titulo) titulo.textContent = m.titulo;
    if (subtitulo) subtitulo.textContent = m.subtitulo;
    if (observacao) observacao.textContent = m.observacao;

    var audio = $("audio");
    var player = $("player");
    var btn = $("botaoPlay");
    var barra = $("barra");
    var cheia = $("barraCheia");
    var tempo = $("tempoMusica");
    var aviso = $("playerAviso");

    if (!audio || !player || !btn || !barra) return;

    audio.src = m.arquivo;

    function fmt(t) {
      if (!isFinite(t)) return "0:00";

      var mm = Math.floor(t / 60);
      var ss = Math.floor(t % 60);

      return mm + ":" + (ss < 10 ? "0" : "") + ss;
    }

    function alternar() {
      if (audio.paused) {
        var p = audio.play();

        if (p && p.catch) {
          p.catch(function () {
            if (aviso) aviso.hidden = false;
          });
        }
      } else {
        audio.pause();
      }
    }

    btn.addEventListener("click", alternar);

    audio.addEventListener("play", function () {
      player.classList.add("tocando");
      btn.setAttribute("aria-label", "Pausar música");
    });

    audio.addEventListener("pause", function () {
      player.classList.remove("tocando");
      btn.setAttribute("aria-label", "Tocar música");
    });

    audio.addEventListener("error", function () {
      if (aviso) aviso.hidden = false;
    });

    audio.addEventListener("timeupdate", function () {
      var pct = audio.duration
        ? (audio.currentTime / audio.duration) * 100
        : 0;

      if (cheia) cheia.style.width = pct + "%";

      barra.setAttribute("aria-valuenow", Math.round(pct));

      if (tempo) tempo.textContent = fmt(audio.currentTime);
    });

    function buscar(clientX) {
      if (!audio.duration) return;

      var r = barra.getBoundingClientRect();
      var pct = Math.min(
        1,
        Math.max(0, (clientX - r.left) / r.width)
      );

      audio.currentTime = pct * audio.duration;
    }

    barra.addEventListener("click", function (e) {
      buscar(e.clientX);
    });

    barra.addEventListener("keydown", function (e) {
      if (!audio.duration) return;

      if (e.key === "ArrowRight") {
        audio.currentTime = Math.min(
          audio.duration,
          audio.currentTime + 5
        );
      }

      if (e.key === "ArrowLeft") {
        audio.currentTime = Math.max(
          0,
          audio.currentTime - 5
        );
      }
    });
  }

  /* ---------- 8) Surpresa ---------- */

  function montarSurpresa() {
    var s = S.surpresa;

    var chamada = $("surpChamada");
    var instrucao = $("surpInstrucao");
    var declaracao = $("surpDeclaracao");
    var final = $("surpFinal");

    if (chamada) chamada.textContent = s.chamada;
    if (instrucao) instrucao.textContent = s.instrucao;
    if (declaracao) declaracao.textContent = s.declaracao;
    if (final) final.textContent = s.final;

    var presente = $("presente");
    var decl = $("declaracao");

    if (!presente || !decl) return;

    presente.addEventListener("click", function () {
      if (presente.classList.contains("aberto")) return;

      presente.classList.add("aberto");

      if (instrucao) instrucao.hidden = true;

      setTimeout(function () {
        decl.hidden = false;

        decl.scrollIntoView({
          behavior: reduzMovimento ? "auto" : "smooth",
          block: "center"
        });
      }, 650);

      chuvaDeCoracoes(40);
    });
  }

  /* ---------- Efeitos de coração ---------- */

  var CORACOES_FUNDO_MAX = 10;

  function coracaoFlutuante() {
    var box = $("coracoesFlutuantes");

    if (!box ||
        box.children.length >= CORACOES_FUNDO_MAX ||
        document.hidden) return;

    var s = el("span");
    var tam = 12 + Math.random() * 18;

    s.style.left = Math.random() * 100 + "%";
    s.style.animationDuration = 9 + Math.random() * 8 + "s";

    var svg = coracaoSvg();
    svg.style.width = tam + "px";
    svg.style.height = tam * 0.9 + "px";

    s.appendChild(svg);
    box.appendChild(s);

    s.addEventListener("animationend", function () {
      s.remove();
    });
  }

  function chuvaDeCoracoes(qtd) {
    if (reduzMovimento) return;

    for (var i = 0; i < qtd; i++) {
      (function (i) {
        setTimeout(function () {
          var s = el("span", "confete");
          var tam = 14 + Math.random() * 20;

          s.style.left = Math.random() * 100 + "vw";
          s.style.animationDuration =
            2.4 + Math.random() * 2.4 + "s";
          s.style.opacity = 0.6 + Math.random() * 0.4;

          var svg = coracaoSvg();
          svg.style.width = tam + "px";
          svg.style.height = tam * 0.9 + "px";

          s.appendChild(svg);
          document.body.appendChild(s);

          s.addEventListener("animationend", function () {
            s.remove();
          });
        }, i * 70);
      })(i);
    }
  }

  /* ---------- Revelar ao rolar + menu ativo ---------- */

  function iniciarRevelar() {
    var alvos = document.querySelectorAll(
      ".revelar, .galeria .polaroid"
    );

    if (!("IntersectionObserver" in window)) {
      alvos.forEach(function (a) {
        a.classList.add("mostrar");
        a.classList.remove("oculta");
      });
      return;
    }

    var obs = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("mostrar");
            e.target.classList.remove("oculta");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    alvos.forEach(function (a) {
      obs.observe(a);
    });

    var links = document.querySelectorAll(".menu a");
    var secoes = document.querySelectorAll("main .secao");

    var obsMenu = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (e) {
          if (e.isIntersecting) {
            links.forEach(function (l) {
              l.classList.toggle(
                "ativo",
                l.getAttribute("href") === "#" + e.target.id
              );
            });

            var ativo = document.querySelector(".menu a.ativo");

            if (ativo && ativo.scrollIntoView) {
              ativo.scrollIntoView({
                inline: "center",
                block: "nearest"
              });
            }
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    secoes.forEach(function (s) {
      obsMenu.observe(s);
    });
  }

  /* ---------- Entrar no site ---------- */

  function entrar() {
    var bv = $("boasVindas");
    var site = $("site");
    var botao = $("botaoEntrar");

    if (!bv || !site) return;

    if (botao) botao.disabled = true;

    site.hidden = false;
    document.body.classList.remove("travado");
    window.scrollTo(0, 0);

    iniciarRevelar();

    requestAnimationFrame(function () {
      site.classList.add("visivel");
    });

    bv.classList.add("saindo");

    setTimeout(function () {
      bv.hidden = true;
    }, 850);

    chuvaDeCoracoes(14);
  }

  /* ---------- Início ---------- */

  function iniciar() {
    [
      montarCapa,
      montarGaleria,
      montarLinhaDoTempo,
      montarCarta,
      montarEnvelopes,
      montarMusica,
      montarSurpresa,
      iniciarContador
    ].forEach(function (fn) {
      try {
        fn();
      } catch (erro) {
        if (window.console) {
          console.error("Erro em " + fn.name + ":", erro);
        }
      }
    });

    var botao = $("botaoEntrar");

    if (botao) {
      botao.addEventListener("click", entrar);
    }

    if (!reduzMovimento) {
      for (var i = 0; i < 4; i++) {
        setTimeout(coracaoFlutuante, i * 900);
      }

      setInterval(coracaoFlutuante, 1800);
    }
  }

  document.addEventListener("DOMContentLoaded", iniciar);

})();