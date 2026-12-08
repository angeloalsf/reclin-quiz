(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const LETRAS = ["A", "B", "C", "D", "E"];

  let fila = [];       // perguntas da rodada (cada uma com opções embaralhadas)
  let indice = 0;
  let respondida = false;
  let acertos = 0;
  let erros = [];      // perguntas erradas na rodada
  let porCategoria = {};

  // ---------- utilidades ----------
  function embaralhar(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatar(texto) {
    const esc = texto
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return esc.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function mostrar(tela) {
    ["tela-inicio", "tela-pergunta", "tela-resultado"].forEach((t) =>
      $(t).classList.toggle("oculto", t !== tela)
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- tela inicial ----------
  function montarFiltros() {
    const caixa = $("filtros");
    caixa.innerHTML = "";
    Object.entries(CATEGORIAS).forEach(([chave, nome]) => {
      const qtd = PERGUNTAS.filter((p) => p.cat === chave).length;
      const label = document.createElement("label");
      label.className = "filtro";
      label.innerHTML =
        '<input type="checkbox" value="' + chave + '" checked> ' +
        "<span>" + nome + "</span><small>" + qtd + "</small>";
      caixa.appendChild(label);
    });
    caixa.addEventListener("change", atualizarTotal);
    atualizarTotal();
  }

  function categoriasSelecionadas() {
    return Array.from(document.querySelectorAll("#filtros input:checked")).map((i) => i.value);
  }

  function atualizarTotal() {
    const cats = categoriasSelecionadas();
    const n = PERGUNTAS.filter((p) => cats.includes(p.cat)).length;
    $("total-selecionado").textContent = n + " pergunta" + (n === 1 ? "" : "s");
    $("btn-iniciar").disabled = n === 0;
  }

  // ---------- rodada ----------
  function prepararPergunta(p) {
    const opcoes = p.opcoes.map((texto, i) => ({ texto, certa: i === 0 }));
    return Object.assign({}, p, { embaralhadas: embaralhar(opcoes) });
  }

  function iniciar(perguntas) {
    const base = $("embaralhar").checked ? embaralhar(perguntas) : perguntas.slice();
    fila = base.map(prepararPergunta);
    indice = 0;
    acertos = 0;
    erros = [];
    porCategoria = {};
    mostrar("tela-pergunta");
    renderizar();
  }

  function renderizar() {
    const p = fila[indice];
    respondida = false;

    $("tag-categoria").textContent = CATEGORIAS[p.cat];
    $("contador").textContent = "Pergunta " + (indice + 1) + " de " + fila.length;
    $("progresso-barra").style.width = (indice / fila.length) * 100 + "%";
    $("enunciado").innerHTML = formatar(p.q);
    $("placar").textContent = acertos + " acerto" + (acertos === 1 ? "" : "s");

    const caixa = $("opcoes");
    caixa.innerHTML = "";
    p.embaralhadas.forEach((op, i) => {
      const b = document.createElement("button");
      b.className = "opcao";
      b.innerHTML = '<span class="letra">' + LETRAS[i] + "</span><span>" + formatar(op.texto) + "</span>";
      b.addEventListener("click", () => responder(i));
      caixa.appendChild(b);
    });

    $("feedback").className = "feedback oculto";
    $("btn-proxima").disabled = true;
    $("btn-proxima").textContent = indice === fila.length - 1 ? "Ver resultado" : "Próxima";
  }

  function responder(escolha) {
    if (respondida) return;
    respondida = true;

    const p = fila[indice];
    const certa = p.embaralhadas[escolha].certa;
    const botoes = $("opcoes").querySelectorAll(".opcao");

    botoes.forEach((b, i) => {
      b.disabled = true;
      if (p.embaralhadas[i].certa) b.classList.add("certa");
      else if (i === escolha) b.classList.add("errada");
      else b.classList.add("apagada");
    });

    const cat = (porCategoria[p.cat] = porCategoria[p.cat] || { ok: 0, total: 0 });
    cat.total++;
    if (certa) {
      acertos++;
      cat.ok++;
    } else {
      erros.push(p);
    }

    const fb = $("feedback");
    fb.className = "feedback " + (certa ? "ok" : "nao");
    $("feedback-titulo").textContent = certa ? "Correto!" : "Não é essa.";
    $("feedback-texto").innerHTML = formatar(p.exp);
    $("placar").textContent = acertos + " acerto" + (acertos === 1 ? "" : "s");
    $("btn-proxima").disabled = false;
    $("btn-proxima").focus();
  }

  function proxima() {
    if (!respondida) return;
    if (indice < fila.length - 1) {
      indice++;
      renderizar();
    } else {
      resultado();
    }
  }

  // ---------- resultado ----------
  function resultado() {
    const respondidas = Object.values(porCategoria).reduce((s, c) => s + c.total, 0);
    const pct = respondidas ? Math.round((acertos / respondidas) * 100) : 0;
    $("resultado-nota").textContent = acertos + " de " + respondidas + " (" + pct + "%)";

    const tabela = $("resultado-categorias");
    tabela.innerHTML = "";
    Object.entries(CATEGORIAS).forEach(([chave, nome]) => {
      const c = porCategoria[chave];
      if (!c) return;
      const p = Math.round((c.ok / c.total) * 100);
      const linha = document.createElement("div");
      linha.className = "linha-cat";
      linha.innerHTML =
        "<span>" + nome + "</span><b>" + c.ok + "/" + c.total + "</b>" +
        '<div class="barra"><div style="width:' + p + '%"></div></div>';
      tabela.appendChild(linha);
    });

    const lista = $("lista-erros");
    lista.innerHTML = "";
    if (erros.length) {
      const h = document.createElement("h3");
      h.textContent = "Para revisar";
      lista.appendChild(h);
      erros.forEach((p) => {
        const correta = p.opcoes[0];
        const d = document.createElement("div");
        d.className = "erro-item";
        d.innerHTML =
          "<p><b>" + formatar(p.q) + "</b></p>" +
          '<p class="resp">' + formatar(correta) + "</p>" +
          '<p class="sutil">' + formatar(p.exp) + "</p>";
        lista.appendChild(d);
      });
    }

    $("btn-refazer-erros").classList.toggle("oculto", erros.length === 0);
    $("progresso-barra").style.width = "100%";
    mostrar("tela-resultado");
  }

  // ---------- eventos ----------
  $("btn-iniciar").addEventListener("click", () => {
    const cats = categoriasSelecionadas();
    iniciar(PERGUNTAS.filter((p) => cats.includes(p.cat)));
  });
  $("btn-proxima").addEventListener("click", proxima);
  $("btn-sair").addEventListener("click", resultado);
  $("btn-recomecar").addEventListener("click", () => mostrar("tela-inicio"));
  $("btn-refazer-erros").addEventListener("click", () => {
    const originais = erros.map((e) => PERGUNTAS.find((p) => p.q === e.q));
    iniciar(originais);
  });

  document.addEventListener("keydown", (e) => {
    if ($("tela-pergunta").classList.contains("oculto")) return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= fila[indice].embaralhadas.length) {
      responder(n - 1);
    } else if (e.key === "Enter" && respondida) {
      e.preventDefault();
      proxima();
    }
  });

  montarFiltros();
})();
