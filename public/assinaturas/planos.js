(function () {
  "use strict";

  function apiUrl(path) {
    var base = String(window.ESTRADA_API_BASE_URL || "").replace(/\/$/, "");
    return base + path;
  }

  function elemento(tag, classe, texto) {
    var node = document.createElement(tag);
    if (classe) node.className = classe;
    if (texto !== undefined) node.textContent = texto;
    return node;
  }

  function beneficios(plano) {
    var quantidade = Number.parseInt(String(plano.exames || ""), 10);
    var faixa = Number.isInteger(quantidade) && quantidade > 0 ?
      "Acesso aos Exames 1–" + quantidade : "Acesso conforme o plano";
    return [
      { titulo: plano.exames + " exames", detalhe: faixa },
      { titulo: plano.anuncios === "Sim" ? "Publicidade em todas as posições" : plano.anuncios === "Reduzida" ? "Publicidade reduzida" : plano.anuncios === "Muito reduzida" ? "Publicidade muito reduzida" : "Sem anúncios", detalhe: "Condição durante a validade" },
      { titulo: plano.suporte === "Prioritário" ? "Atendimento prioritário" : "Atendimento normal", detalhe: "Apoio ao utilizador" },
      { titulo: plano.validade === "Sem limite" ? "Acesso sem limite de tempo" : "Válido por " + plano.validade, detalhe: "Tentativas ilimitadas nos exames disponíveis" }
    ];
  }

  var CODIGOS_PLANOS = ["free", "weekly_basic", "weekly_full", "monthly_basic", "monthly_full"];

  function dataEmMilissegundos(valor) {
    if (valor && typeof valor.toMillis === "function") return valor.toMillis();
    if (valor instanceof Date) return valor.getTime();
    if (typeof valor === "number") return valor;
    var convertido = Date.parse(valor);
    return Number.isFinite(convertido) ? convertido : NaN;
  }

  function estadoDaAssinatura(assinatura, uid) {
    if (!assinatura || assinatura.status !== "active" || (uid && assinatura.uid !== uid)) return "";
    var limites = { weekly_basic: 25, monthly_basic: 25, weekly_full: 51, monthly_full: 51 };
    var limite = limites[assinatura.planCode] || 0;
    var quantidade = Number(assinatura.exams);
    var quantidadeValida = limite === 51 ? (quantidade === 50 || quantidade === 51) : quantidade === limite;
    if (!limite || !quantidadeValida) return "";
    var agora = Date.now();
    var inicio = dataEmMilissegundos(assinatura.startsAt);
    var fim = dataEmMilissegundos(assinatura.endsAt);
    var carencia = dataEmMilissegundos(assinatura.graceUntil);
    if (!Number.isFinite(inicio) || !Number.isFinite(fim) || inicio > agora) return "";
    var acessoAte = Number.isFinite(carencia) ? Math.max(fim, carencia) : fim;
    if (acessoAte <= agora) return "";
    return fim <= agora ? "EM CARÊNCIA" : "PLANO ACTIVO";
  }

  function assinalarPlanoActivo(grupo, codigo, estado) {
    var indice = CODIGOS_PLANOS.indexOf(codigo);
    if (indice < 1 || !estado) return;
    var radio = grupo.querySelector("#estrada-plano-" + indice);
    var cartao = radio && radio.closest(".plano-cartao");
    var topo = cartao && cartao.querySelector(".plano-topo");
    if (!radio || !cartao || !topo) return;

    grupo.querySelectorAll("input").forEach(function (opcao) {
      opcao.checked = opcao === radio;
    });
    grupo.querySelectorAll(".plano-cartao").forEach(function (item) {
      item.classList.remove("plano-escolhido");
    });
    cartao.classList.add("plano-escolhido");

    if (!topo.querySelector(".plano-selo-activo")) {
      var selo = elemento("span", "plano-selo-activo", estado);
      selo.setAttribute("aria-label", estado === "EM CARÊNCIA" ?
        "Este plano está dentro do período de carência" : "Este é o plano actualmente activo na tua conta");
      topo.appendChild(selo);
    }
    cartao.classList.add("plano-cartao-activo");
    grupo._estradaPlanoActivo = {
      codigo: codigo,
      nome: radio.getAttribute("data-plano-nome") || "plano actual",
      estado: estado
    };
    grupo.querySelectorAll(".plano-cartao").forEach(function (item, indiceCartao) {
      var acao = item.querySelector("button");
      if (!acao) return;
      if (indiceCartao === indice) {
        acao.textContent = estado === "EM CARÊNCIA" ? "Plano em carência" : "Plano activo";
        acao.disabled = true;
        acao.setAttribute("aria-label", estado === "EM CARÊNCIA" ?
          "O plano " + grupo._estradaPlanoActivo.nome + " está em carência" :
          "O plano " + grupo._estradaPlanoActivo.nome + " já está activo");
      } else {
        acao.disabled = false;
        if (indiceCartao === 0) {
          acao.textContent = "Aceder aos exames gratuitos";
          acao.setAttribute("aria-label", "Aceder aos exames gratuitos sem alterar a subscrição actual");
        } else {
          var nomeDestino = acao.getAttribute("data-plano-nome") || "plano";
          acao.textContent = "Mudar para " + nomeDestino;
          acao.setAttribute("aria-label", "Mudar para " + nomeDestino);
        }
      }
    });
  }

  function carregarPlanoActivo(grupo) {
    var auth = window.firebase && window.firebase.auth && window.firebase.auth();
    if (!auth) return;
    var primeiraNotificacao = false;
    var unsubscribe = null;
    function aoRestaurarSessao(utilizador) {
      if (primeiraNotificacao || !utilizador) return;
      primeiraNotificacao = true;
      if (unsubscribe) unsubscribe();
      if (!window.firebase.firestore) return;
      window.firebase.firestore().collection("subscriptions").doc(utilizador.uid).get()
        .then(function (snap) {
          if (!snap || !snap.exists) return;
          var assinatura = typeof snap.data === "function" ? snap.data() : null;
          var estado = estadoDaAssinatura(assinatura, utilizador.uid);
          if (estado) assinalarPlanoActivo(grupo, assinatura.planCode, estado);
        })
        .catch(function () {
          // A falha de leitura não deve impedir a consulta dos planos ou um novo checkout.
        });
    }
    if (typeof auth.onAuthStateChanged === "function") {
      unsubscribe = auth.onAuthStateChanged(aoRestaurarSessao);
      if (primeiraNotificacao && unsubscribe) unsubscribe();
    } else {
      aoRestaurarSessao(auth.currentUser || null);
    }
  }

  var chavesCheckoutMemoria = {};
  var fornecedorCheckout = "epay";
  function prefixoChaveCheckout() {
    return fornecedorCheckout === "payted" ? "estrada.payted.idempotency." : "estrada.epay.idempotency.";
  }

  function novaChaveCheckout() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === "x" ? r : (r & 3 | 8)).toString(16);
    });
  }

  function obterChaveCheckout(codigo) {
    var storageKey = prefixoChaveCheckout() + codigo;
    try {
      if (window.sessionStorage) {
        var guardada = window.sessionStorage.getItem(storageKey);
        if (guardada) return guardada;
        var criada = novaChaveCheckout();
        window.sessionStorage.setItem(storageKey, criada);
        return criada;
      }
    } catch (_) {}
    if (!chavesCheckoutMemoria[codigo]) chavesCheckoutMemoria[codigo] = novaChaveCheckout();
    return chavesCheckoutMemoria[codigo];
  }

  function limparChavesCheckout() {
    Object.keys(chavesCheckoutMemoria).forEach(function (codigo) { delete chavesCheckoutMemoria[codigo]; });
    try {
      var storage = window.sessionStorage;
      if (!storage) return;
      for (var i = storage.length - 1; i >= 0; i--) {
        var key = storage.key(i);
        if (key && key.indexOf(prefixoChaveCheckout()) === 0) storage.removeItem(key);
      }
    } catch (_) {}
  }

  function iniciarCheckout(codigo, botao, aviso) {
    var utilizador = window.firebase && window.firebase.auth && window.firebase.auth().currentUser;
    if (!utilizador) {
      aviso.textContent = "Inicia sessão para poderes aderir a um plano pago. Depois volta a esta página.";
      window.location.hash = "#/entrar";
      return;
    }
    botao.disabled = true;
    botao.textContent = "A preparar pagamento...";
    var chaveIdempotencia = obterChaveCheckout(codigo);
    utilizador.getIdToken().then(function (token) {
      return fetch(apiUrl(fornecedorCheckout === "payted" ? "/api/payments/payted-create" : "/api/payments/create"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token,
          "Idempotency-Key": chaveIdempotencia
        },
        body: JSON.stringify({ planCode: codigo })
      });
    }).then(function (resposta) {
      return resposta.json().then(function (dados) {
        if (!resposta.ok) throw new Error(dados.error || "Não foi possível iniciar o pagamento.");
        return dados;
      });
    }).then(function (dados) {
      var destino = new URL(dados.payment_url);
      var hostsPermitidos = fornecedorCheckout === "payted" ?
        ["pay.ted.co.mz", "payted.co.mz"] : ["checkout.epay.co.mz"];
      if (destino.protocol !== "https:" || hostsPermitidos.indexOf(destino.hostname) === -1) {
        throw new Error("O fornecedor devolveu um endereço de pagamento inválido.");
      }
      window.location.assign(destino.toString());
    }).catch(function (erro) {
      aviso.textContent = erro && erro.message ? erro.message : "Não foi possível iniciar o pagamento. Tenta novamente.";
      botao.disabled = false;
      botao.textContent = "Tentar novamente";
    });
  }

  function verificarRetornoPagamento(aviso) {
    var referencia = new URLSearchParams(window.location.search).get("payment");
    if (!referencia) return;
    var auth = window.firebase && window.firebase.auth && window.firebase.auth();
    if (!auth) {
      aviso.textContent = "Entra na tua conta para consultar o estado do pagamento.";
      return;
    }
    var iniciou = false;
    var unsubscribe = null;
    function iniciarConsulta(utilizador) {
      if (iniciou) return;
      if (!utilizador) {
        aviso.textContent = "Entra na tua conta para consultar o estado do pagamento. O pagamento não será repetido.";
        return;
      }
      iniciou = true;
      if (unsubscribe) unsubscribe();
      var tentativas = 0;
      var notificouActivacao = false;
      function consultar() {
        tentativas++;
        utilizador.getIdToken().then(function (token) {
          return fetch(apiUrl("/api/payments/status?transactionId=" + encodeURIComponent(referencia)), {
            headers: { "Authorization": "Bearer " + token }, cache: "no-store"
          });
        }).then(function (resposta) {
          return resposta.json().then(function (dados) {
            if (!resposta.ok) throw new Error(dados.error || "Não foi possível consultar o pagamento.");
            return dados;
          });
        }).then(function (dados) {
          if (dados.status === "paid" && dados.subscriptionActivated === true) {
            limparChavesCheckout();
            aviso.textContent = "Pagamento confirmado. O plano " + dados.planName + " já foi activado na tua conta.";
            if (!notificouActivacao) {
              notificouActivacao = true;
              window.dispatchEvent(new Event("estrada:subscription-updated"));
            }
          } else if (dados.status === "paid") {
            if (tentativas < 24) {
              aviso.textContent = "Pagamento confirmado. Estamos a concluir a activação do plano " + dados.planName + ". Não faças outro pagamento.";
              window.setTimeout(consultar, 5000);
            } else {
              aviso.textContent = "O pagamento foi confirmado, mas a activação ainda não foi validada. Não faças outro pagamento; contacta o suporte ou tenta consultar novamente mais tarde.";
            }
          } else if (dados.status === "failed" || dados.status === "cancelled") {
            limparChavesCheckout();
            aviso.textContent = "O pagamento não foi concluído. Podes tentar novamente quando quiseres.";
          } else if (tentativas < 24) {
            aviso.textContent = "Estamos a confirmar o pagamento com " + (fornecedorCheckout === "payted" ? "PayTED" : "ePay") + ". Aguarda, por favor...";
            window.setTimeout(consultar, 5000);
          } else {
            aviso.textContent = "O pagamento ainda está pendente. Não precisas de pagar novamente; actualiza esta página mais tarde para consultar o estado.";
          }
        }).catch(function (erro) {
          aviso.textContent = erro && erro.message ? erro.message : "Não foi possível consultar o pagamento.";
        });
      }
      consultar();
    }
    // O observador só entrega null depois de restaurar a persistência local do Firebase.
    if (typeof auth.onAuthStateChanged === "function") {
      unsubscribe = auth.onAuthStateChanged(iniciarConsulta);
      if (iniciou && unsubscribe) unsubscribe();
    } else {
      iniciarConsulta(auth.currentUser || null);
    }
  }

  function renderizar(fornecedor) {
    fornecedorCheckout = fornecedor === "payted" ? "payted" : "epay";
    var raiz = document.getElementById("assinaturas-app");
    if (!raiz) return;
    raiz.replaceChildren();

    var planos = window.APP && Array.isArray(window.APP.planos) ? window.APP.planos : [];
    if (!planos.length) {
      raiz.appendChild(elemento("p", "assinaturas-aviso", "Não foi possível carregar os planos. Tenta novamente mais tarde."));
      return;
    }

    var cabecalho = elemento("header", "assinaturas-cabecalho");
    cabecalho.appendChild(elemento("p", "assinaturas-sobretitulo", fornecedorCheckout === "payted" ? "PAGAMENTOS PAYTED" : "PAGAMENTOS EPAY"));
    cabecalho.appendChild(elemento("h1", "", fornecedorCheckout === "payted" ? "Planos PayTED" : "Planos ePay"));
    cabecalho.appendChild(elemento("p", "assinaturas-intro", "Compara os períodos de acesso e os benefícios de cada opção. " +
      (fornecedorCheckout === "payted" ? "O pagamento será processado pela PayTED." : "O pagamento será processado pela ePay.")));
    raiz.appendChild(cabecalho);

    // Documentação dos pacotes recolhida: começa fechada e só abre por escolha do utilizador.
    var resumo = elemento("section", "assinaturas-resumo");
    var abrirResumo = elemento("button", "assinaturas-resumo-toggle");
    abrirResumo.type = "button";
    abrirResumo.setAttribute("aria-expanded", "false");
    abrirResumo.setAttribute("aria-controls", "assinaturas-resumo-conteudo");
    abrirResumo.appendChild(elemento("span", "assinaturas-resumo-diamante", "✦"));
    abrirResumo.appendChild(elemento("span", "assinaturas-resumo-toggle-texto", "Resumo dos pacotes"));
    abrirResumo.appendChild(elemento("span", "assinaturas-resumo-toggle-ajuda", "Consultar documentação completa dos planos"));
    abrirResumo.appendChild(elemento("span", "assinaturas-resumo-seta", "V"));
    resumo.appendChild(abrirResumo);

    var conteudoResumo = elemento("div", "assinaturas-resumo-conteudo");
    conteudoResumo.id = "assinaturas-resumo-conteudo";
    conteudoResumo.hidden = true;
    conteudoResumo.appendChild(elemento("p", "assinaturas-resumo-intro",
      "Os três primeiros exames são gratuitos. Os planos Básicos dão acesso aos Exames 1–25; os Completos aos Exames 1–51."));
    var listaResumo = elemento("ul", "assinaturas-resumo-lista");
    planos.forEach(function (plano) {
      var quantidade = Number.parseInt(String(plano.exames || ""), 10);
      var acesso = Number.isInteger(quantidade) && quantidade > 0 ?
        "Exames 1–" + quantidade : "Acesso conforme o plano";
      var validade = plano.validade === "Sem limite" ? "Sem expiração" : plano.validade;
      var publicidade = plano.anuncios === "Sim" ? "Com publicidade" :
        plano.anuncios === "Reduzida" ? "Publicidade reduzida" :
        plano.anuncios === "Muito reduzida" ? "Publicidade muito reduzida" : "Sem anúncios";
      var item = elemento("li", "assinaturas-resumo-item");
      item.appendChild(elemento("strong", "assinaturas-resumo-nome", plano.nome));
      item.appendChild(elemento("span", "assinaturas-resumo-preco", plano.preco));
      item.appendChild(elemento("span", "assinaturas-resumo-detalhe",
        acesso + " · " + validade + " · " + publicidade));
      listaResumo.appendChild(item);
    });
    conteudoResumo.appendChild(listaResumo);
    resumo.appendChild(conteudoResumo);
    abrirResumo.addEventListener("click", function () {
      var aberto = abrirResumo.getAttribute("aria-expanded") === "true";
      abrirResumo.setAttribute("aria-expanded", aberto ? "false" : "true");
      conteudoResumo.hidden = aberto;
      if (aberto) resumo.classList.remove("assinaturas-resumo-aberto");
      else resumo.classList.add("assinaturas-resumo-aberto");
    });
    raiz.appendChild(resumo);

    var formulario = elemento("form", "assinaturas-formulario");
    formulario.addEventListener("submit", function (evento) { evento.preventDefault(); });

    var grupo = elemento("fieldset", "assinaturas-lista");
    grupo.appendChild(elemento("legend", "assinaturas-legenda", "Planos disponíveis"));

    var aviso = elemento("p", "assinaturas-aviso", "");
    aviso.id = "assinaturas-aviso";
    aviso.setAttribute("role", "status");
    aviso.setAttribute("aria-live", "polite");

    function seleccionar(indice) {
      grupo.querySelectorAll(".plano-cartao").forEach(function (cartao) {
        cartao.classList.remove("plano-escolhido");
      });
      var escolhido = grupo.querySelector("#estrada-plano-" + indice);
      if (escolhido) {
        escolhido.checked = true;
        escolhido.closest(".plano-cartao").classList.add("plano-escolhido");
      }
      aviso.textContent = "";
    }

    planos.forEach(function (plano, indice) {
      var cartao = elemento("article", "plano-cartao" + (indice === 0 ? " plano-escolhido" : ""));
      var radio = elemento("input");
      radio.type = "radio";
      radio.id = "estrada-plano-" + indice;
      radio.name = "plano";
      radio.value = String(indice);
      radio.checked = indice === 0;
      radio.setAttribute("aria-label", "Seleccionar plano " + plano.nome);
      radio.setAttribute("data-plano-nome", plano.nome);
      radio.addEventListener("change", function () { seleccionar(indice); });

      var conteudo = elemento("label", "plano-conteudo");
      conteudo.htmlFor = radio.id;
      var topo = elemento("span", "plano-topo");
      var nome = elemento("span", "plano-nome", plano.nome);
      nome.setAttribute("role", "heading");
      nome.setAttribute("aria-level", "2");
      topo.appendChild(nome);
      topo.appendChild(elemento("span", "plano-validade", plano.validade === "Sem limite" ? "Sem prazo de expiração" : "Válido por " + plano.validade));
      conteudo.appendChild(topo);
      conteudo.appendChild(elemento("span", "plano-preco", plano.preco));
      conteudo.appendChild(elemento("span", "plano-periodicidade", plano.validade === "Sem limite" ? "Acesso gratuito" : "Pagamento por período de acesso"));

      var tituloBeneficios = elemento("h3", "plano-beneficios-titulo", "Incluído neste plano");
      var lista = elemento("ul", "plano-beneficios");
      beneficios(plano).forEach(function (item) {
        var li = elemento("li");
        li.appendChild(elemento("span", "beneficio-visto", "✓"));
        var texto = elemento("span", "beneficio-texto");
        texto.appendChild(elemento("strong", "", item.titulo));
        texto.appendChild(elemento("small", "", item.detalhe));
        li.appendChild(texto);
        lista.appendChild(li);
      });

      var botao = elemento("button", "assinaturas-botao", "Aderir ao plano " + plano.nome);
      botao.type = "button";
      botao.setAttribute("data-plano-nome", plano.nome);
      botao.setAttribute("data-plano-codigo", CODIGOS_PLANOS[indice]);
      botao.addEventListener("click", function () {
        if (botao.disabled) return;
        var assinaturaActual = grupo._estradaPlanoActivo;
        if (plano.preco !== "0 MT" && assinaturaActual && assinaturaActual.codigo !== CODIGOS_PLANOS[indice]) {
          var mensagem = "Tens actualmente o plano " + assinaturaActual.nome + ".\\n\\n" +
            "O plano " + plano.nome + " custa " + plano.preco + " e é válido por " + plano.validade + ".\\n\\n" +
            "Se confirmares e o pagamento for aprovado, o novo plano será activado imediatamente. " +
            "O período que ainda resta da subscrição actual será preservado e acrescentado à duração deste novo plano.\\n\\n" +
            "Queres continuar para o pagamento?";
          if (typeof window.confirm === "function" && !window.confirm(mensagem)) return;
        }
        if (!grupo._estradaPlanoActivo) seleccionar(indice);
        if (plano.preco === "0 MT") {
          aviso.textContent = "O plano Free é gratuito. Podes consultar os exames disponíveis sem alterar a subscrição paga.";
          window.location.hash = "#/exames";
          return;
        }
        iniciarCheckout(CODIGOS_PLANOS[indice], botao, aviso);
      });

      cartao.appendChild(radio);
      cartao.appendChild(conteudo);
      cartao.appendChild(tituloBeneficios);
      cartao.appendChild(lista);
      cartao.appendChild(botao);
      grupo.appendChild(cartao);
      if (indice === 2 && window.ESTRADA_ADS) {
        var adMarkup = window.ESTRADA_ADS.html("planos-entre-semanal-mensal");
        if (adMarkup) {
          var adHolder = document.createElement("div");
          adHolder.innerHTML = adMarkup;
          while (adHolder.firstChild) grupo.appendChild(adHolder.firstChild);
        }
      }

    });

    raiz._estradaGrupoPlanos = grupo;
    if (!raiz._estradaListenerPlanoActivo) {
      raiz._estradaListenerPlanoActivo = function () {
        if (raiz._estradaGrupoPlanos) carregarPlanoActivo(raiz._estradaGrupoPlanos);
      };
      window.addEventListener("estrada:subscription-updated", raiz._estradaListenerPlanoActivo);
    }
    carregarPlanoActivo(grupo);
    formulario.appendChild(grupo);
    formulario.appendChild(aviso);
    raiz.appendChild(formulario);
    raiz.appendChild(elemento("p", "assinaturas-nota", "Os preços e as condições apresentados correspondem aos planos actualmente definidos na ESTRADA-JB."));

    verificarRetornoPagamento(aviso);
    if (window.ESTRADA_ADS) window.ESTRADA_ADS.mount(raiz);
  }

  // A página de planos é inicializada exclusivamente pela rota explícita em app.js.
  // Não renderizar automaticamente como ePay: isso podia sobrescrever a rota PayTED.
  window.renderizarPlanosEstrada = renderizar;
})();
