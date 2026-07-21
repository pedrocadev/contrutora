/* ============================================================
   RENOVA — interações da página (JavaScript)
   Cuida de: menu do celular, animações de entrada, ano do rodapé,
   destaque do menu e o formulário que abre o WhatsApp já preenchido.
   Carregado com "defer" (roda depois que a página monta).
   ============================================================ */
(function () {
  "use strict";

  /* Número do WhatsApp da loja (formato internacional, só dígitos).
     TROQUE aqui e também nos links do index.html/rodapé pelo número real. */
  var WHATSAPP = "5521999999999";

  /* ----------------------------------------------------------
     1) ANO DO RODAPÉ — preenche automaticamente
     ---------------------------------------------------------- */
  var anoEl = document.getElementById("year");
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  /* ----------------------------------------------------------
     2) HEADER — muda de aparência ao rolar
     ---------------------------------------------------------- */
  var header = document.querySelector(".site-header");
  function aoRolar() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", aoRolar, { passive: true });
  aoRolar();

  /* ----------------------------------------------------------
     3) MENU DO CELULAR — abre/fecha e atualiza o rótulo
     ---------------------------------------------------------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  function fecharMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var aberto = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", aberto ? "true" : "false");
      toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) fecharMenu();
    });
  }

  /* ----------------------------------------------------------
     4) ANIMAÇÃO DE ENTRADA — revela elementos ao rolar até eles
     ---------------------------------------------------------- */
  var elementos = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("in");
          obs.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    elementos.forEach(function (el) { obs.observe(el); });
  } else {
    elementos.forEach(function (el) { el.classList.add("in"); });
  }

  /* ----------------------------------------------------------
     5) MENU ATIVO — destaca o item da seção que está na tela
     ---------------------------------------------------------- */
  var ids = ["inicio", "produtos", "diferenciais", "sobre", "localizacao", "contato"];
  var secoes = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  if ("IntersectionObserver" in window && secoes.length) {
    var espiao = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          var id = entrada.target.id;
          links.forEach(function (l) {
            l.classList.toggle("active", l.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach(function (sec) { espiao.observe(sec); });
  }

  /* ----------------------------------------------------------
     6) FORMULÁRIO DE ORÇAMENTO — monta a mensagem e abre o WhatsApp
     Não precisa de servidor: junta os campos numa mensagem e envia
     para o WhatsApp da loja.
     ---------------------------------------------------------- */
  var form = document.getElementById("orcamentoForm");
  var aviso = document.getElementById("formNote");
  if (form && aviso) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Valida campos obrigatórios (nome e mensagem)
      var valido = true;
      form.querySelectorAll("[required]").forEach(function (el) {
        var ok = el.value.trim() !== "";
        el.classList.toggle("invalid", !ok);
        if (!ok) valido = false;
      });
      if (!valido) {
        aviso.textContent = "Por favor, preencha nome e mensagem.";
        aviso.className = "form-note err";
        return;
      }

      // Monta o texto da mensagem
      var nome = form.nome.value.trim();
      var produto = form.produto.value.trim();
      var mensagem = form.mensagem.value.trim();
      var texto = "Olá! Meu nome é " + nome + "." +
        (produto ? " Tenho interesse em: " + produto + "." : "") +
        " " + mensagem;

      var link = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);

      aviso.textContent = "Abrindo o WhatsApp com a sua mensagem…";
      aviso.className = "form-note ok";
      window.open(link, "_blank", "noopener");
    });

    // Remove o destaque de erro ao corrigir o campo
    form.addEventListener("input", function (e) {
      if (e.target.classList.contains("invalid")) e.target.classList.remove("invalid");
    });
  }
})();
