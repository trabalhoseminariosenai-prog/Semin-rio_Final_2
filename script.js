
/* =====================================================
   NEXUS GAMES
   Desenvolvido por Nexus Link
   JavaScript principal
   Demonstração visual - HTML, CSS e JavaScript
===================================================== */


/* =====================================================
   1. ARRAY DE JOGOS
===================================================== */

const jogos = [
    {
        id: 1,
        nome: "GTA V Enhanced",
        preco: 149.90,
        categorias: ["Ação", "Mundo Aberto"],
        descricao: "Explore Los Santos e viva aventuras em um mundo aberto.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbQ52g299LFIK3YcQyFC0UacojXHUWVMQMB_-Ua8bV4w&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 2,
        nome: "Red Dead Redemption 2",
        preco: 299.90,
        categorias: ["Ação", "Aventura", "Mundo Aberto"],
        descricao: "Uma aventura épica no Velho Oeste americano.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAnwawClO1adHCZjeWABPWUsZ5CCvwRPoR32X8Rzwkbg&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 3,
        nome: "Cyberpunk 2077",
        preco: 199.90,
        categorias: ["RPG", "Ação", "Mundo Aberto"],
        descricao: "Explore Night City em uma aventura futurista.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRekeDpwU7xCiO947psRwjCU3Xy0b6WLluSDmkAeOiU5Q&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 4,
        nome: "Elden Ring",
        preco: 229.90,
        categorias: ["RPG", "Ação", "Aventura"],
        descricao: "Explore um vasto mundo de fantasia e desafios.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCQeHYIgFpxYo8efAk3z9dcwkSKEtEoXxbIwQNICRUmQ&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 5,
        nome: "Hogwarts Legacy",
        preco: 249.99,
        categorias: ["RPG", "Aventura"],
        descricao: "Descubra o mundo mágico de Hogwarts.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa0UMCHRV9vfrkQWVmUmg0KoIcVVURzAb1YZ-zyAu_4w&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 6,
        nome: "Forza Horizon 5",
        preco: 249.00,
        categorias: ["Corrida", "Mundo Aberto"],
        descricao: "Corra pelas paisagens incríveis do México.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlWWRfuC3LlvuSMRtWiRD9SpmftpcB2T6ok2pnsElk9Q&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 7,
        nome: "Resident Evil 4 VR",
        preco: 169.00,
        categorias: ["Terror", "Ação", "Aventura"],
        descricao: "Enfrente criaturas assustadoras nesta experiência de sobrevivência.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0uO46i7A31VkWT7ulJZiktl-OV_jHuDS1Uz8REPX2hw&s",
        destaque: false,
        steam: true
    },
    {
        id: 8,
        nome: "God of War",
        preco: 199.90,
        categorias: ["Ação", "Aventura"],
        descricao: "Acompanhe Kratos e Atreus em uma jornada épica.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYGZvs2rnqJGNEgYlldc-YMSLTwsPwplDbf5-QHQt1pQ&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 9,
        nome: "Marvel's Spider-Man Remastered",
        preco: 249.90,
        categorias: ["Ação", "Aventura", "Mundo Aberto"],
        descricao: "Proteja Nova York como o Homem-Aranha.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlMB1QpOvAC2swWgVdmE903kjgRbp_XlQkyryzGT4tkg&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 10,
        nome: "The Witcher 3",
        preco: 129.99,
        categorias: ["RPG", "Aventura", "Mundo Aberto"],
        descricao: "Viva uma grande aventura na pele de Geralt de Rívia.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGLG-y4iqS-7x6ihJIzIxs_WgGi1Cv3wQQ9ZewvQzKKg&s=10",
        destaque: false,
        steam: true
    },
    {
        id: 11,
        nome: "EA SPORTS FC 26",
        preco: 299.90,
        categorias: ["Esportes", "Simulação"],
        descricao: "Entre em campo e dispute grandes partidas de futebol.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNU3OS-fMf5LrQHNH4HziOklg8PzoT92Xj-bXz9vCGpg&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 12,
        nome: "Baldur's Gate 3",
        preco: 199.99,
        categorias: ["RPG", "Estratégia", "Aventura"],
        descricao: "Uma aventura de fantasia com escolhas e consequências.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCMo5cWkMZhlPHRTRt_eHiELlXnp5I-PEudjqn8utNQQ&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 13,
        nome: "Minecraft",
        preco: null,
        categorias: ["Aventura", "Simulação"],
        descricao: "Construa, explore e sobreviva em mundos de blocos.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbQDRdHxT7QJqIDlNU9RmcuyyW7TIE5AymCgTE6szgRA&s=10",
        destaque: false,
        steam: false
    },
    {
        id: 14,
        nome: "Hollow Knight: Silksong",
        preco: 59.99,
        categorias: ["Ação", "Aventura"],
        descricao: "Explore um reino desconhecido em uma aventura desafiadora.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTureDEsNsBZ7v3Wjf1vPzbjFA4JkO9RUqHrWss2xs95A&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 15,
        nome: "Terraria",
        preco: 19.99,
        categorias: ["Aventura", "Mundo Aberto"],
        descricao: "Explore, construa e enfrente perigos em um mundo 2D.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnQursKRrHWDTLKU-7QOfqRHA-wz2jrbzvAjQC1D0fIA&s=10",
        destaque: false,
        steam: true
    },
    {
        id: 16,
        nome: "Stardew Valley",
        preco: 24.99,
        categorias: ["Simulação", "RPG"],
        descricao: "Construa sua fazenda e viva uma nova vida no campo.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1dsOGnbVSFNaBJIGKLwi7l-0RmQ7nf3no5eCRD1H4mA&s=10",
        destaque: false,
        steam: true
    },
    {
        id: 17,
        nome: "Counter-Strike 2",
        preco: 0,
        categorias: ["Ação", "Tiro"],
        descricao: "Enfrente adversários em partidas competitivas.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQdrEzMylpwRYsyYoX4pgajqE-MseF04gNGduv81drMQ&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 18,
        nome: "VALORANT",
        preco: null,
        categorias: ["Ação", "Tiro"],
        descricao: "Dispute partidas táticas com agentes e habilidades.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXZCk6ieA2qdgwo_rS3tPudddzkQUO_QGNglhw1bW2xQ&s=10",
        destaque: false,
        steam: false
    },
    {
        id: 19,
        nome: "PUBG: Battlegrounds",
        preco: 0,
        categorias: ["Ação", "Tiro"],
        descricao: "Sobreviva e seja o último jogador em pé.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6-t6FAP59nbMHpeKaNk9wEIa_vfrfaQ-4QJ5lCeUYmQ&s=10",
        destaque: true,
        steam: true
    },
    {
        id: 20,
        nome: "Rocket League",
        preco: null,
        categorias: ["Esportes", "Corrida"],
        descricao: "Misture futebol e carros em partidas eletrizantes.",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjeljaeef2lOqOef0nUs2VjJh7O-KmFtjiay4m6udC8g&s=10",
        destaque: false,
        steam: false
    }
];


/* =====================================================
   2. ELEMENTOS DO HTML
===================================================== */

const elementos = {
    paginas: document.querySelectorAll(".page-section"),
    linksNavegacao: document.querySelectorAll(".nav-link"),

    btnTema: document.getElementById("btnTema"),
    iconeTema: document.getElementById("iconeTema"),

    listaJogos: document.getElementById("listaJogos"),
    listaOfertas: document.getElementById("listaOfertas"),

    pesquisa: document.getElementById("pesquisaJogos"),
    categoria: document.getElementById("filtroCategoria"),
    ordenacao: document.getElementById("ordenacaoJogos"),

    quantidade: document.getElementById("quantidadeJogos"),
    nenhumJogo: document.getElementById("nenhumJogo"),

    btnAbrirCarrinho: document.getElementById("btnAbrirCarrinho"),
    btnFecharCarrinho: document.getElementById("btnFecharCarrinho"),

    carrinho: document.getElementById("cartDrawer"),
    overlay: document.getElementById("cartOverlay"),

    itensCarrinho: document.getElementById("itensCarrinho"),
    contadorCarrinho: document.getElementById("contadorCarrinho"),
    totalCarrinho: document.getElementById("valorTotalCarrinho"),

    btnFinalizar: document.getElementById("btnFinalizarCompra"),

    modal: document.getElementById("modalCompra"),
    btnFecharModal: document.getElementById("btnFecharModal"),
    btnConfirmarCompra: document.getElementById("btnConfirmarCompra"),
    totalModal: document.getElementById("totalCompraModal")
};


/* =====================================================
   3. CONFIGURAÇÕES E ARMAZENAMENTO
===================================================== */

const CHAVE_CARRINHO = "nexusGamesCarrinho";
const CHAVE_TEMA = "nexusGamesTema";

const CHAVE_USUARIOS = "nexusUsuarios";
const CHAVE_SESSAO = "nexusUsuarioLogado";

let carrinho = carregarCarrinho();

let usuarioLogado = carregarSessao();

let jogoDetalheAberto = null;


/* =====================================================
   4. FUNÇÕES AUXILIARES
===================================================== */

function formatarPreco(valor) {
    if (valor === null || valor === undefined) {
        return "Indisponível";
    }

    if (valor === 0) {
        return "Grátis";
    }

    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function encontrarJogo(id) {
    return jogos.find(jogo => jogo.id === Number(id));
}

function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

function normalizarTexto(texto) {
    return String(texto)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function gerarID() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function obterDados(chave, padrao = []) {
    try {
        const dados = JSON.parse(localStorage.getItem(chave));
        return dados ?? padrao;
    } catch {
        return padrao;
    }
}

function salvarDados(chave, dados) {
    localStorage.setItem(chave, JSON.stringify(dados));
}

function chaveDoUsuario(tipo) {
    if (!usuarioLogado) return null;
    return `nexus_${tipo}_${usuarioLogado.id}`;
}

function obterDadosUsuario(tipo) {
    const chave = chaveDoUsuario(tipo);
    return chave ? obterDados(chave, []) : [];
}

function salvarDadosUsuario(tipo, dados) {
    const chave = chaveDoUsuario(tipo);
    if (chave) salvarDados(chave, dados);
}


/* =====================================================
   5. NAVEGAÇÃO ENTRE PÁGINAS
===================================================== */

function navegarPara(pagina) {
    const destino = document.getElementById(pagina);

    if (!destino || !destino.classList.contains("page-section")) {
        return;
    }

    elementos.paginas.forEach(secao => {
        const ativa = secao === destino;
        secao.classList.toggle("active", ativa);
        secao.hidden = !ativa;
    });

    elementos.linksNavegacao.forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === pagina
        );
    });

    history.replaceState(null, "", `#${pagina}`);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    fecharCarrinho();
}

elementos.linksNavegacao.forEach(link => {
    link.addEventListener("click", evento => {
        evento.preventDefault();
        navegarPara(link.dataset.page);
    });
});

document.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-navigate]");

    if (!botao) return;

    evento.preventDefault();
    navegarPara(botao.dataset.navigate);
});

document.querySelectorAll('footer a[href^="#"]').forEach(link => {
    link.addEventListener("click", evento => {
        evento.preventDefault();

        const pagina = link.getAttribute("href").substring(1);
        navegarPara(pagina);
    });
});

const paginaInicial = location.hash.replace("#", "");

if (
    paginaInicial &&
    document.getElementById(paginaInicial)?.classList.contains("page-section")
) {
    navegarPara(paginaInicial);
} else {
    navegarPara("inicio");
}


/* =====================================================
   6. CARDS DOS JOGOS
===================================================== */

function criarCardJogo(jogo) {
    const categorias = jogo.categorias.map(categoria => `
        <span class="game-category">
            ${escaparHTML(categoria)}
        </span>
    `).join("");

    let etiqueta = "";

    if (jogo.preco === 0) {
        etiqueta = `<span class="game-badge free">GRÁTIS</span>`;
    } else if (jogo.destaque) {
        etiqueta = `<span class="game-badge featured">DESTAQUE</span>`;
    }

    let botao;

    if (!jogo.steam || jogo.preco === null) {
        botao = `
            <button class="add-cart-button" disabled>
                Não disponível
            </button>
        `;
    } else {
        botao = `
            <button
                class="add-cart-button"
                data-adicionar="${jogo.id}"
                type="button">
                + Adicionar
            </button>
        `;
    }

    return `
        <article
            class="game-card"
            data-detalhes="${jogo.id}"
            tabindex="0"
            role="button"
            aria-label="Ver detalhes de ${escaparHTML(jogo.nome)}">

            <div class="game-image-container">
                <img
                    src="${escaparHTML(jogo.imagem)}"
                    alt="${escaparHTML(jogo.nome)}"
                    class="game-image"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/460x215/1c2633/ffffff?text=Imagem+indisponivel';">

                ${etiqueta}
            </div>

            <div class="game-info">
                <h3>${escaparHTML(jogo.nome)}</h3>

                <p class="game-description">
                    ${escaparHTML(jogo.descricao)}
                </p>

                <div class="game-categories">
                    ${categorias}
                </div>

                <div class="game-footer">
                    <span class="game-price ${jogo.preco === 0 ? "free" : ""}">
                        ${formatarPreco(jogo.preco)}
                    </span>

                    ${botao}
                </div>
            </div>
        </article>
    `;
}

function renderizarJogos(lista = jogos) {
    if (!elementos.listaJogos) return;

    elementos.listaJogos.innerHTML = lista
        .map(criarCardJogo)
        .join("");

    if (elementos.quantidade) {
        elementos.quantidade.textContent =
            `${lista.length} jogo(s) encontrado(s)`;
    }

    if (elementos.nenhumJogo) {
        elementos.nenhumJogo.hidden = lista.length !== 0;
    }
}

function renderizarOfertas() {
    if (!elementos.listaOfertas) return;

    const destaques = jogos.filter(jogo => jogo.destaque);

    elementos.listaOfertas.innerHTML = destaques
        .map(criarCardJogo)
        .join("");
}


/* =====================================================
   7. DETALHES DO JOGO
===================================================== */

function prepararModalDetalhes() {
    if (document.getElementById("nexusDetalhesOverlay")) return;

    const estilo = document.createElement("style");

    estilo.textContent = `
        .nexus-details-overlay {
            position: fixed;
            inset: 0;
            z-index: 4000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: rgba(0,0,0,.78);
            opacity: 0;
            visibility: hidden;
            transition: .25s;
        }

        .nexus-details-overlay.active {
            opacity: 1;
            visibility: visible;
        }

        .nexus-details-modal {
            position: relative;
            width: min(760px,100%);
            max-height: 90vh;
            overflow-y: auto;
            background: var(--background-secondary,#171e28);
            color: var(--text-primary,#f2f5f9);
            border-radius: 18px;
            box-shadow: 0 24px 80px rgba(0,0,0,.45);
        }

        .nexus-details-close {
            position: absolute;
            z-index: 2;
            top: 14px;
            right: 14px;
            width: 40px;
            height: 40px;
            border: 0;
            border-radius: 10px;
            background: rgba(0,0,0,.7);
            color: white;
            font-size: 22px;
            cursor: pointer;
        }

        .nexus-details-image {
            width: 100%;
            max-height: 340px;
            aspect-ratio: 16/7;
            object-fit: cover;
        }

        .nexus-details-body {
            padding: 26px;
        }

        .nexus-details-title {
            font-size: 28px;
            margin: 0 45px 14px 0;
        }

        .nexus-details-description {
            color: var(--text-secondary,#a5b0bf);
            line-height: 1.8;
        }

        .nexus-details-categories {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 18px 0;
        }

        .nexus-details-category {
            padding: 7px 10px;
            border-radius: 6px;
            background: var(--background-hover,#253344);
            font-size: 11px;
        }

        .nexus-details-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 22px;
        }

        .nexus-details-actions button,
        .nexus-action-button {
            border: 0;
            border-radius: 8px;
            padding: 12px 16px;
            background: var(--primary,#1689e8);
            color: white;
            font-weight: 700;
            cursor: pointer;
        }

        .nexus-details-actions .secondary {
            background: #344253;
        }

        .nexus-details-actions button:disabled {
            opacity: .5;
            cursor: not-allowed;
        }

        .nexus-rating {
            display: flex;
            gap: 7px;
            margin: 12px 0;
        }

        .nexus-rating button {
            background: transparent;
            color: #f5b942;
            font-size: 25px;
            padding: 2px;
        }

        .nexus-overlay {
            position: fixed;
            inset: 0;
            z-index: 6000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
            background: rgba(0,0,0,.75);
        }

        .nexus-panel {
            width: min(700px,100%);
            max-height: 90vh;
            overflow-y: auto;
            padding: 25px;
            border-radius: 16px;
            background: var(--background-secondary,#171e28);
            color: var(--text-primary,#f2f5f9);
        }

        .nexus-panel h2 {
            margin-top: 0;
        }

        .nexus-panel input,
        .nexus-panel select {
            width: 100%;
            padding: 12px;
            margin: 7px 0 14px;
            border-radius: 7px;
            border: 1px solid #536174;
            background: var(--background,#10141b);
            color: inherit;
        }

        .nexus-panel button {
            cursor: pointer;
        }

        .nexus-panel .nexus-action-button {
            margin: 5px 5px 5px 0;
        }

        .nexus-close-button {
            float: right;
            border: 0;
            background: transparent;
            color: inherit;
            font-size: 25px;
        }

        .nexus-list-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 0;
            border-bottom: 1px solid rgba(128,128,128,.2);
        }

        .nexus-list-item img {
            width: 85px;
            height: 55px;
            object-fit: cover;
            border-radius: 6px;
        }

        .nexus-list-item div {
            flex: 1;
        }

        .nexus-muted {
            color: var(--text-secondary,#a5b0bf);
            font-size: 13px;
        }

        .nexus-float-tools {
            position: fixed;
            left: 18px;
            bottom: 20px;
            z-index: 3000;
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .nexus-float-tools button {
            padding: 11px 15px;
            border: 0;
            border-radius: 9px;
            background: #1689e8;
            color: white;
            font-weight: 700;
            box-shadow: 0 4px 15px rgba(0,0,0,.25);
            cursor: pointer;
        }

        @media(max-width:560px) {
            .nexus-details-body { padding: 18px; }
            .nexus-details-title { font-size: 23px; }
            .nexus-details-actions { flex-direction: column; }
            .nexus-details-actions button { width: 100%; }
            .nexus-list-item { align-items: flex-start; }
        }
    `;

    document.head.appendChild(estilo);

    const overlay = document.createElement("div");

    overlay.id = "nexusDetalhesOverlay";
    overlay.className = "nexus-details-overlay";
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML = `
        <section class="nexus-details-modal" role="dialog" aria-modal="true">
            <button class="nexus-details-close" id="nexusDetalhesFechar">×</button>
            <div id="nexusDetalhesConteudo"></div>
        </section>
    `;

    document.body.appendChild(overlay);

    overlay.addEventListener("click", evento => {
        if (evento.target === overlay) fecharDetalhesJogo();
    });

    document.getElementById("nexusDetalhesFechar")
        .addEventListener("click", fecharDetalhesJogo);
}

function abrirDetalhesJogo(id) {
    const jogo = encontrarJogo(id);
    if (!jogo) return;

    prepararModalDetalhes();

    jogoDetalheAberto = jogo.id;

    const overlay = document.getElementById("nexusDetalhesOverlay");
    const conteudo = document.getElementById("nexusDetalhesConteudo");

    const categorias = jogo.categorias.map(categoria => `
        <span class="nexus-details-category">
            ${escaparHTML(categoria)}
        </span>
    `).join("");

    const disponivel = Boolean(jogo.steam) && jogo.preco !== null;

    const favoritos = obterDadosUsuario("favoritos");
    const favorito = favoritos.includes(jogo.id);

    const avaliacao = obterDadosUsuario("avaliacoes")
        .find(item => item.jogoId === jogo.id)?.nota || 0;

    const precoDia = calcularPrecoDiario(jogo);

    conteudo.innerHTML = `
        <img
            class="nexus-details-image"
            src="${escaparHTML(jogo.imagem)}"
            alt="${escaparHTML(jogo.nome)}"
            onerror="this.onerror=null;this.src='https://placehold.co/760x340/1c2633/ffffff?text=Imagem+indisponivel';">

        <div class="nexus-details-body">

            <h2 class="nexus-details-title">
                ${escaparHTML(jogo.nome)}
            </h2>

            <p class="nexus-details-description">
                ${escaparHTML(jogo.descricaoDetalhada || jogo.descricao)}
            </p>

            <div class="nexus-details-categories">
                ${categorias}
            </div>

            <strong>Preço de compra: ${formatarPreco(jogo.preco)}</strong>

            <p class="nexus-muted">
                Aluguel: ${precoDia ? formatarPreco(precoDia) + " por dia" : "Indisponível"}
            </p>

            <div>
                <strong>Sua avaliação:</strong>
                <div class="nexus-rating">
                    ${[1,2,3,4,5].map(nota => `
                        <button
                            type="button"
                            data-avaliar="${nota}"
                            title="${nota} estrela(s)"
                            style="color:${nota <= avaliacao ? "#f5b942" : "#777"}">
                            ★
                        </button>
                    `).join("")}
                </div>
            </div>

            <div class="nexus-details-actions">

                <button
                    type="button"
                    id="nexusFavoritar"
                    class="secondary">
                    ${favorito ? "♥ Remover dos favoritos" : "♡ Adicionar aos favoritos"}
                </button>

                <button
                    type="button"
                    id="nexusAlugar"
                    ${disponivel ? "" : "disabled"}>
                    Alugar jogo
                </button>

                <button
                    type="button"
                    id="nexusAdicionarCarrinho"
                    ${disponivel ? "" : "disabled"}>
                    Adicionar ao carrinho
                </button>

            </div>

        </div>
    `;

    document.getElementById("nexusFavoritar")
        .addEventListener("click", () => alternarFavorito(jogo.id));

    document.getElementById("nexusAlugar")
        .addEventListener("click", () => abrirModalAluguel(jogo.id));

    document.getElementById("nexusAdicionarCarrinho")
        .addEventListener("click", () => adicionarCarrinho(jogo.id));

    conteudo.querySelectorAll("[data-avaliar]").forEach(botao => {
        botao.addEventListener("click", () => {
            avaliarJogo(jogo.id, Number(botao.dataset.avaliar));
        });
    });

    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function fecharDetalhesJogo() {
    const overlay = document.getElementById("nexusDetalhesOverlay");
    if (!overlay) return;

    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");

    jogoDetalheAberto = null;

    const carrinhoAberto = elementos.carrinho?.classList.contains("active");
    const compraAberta = elementos.modal?.classList.contains("active");

    if (!carrinhoAberto && !compraAberta) {
        document.body.style.overflow = "";
    }
}

document.addEventListener("click", evento => {
    if (evento.target.closest("button, a, input, label")) return;

    const card = evento.target.closest(".game-card[data-detalhes]");
    if (card) abrirDetalhesJogo(card.dataset.detalhes);
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        fecharDetalhesJogo();
        fecharPainelConta();
        fecharModalAluguel();
    }

    if (evento.key !== "Enter" && evento.key !== " ") return;

    const card = evento.target.closest?.(".game-card[data-detalhes]");

    if (card && !evento.target.closest("button, a, input")) {
        evento.preventDefault();
        abrirDetalhesJogo(card.dataset.detalhes);
    }
});


/* =====================================================
   8. PESQUISA, FILTROS E ORDENAÇÃO
===================================================== */

function filtrarJogos() {
    if (!elementos.listaJogos) return;

    const pesquisa = normalizarTexto(elementos.pesquisa?.value || "");
    const categoria = elementos.categoria?.value || "todos";
    const ordenacao = elementos.ordenacao?.value || "";

    let resultado = jogos.filter(jogo => {
        const texto = normalizarTexto(
            `${jogo.nome} ${jogo.descricao} ${jogo.categorias.join(" ")}`
        );

        const correspondePesquisa = texto.includes(pesquisa);

        const correspondeCategoria =
            categoria === "todos" ||
            jogo.categorias.some(item =>
                normalizarTexto(item).replace(/\s+/g, "-") === categoria
            );

        return correspondePesquisa && correspondeCategoria;
    });

    switch (ordenacao) {
        case "menor-preco":
            resultado.sort((a,b) => (a.preco ?? Infinity) - (b.preco ?? Infinity));
            break;

        case "maior-preco":
            resultado.sort((a,b) => (b.preco ?? -Infinity) - (a.preco ?? -Infinity));
            break;

        case "a-z":
            resultado.sort((a,b) => a.nome.localeCompare(b.nome));
            break;

        case "z-a":
            resultado.sort((a,b) => b.nome.localeCompare(a.nome));
            break;
    }

    renderizarJogos(resultado);
}

elementos.pesquisa?.addEventListener("input", filtrarJogos);
elementos.categoria?.addEventListener("change", filtrarJogos);
elementos.ordenacao?.addEventListener("change", filtrarJogos);


/* =====================================================
   9. TEMA CLARO E ESCURO
===================================================== */

function aplicarTema(tema) {
    const claro = tema === "claro";

    document.body.classList.toggle("light-theme", claro);

    if (elementos.iconeTema) {
        elementos.iconeTema.textContent = claro ? "☾" : "☀";
    }

    if (elementos.btnTema) {
        elementos.btnTema.setAttribute(
            "aria-label",
            claro ? "Ativar tema escuro" : "Ativar tema claro"
        );
    }

    localStorage.setItem(CHAVE_TEMA, tema);
}

function alternarTema() {
    const atual = document.body.classList.contains("light-theme")
        ? "claro"
        : "escuro";

    aplicarTema(atual === "claro" ? "escuro" : "claro");
}

aplicarTema(localStorage.getItem(CHAVE_TEMA) || "escuro");

elementos.btnTema?.addEventListener("click", alternarTema);


/* =====================================================
   10. CARRINHO
===================================================== */

function carregarCarrinho() {
    try {
        const dados = JSON.parse(localStorage.getItem(CHAVE_CARRINHO));

        if (!Array.isArray(dados)) return [];

        const ids = new Set();

        return dados.filter(item => {
            const jogo = encontrarJogo(item.id);

            if (!jogo || !jogo.steam || jogo.preco === null) return false;
            if (ids.has(jogo.id)) return false;

            ids.add(jogo.id);
            return true;
        }).map(item => ({
            id: Number(item.id),
            preco: encontrarJogo(item.id).preco,
            quantidade: 1,
            selecionado: item.selecionado !== false
        }));

    } catch {
        return [];
    }
}

function salvarCarrinho() {
    salvarDados(CHAVE_CARRINHO, carrinho);
}

function adicionarCarrinho(id) {
    const jogo = encontrarJogo(id);

    if (!jogo || !jogo.steam || jogo.preco === null) return;

    if (carrinho.some(item => item.id === jogo.id)) {
        mostrarNotificacao(`${jogo.nome} já está no carrinho!`);
        return;
    }

    carrinho.push({
        id: jogo.id,
        preco: jogo.preco,
        quantidade: 1,
        selecionado: true
    });

    salvarCarrinho();
    renderizarCarrinho();

    mostrarNotificacao(`${jogo.nome} adicionado ao carrinho!`);
}

document.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-adicionar]");
    if (botao) adicionarCarrinho(botao.dataset.adicionar);
});

function removerCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== Number(id));

    salvarCarrinho();
    renderizarCarrinho();

    mostrarNotificacao("Produto removido do carrinho.");
}

function calcularTotalSelecionado() {
    return carrinho.reduce((total,item) => {
        return total + (item.selecionado ? item.preco : 0);
    }, 0);
}

function renderizarCarrinho() {
    if (!elementos.itensCarrinho) return;

    const quantidade = carrinho.length;
    const selecionados = carrinho.filter(item => item.selecionado).length;

    if (elementos.contadorCarrinho) {
        elementos.contadorCarrinho.textContent = quantidade;
    }

    if (elementos.totalCarrinho) {
        elementos.totalCarrinho.textContent =
            formatarPreco(calcularTotalSelecionado());
    }

    if (elementos.btnFinalizar) {
        elementos.btnFinalizar.disabled = selecionados === 0;
    }

    if (quantidade === 0) {
        elementos.itensCarrinho.innerHTML = `
            <div class="cart-empty">
                <span>🛒</span>
                <h3>Seu carrinho está vazio</h3>
                <p>Explore nosso catálogo e adicione seus jogos favoritos.</p>
                <button class="btn-primary" data-navigate="catalogo">
                    Explorar catálogo
                </button>
            </div>
        `;
        return;
    }

    elementos.itensCarrinho.innerHTML = carrinho.map(item => {
        const jogo = encontrarJogo(item.id);
        if (!jogo) return "";

        return `
            <div class="cart-item">

                <input
                    type="checkbox"
                    class="cart-item-checkbox"
                    data-selecionar="${jogo.id}"
                    ${item.selecionado ? "checked" : ""}
                    aria-label="Selecionar ${escaparHTML(jogo.nome)}">

                <img
                    src="${escaparHTML(jogo.imagem)}"
                    alt="${escaparHTML(jogo.nome)}">

                <div class="cart-item-info">
                    <h4>${escaparHTML(jogo.nome)}</h4>
                    <p>${formatarPreco(item.preco)}</p>
                    <small>
                        ${item.selecionado ? "Selecionado para compra" : "Não selecionado"}
                    </small>
                </div>

                <button
                    class="remove-cart-item"
                    data-remover="${jogo.id}"
                    aria-label="Remover ${escaparHTML(jogo.nome)}">
                    ×
                </button>

            </div>
        `;
    }).join("");
}

elementos.itensCarrinho?.addEventListener("change", evento => {
    const checkbox = evento.target.closest("[data-selecionar]");
    if (!checkbox) return;

    const item = carrinho.find(
        produto => produto.id === Number(checkbox.dataset.selecionar)
    );

    if (!item) return;

    item.selecionado = checkbox.checked;

    salvarCarrinho();
    renderizarCarrinho();
});

elementos.itensCarrinho?.addEventListener("click", evento => {
    const botao = evento.target.closest("[data-remover]");
    if (botao) removerCarrinho(botao.dataset.remover);
});

function abrirCarrinho() {
    if (!elementos.carrinho || !elementos.overlay) return;

    elementos.carrinho.classList.add("active");
    elementos.overlay.classList.add("active");

    elementos.carrinho.setAttribute("aria-hidden", "false");
    elementos.overlay.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function fecharCarrinho() {
    if (!elementos.carrinho || !elementos.overlay) return;

    elementos.carrinho.classList.remove("active");
    elementos.overlay.classList.remove("active");

    elementos.carrinho.setAttribute("aria-hidden", "true");
    elementos.overlay.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

elementos.btnAbrirCarrinho?.addEventListener("click", abrirCarrinho);
elementos.btnFecharCarrinho?.addEventListener("click", fecharCarrinho);
elementos.overlay?.addEventListener("click", fecharCarrinho);


/* =====================================================
   11. FINALIZAÇÃO DA COMPRA
===================================================== */

function abrirModalCompra() {
    const quantidade = carrinho.filter(item => item.selecionado).length;

    if (quantidade === 0) {
        mostrarNotificacao("Selecione pelo menos um jogo para comprar!");
        return;
    }

    if (!elementos.modal || !elementos.totalModal) return;

    elementos.totalModal.textContent =
        formatarPreco(calcularTotalSelecionado());

    elementos.modal.classList.add("active");
    elementos.modal.setAttribute("aria-hidden", "false");

    fecharCarrinho();
}

function fecharModalCompra() {
    if (!elementos.modal) return;

    elementos.modal.classList.remove("active");
    elementos.modal.setAttribute("aria-hidden", "true");
}

elementos.btnFinalizar?.addEventListener("click", abrirModalCompra);
elementos.btnFecharModal?.addEventListener("click", fecharModalCompra);

elementos.modal?.addEventListener("click", evento => {
    if (evento.target === elementos.modal) fecharModalCompra();
});

elementos.btnConfirmarCompra?.addEventListener("click", () => {
    const selecionados = carrinho.filter(item => item.selecionado);

    if (selecionados.length === 0) return;

    const total = calcularTotalSelecionado();

    carrinho = carrinho.filter(item => !item.selecionado);

    salvarCarrinho();
    renderizarCarrinho();

    fecharModalCompra();

    mostrarNotificacao(
        `Compra demonstrativa concluída! Total: ${formatarPreco(total)}`
    );
});


/* =====================================================
   12. USUÁRIOS, CADASTRO E LOGIN
===================================================== */

function carregarSessao() {
    const sessao = obterDados(CHAVE_SESSAO, null);

    if (!sessao?.id) return null;

    const usuarios = obterDados(CHAVE_USUARIOS, []);

    const usuario = usuarios.find(item => item.id === sessao.id);

    if (!usuario) return null;

    return {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
    };
}

function cadastrarUsuario(nome, email, senha) {
    nome = nome.trim();
    email = email.trim().toLowerCase();

    if (!nome || !email || !senha) {
        mostrarNotificacao("Preencha todos os campos.");
        return false;
    }

    if (senha.length < 6) {
        mostrarNotificacao("A senha precisa ter pelo menos 6 caracteres.");
        return false;
    }

    const usuarios = obterDados(CHAVE_USUARIOS, []);

    if (usuarios.some(usuario => usuario.email === email)) {
        mostrarNotificacao("Este e-mail já está cadastrado.");
        return false;
    }

    const novoUsuario = {
        id: gerarID(),
        nome,
        email,
        senha,
        criadoEm: new Date().toISOString()
    };

    usuarios.push(novoUsuario);

    salvarDados(CHAVE_USUARIOS, usuarios);

    usuarioLogado = {
        id: novoUsuario.id,
        nome: novoUsuario.nome,
        email: novoUsuario.email
    };

    salvarDados(CHAVE_SESSAO, usuarioLogado);

    atualizarBotaoConta();
    mostrarNotificacao("Cadastro realizado com sucesso!");

    return true;
}

function fazerLogin(email, senha) {
    email = email.trim().toLowerCase();

    const usuarios = obterDados(CHAVE_USUARIOS, []);

    const usuario = usuarios.find(item =>
        item.email === email && item.senha === senha
    );

    if (!usuario) {
        mostrarNotificacao("E-mail ou senha incorretos.");
        return false;
    }

    usuarioLogado = {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
    };

    salvarDados(CHAVE_SESSAO, usuarioLogado);

    atualizarBotaoConta();
    mostrarNotificacao(`Bem-vindo, ${usuario.nome}!`);

    return true;
}

function fazerLogout() {
    usuarioLogado = null;

    localStorage.removeItem(CHAVE_SESSAO);

    atualizarBotaoConta();
    fecharPainelConta();

    mostrarNotificacao("Você saiu da sua conta.");
}


/* =====================================================
   13. FAVORITOS
===================================================== */

function alternarFavorito(jogoId) {
    if (!exigirLogin()) return;

    let favoritos = obterDadosUsuario("favoritos");

    if (favoritos.includes(jogoId)) {
        favoritos = favoritos.filter(id => id !== jogoId);
        mostrarNotificacao("Jogo removido dos favoritos.");
    } else {
        favoritos.push(jogoId);
        mostrarNotificacao("Jogo adicionado aos favoritos.");
    }

    salvarDadosUsuario("favoritos", favoritos);

    if (jogoDetalheAberto) {
        abrirDetalhesJogo(jogoDetalheAberto);
    }
}


/* =====================================================
   14. AVALIAÇÕES DOS JOGOS
===================================================== */

function avaliarJogo(jogoId, nota) {
    if (!exigirLogin()) return;

    nota = Number(nota);

    if (nota < 1 || nota > 5) return;

    let avaliacoes = obterDadosUsuario("avaliacoes");

    const existente = avaliacoes.find(
        item => item.jogoId === jogoId
    );

    if (existente) {
        existente.nota = nota;
        existente.data = new Date().toISOString();
    } else {
        avaliacoes.push({
            jogoId,
            nota,
            data: new Date().toISOString()
        });
    }

    salvarDadosUsuario("avaliacoes", avaliacoes);

    mostrarNotificacao(`Você avaliou este jogo com ${nota} estrela(s).`);

    abrirDetalhesJogo(jogoId);
}


/* =====================================================
   15. ALUGUEL DOS JOGOS
===================================================== */

// Taxa demonstrativa: 3% do preço original por dia.
// O valor mínimo é de R$ 2,50 por dia.

function calcularPrecoDiario(jogo) {
    if (!jogo || jogo.preco === null || jogo.preco <= 0) {
        return 0;
    }

    return Math.max(
        2.50,
        Math.round(jogo.preco * 0.03 * 100) / 100
    );
}

function calcularValorAluguel(jogo, dias) {
    const diaria = calcularPrecoDiario(jogo);
    return Math.round(diaria * Number(dias) * 100) / 100;
}

function obterAlugueis() {
    return obterDadosUsuario("alugueis");
}

function salvarAlugueis(alugueis) {
    salvarDadosUsuario("alugueis", alugueis);
}

function atualizarStatusAlugueis() {
    if (!usuarioLogado) return;

    const alugueis = obterAlugueis();
    const agora = Date.now();

    let alterou = false;

    alugueis.forEach(aluguel => {
        if (
            aluguel.status === "ativo" &&
            new Date(aluguel.dataFim).getTime() <= agora
        ) {
            aluguel.status = "expirado";
            alterou = true;
        }
    });

    if (alterou) salvarAlugueis(alugueis);
}

function abrirModalAluguel(jogoId) {
    const jogo = encontrarJogo(jogoId);

    if (!jogo || !jogo.steam || jogo.preco === null || jogo.preco <= 0) {
        mostrarNotificacao("Este jogo não está disponível para aluguel.");
        return;
    }

    if (!exigirLogin()) return;

    fecharDetalhesJogo();

    const diaria = calcularPrecoDiario(jogo);

    const overlay = document.createElement("div");

    overlay.id = "nexusAluguelOverlay";
    overlay.className = "nexus-overlay";

    overlay.innerHTML = `
        <section class="nexus-panel">

            <button class="nexus-close-button" id="fecharAluguel">×</button>

            <h2>Alugar jogo</h2>

            <p><strong>${escaparHTML(jogo.nome)}</strong></p>

            <p class="nexus-muted">
                Valor por dia: ${formatarPreco(diaria)}
            </p>

            <label for="diasAluguel">
                Por quantos dias deseja alugar?
            </label>

            <input
                type="number"
                id="diasAluguel"
                min="1"
                max="365"
                value="1">

            <p>
                Valor total:
                <strong id="totalAluguel">
                    ${formatarPreco(diaria)}
                </strong>
            </p>

            <p class="nexus-muted">
                O aluguel será registrado como uma operação demonstrativa.
            </p>

            <button
                class="nexus-action-button"
                id="confirmarAluguel">
                Confirmar aluguel
            </button>

        </section>
    `;

    document.body.appendChild(overlay);

    const campoDias = document.getElementById("diasAluguel");
    const total = document.getElementById("totalAluguel");

    campoDias.addEventListener("input", () => {
        let dias = Number(campoDias.value);

        if (!Number.isFinite(dias) || dias < 1) dias = 1;
        if (dias > 365) dias = 365;

        total.textContent = formatarPreco(
            calcularValorAluguel(jogo, dias)
        );
    });

    document.getElementById("fecharAluguel")
        .addEventListener("click", fecharModalAluguel);

    overlay.addEventListener("click", evento => {
        if (evento.target === overlay) fecharModalAluguel();
    });

    document.getElementById("confirmarAluguel")
        .addEventListener("click", () => {
            const dias = Number(campoDias.value);

            if (!Number.isInteger(dias) || dias < 1 || dias > 365) {
                mostrarNotificacao("Escolha um período entre 1 e 365 dias.");
                return;
            }

            confirmarAluguel(jogo, dias);
            fecharModalAluguel();
        });
}

function confirmarAluguel(jogo, dias) {
    if (!usuarioLogado) return;

    const agora = new Date();

    const dataFim = new Date(agora);
    dataFim.setDate(dataFim.getDate() + dias);

    const aluguel = {
        id: gerarID(),
        jogoId: jogo.id,
        nomeJogo: jogo.nome,
        imagem: jogo.imagem,
        precoDiario: calcularPrecoDiario(jogo),
        dias,
        total: calcularValorAluguel(jogo, dias),
        dataInicio: agora.toISOString(),
        dataFim: dataFim.toISOString(),
        status: "ativo",
        dataCancelamento: null
    };

    const alugueis = obterAlugueis();

    alugueis.push(aluguel);

    salvarAlugueis(alugueis);

    mostrarNotificacao(
        `Aluguel de ${jogo.nome} confirmado por ${dias} dia(s)!`
    );

    atualizarRecomendacoes();
}

function fecharModalAluguel() {
    document.getElementById("nexusAluguelOverlay")?.remove();
}


/* =====================================================
   16. CANCELAR ALUGUEL
===================================================== */

function cancelarAluguel(aluguelId) {
    if (!usuarioLogado) return;

    const alugueis = obterAlugueis();

    const aluguel = alugueis.find(item => item.id === aluguelId);

    if (!aluguel || aluguel.status !== "ativo") {
        mostrarNotificacao("Este aluguel não pode mais ser cancelado.");
        return;
    }

    const confirmar = confirm(
        `Deseja realmente cancelar o aluguel de ${aluguel.nomeJogo}?`
    );

    if (!confirmar) return;

    aluguel.status = "cancelado";
    aluguel.dataCancelamento = new Date().toISOString();

    salvarAlugueis(alugueis);

    mostrarNotificacao("Aluguel cancelado com sucesso!");

    renderizarPainelConta();
}


/* =====================================================
   17. HISTÓRICO DE ALUGUÉIS
===================================================== */

function formatarData(data) {
    return new Date(data).toLocaleDateString("pt-BR");
}

function renderizarAlugueis() {
    if (!usuarioLogado) {
        return `<p>Entre na sua conta para consultar seus aluguéis.</p>`;
    }

    atualizarStatusAlugueis();

    const alugueis = obterAlugueis();

    if (alugueis.length === 0) {
        return `
            <p class="nexus-muted">
                Você ainda não alugou nenhum jogo.
            </p>
        `;
    }

    return alugueis
        .slice()
        .reverse()
        .map(aluguel => {
            const statusTexto = {
                ativo: "Aluguel ativo",
                expirado: "Aluguel expirado",
                cancelado: "Aluguel cancelado"
            }[aluguel.status] || aluguel.status;

            return `
                <div class="nexus-list-item">

                    <img
                        src="${escaparHTML(aluguel.imagem)}"
                        alt="${escaparHTML(aluguel.nomeJogo)}">

                    <div>
                        <strong>${escaparHTML(aluguel.nomeJogo)}</strong>

                        <p class="nexus-muted">
                            ${aluguel.dias} dia(s) · ${formatarPreco(aluguel.total)}
                        </p>

                        <p class="nexus-muted">
                            Início: ${formatarData(aluguel.dataInicio)}
                            <br>
                            Término: ${formatarData(aluguel.dataFim)}
                        </p>

                        <strong>${statusTexto}</strong>

                        ${aluguel.status === "ativo" ? `
                            <br>
                            <button
                                class="nexus-action-button"
                                data-cancelar-aluguel="${aluguel.id}">
                                Cancelar aluguel
                            </button>
                        ` : ""}
                    </div>

                </div>
            `;
        }).join("");
}


/* =====================================================
   18. SISTEMA DE RECOMENDAÇÕES
===================================================== */

function obterCategoriasPreferidas() {
    if (!usuarioLogado) return [];

    const pontuacao = {};

    const favoritos = obterDadosUsuario("favoritos");
    const avaliacoes = obterDadosUsuario("avaliacoes");
    const alugueis = obterAlugueis();

    favoritos.forEach(id => {
        const jogo = encontrarJogo(id);

        jogo?.categorias.forEach(categoria => {
            pontuacao[categoria] = (pontuacao[categoria] || 0) + 3;
        });
    });

    avaliacoes.forEach(item => {
        const jogo = encontrarJogo(item.jogoId);
        if (!jogo) return;

        const peso = item.nota >= 4 ? 3 : item.nota >= 3 ? 1 : -2;

        jogo.categorias.forEach(categoria => {
            pontuacao[categoria] = (pontuacao[categoria] || 0) + peso;
        });
    });

    alugueis.forEach(aluguel => {
        const jogo = encontrarJogo(aluguel.jogoId);

        jogo?.categorias.forEach(categoria => {
            pontuacao[categoria] = (pontuacao[categoria] || 0) + 2;
        });
    });

    return Object.entries(pontuacao)
        .filter(([,pontos]) => pontos > 0)
        .sort((a,b) => b[1] - a[1])
        .map(([categoria]) => categoria);
}

function obterRecomendacoes(limite = 6) {
    const preferidas = obterCategoriasPreferidas();

    const favoritos = obterDadosUsuario("favoritos");
    const alugueis = obterAlugueis();

    const pontuacoes = jogos
        .filter(jogo => jogo.steam && jogo.preco !== null && jogo.preco > 0)
        .filter(jogo => !favoritos.includes(jogo.id))
        .map(jogo => {
            let pontos = 0;

            jogo.categorias.forEach(categoria => {
                if (preferidas.includes(categoria)) pontos += 2;
            });

            if (jogo.destaque) pontos += 1;

            const jaAlugado = alugueis.some(
                aluguel => aluguel.jogoId === jogo.id
            );

            if (jaAlugado) pontos -= 1;

            return { jogo, pontos };
        });

    pontuacoes.sort((a,b) => b.pontos - a.pontos);

    return pontuacoes
        .slice(0, limite)
        .map(item => item.jogo);
}

function atualizarRecomendacoes() {
    const container = document.getElementById("nexusRecomendacoes");
    if (!container) return;

    const recomendacoes = obterRecomendacoes();

    if (recomendacoes.length === 0) {
        container.innerHTML = "<p>Nenhuma recomendação disponível.</p>";
        return;
    }

    container.innerHTML = recomendacoes.map(jogo => `
        <div class="nexus-list-item">
            <img src="${escaparHTML(jogo.imagem)}" alt="">
            <div>
                <strong>${escaparHTML(jogo.nome)}</strong>
                <p class="nexus-muted">${formatarPreco(jogo.preco)}</p>
                <button
                    class="nexus-action-button"
                    data-ver-jogo="${jogo.id}">
                    Ver jogo
                </button>
            </div>
        </div>
    `).join("");
}


/* =====================================================
   19. ESCOLHER UM JOGO ALEATÓRIO
===================================================== */

function escolherPorMim() {
    const preferidas = obterCategoriasPreferidas();

    let candidatos = jogos.filter(jogo =>
        jogo.steam &&
        jogo.preco !== null &&
        jogo.preco > 0
    );

    if (preferidas.length > 0) {
        const personalizados = candidatos.filter(jogo =>
            jogo.categorias.some(categoria =>
                preferidas.includes(categoria)
            )
        );

        if (personalizados.length > 0) {
            candidatos = personalizados;
        }
    }

    if (candidatos.length === 0) {
        mostrarNotificacao("Não encontramos jogos disponíveis.");
        return;
    }

    const escolhido = candidatos[
        Math.floor(Math.random() * candidatos.length)
    ];

    navegarPara("catalogo");
    abrirDetalhesJogo(escolhido.id);

    mostrarNotificacao(`Nossa escolha para você: ${escolhido.nome}`);
}


/* =====================================================
   20. PAINEL DE CONTA
===================================================== */

function prepararPainelConta() {
    if (document.getElementById("nexusPainelConta")) return;

    const ferramentas = document.createElement("div");

    ferramentas.className = "nexus-float-tools";

    ferramentas.innerHTML = `
        <button id="nexusBtnConta">Minha conta</button>
        <button id="nexusBtnEscolher">🎲 Escolher por mim</button>
    `;

    document.body.appendChild(ferramentas);

    document.getElementById("nexusBtnConta")
        .addEventListener("click", abrirPainelConta);

    document.getElementById("nexusBtnEscolher")
        .addEventListener("click", escolherPorMim);

    const painel = document.createElement("div");

    painel.id = "nexusPainelConta";
    painel.className = "nexus-overlay";
    painel.style.display = "none";

    painel.innerHTML = `
        <section class="nexus-panel">
            <button class="nexus-close-button" id="nexusFecharConta">×</button>
            <div id="nexusConteudoConta"></div>
        </section>
    `;

    document.body.appendChild(painel);

    painel.addEventListener("click", evento => {
        if (evento.target === painel) fecharPainelConta();
    });

    document.getElementById("nexusFecharConta")
        .addEventListener("click", fecharPainelConta);

    painel.addEventListener("submit", evento => {
        evento.preventDefault();

        if (evento.target.id === "formLogin") {
            const email = evento.target.email.value;
            const senha = evento.target.senha.value;

            if (fazerLogin(email, senha)) {
                renderizarPainelConta();
            }
        }

        if (evento.target.id === "formCadastro") {
            const nome = evento.target.nome.value;
            const email = evento.target.email.value;
            const senha = evento.target.senha.value;

            if (cadastrarUsuario(nome, email, senha)) {
                renderizarPainelConta();
            }
        }
    });

    painel.addEventListener("click", evento => {
        const acao = evento.target.closest("[data-acao-conta]");

        if (acao) {
            const tipo = acao.dataset.acaoConta;

            if (tipo === "sair") fazerLogout();

            if (tipo === "recomendacoes") {
                document.getElementById("nexusSecaoRecomendacoes")
                    ?.scrollIntoView({ behavior: "smooth" });
            }

            return;
        }

        const cancelar = evento.target.closest("[data-cancelar-aluguel]");

        if (cancelar) {
            cancelarAluguel(cancelar.dataset.cancelarAluguel);
            return;
        }

        const verJogo = evento.target.closest("[data-ver-jogo]");

        if (verJogo) {
            fecharPainelConta();
            abrirDetalhesJogo(verJogo.dataset.verJogo);
        }
    });
}

function atualizarBotaoConta() {
    const botao = document.getElementById("nexusBtnConta");

    if (!botao) return;

    botao.textContent = usuarioLogado
        ? `Olá, ${usuarioLogado.nome.split(" ")[0]}`
        : "Minha conta";
}

function abrirPainelConta() {
    prepararPainelConta();

    const painel = document.getElementById("nexusPainelConta");

    painel.style.display = "flex";

    renderizarPainelConta();
}

function fecharPainelConta() {
    const painel = document.getElementById("nexusPainelConta");

    if (painel) painel.style.display = "none";
}

function renderizarPainelConta() {
    const conteudo = document.getElementById("nexusConteudoConta");

    if (!conteudo) return;

    if (!usuarioLogado) {
        conteudo.innerHTML = `
            <h2>Minha conta</h2>

            <p class="nexus-muted">
                Entre na sua conta ou cadastre-se para receber recomendações,
                salvar favoritos, avaliar jogos e acompanhar seus aluguéis.
            </p>

            <h3>Entrar</h3>

            <form id="formLogin">
                <label>E-mail</label>
                <input type="email" name="email" required>

                <label>Senha</label>
                <input type="password" name="senha" required>

                <button class="nexus-action-button" type="submit">
                    Entrar
                </button>
            </form>

            <hr>

            <h3>Criar conta</h3>

            <form id="formCadastro">
                <label>Nome</label>
                <input type="text" name="nome" required>

                <label>E-mail</label>
                <input type="email" name="email" required>

                <label>Senha (mínimo 6 caracteres)</label>
                <input type="password" name="senha" minlength="6" required>

                <button class="nexus-action-button" type="submit">
                    Criar conta
                </button>
            </form>
        `;

        return;
    }

    const favoritos = obterDadosUsuario("favoritos");
    const avaliacoes = obterDadosUsuario("avaliacoes");
    const alugueis = obterAlugueis();

    conteudo.innerHTML = `
        <h2>Olá, ${escaparHTML(usuarioLogado.nome)}!</h2>

        <p class="nexus-muted">
            Bem-vindo à sua área pessoal da Nexus Games.
        </p>

        <p>
            <strong>${favoritos.length}</strong> favorito(s) ·
            <strong>${avaliacoes.length}</strong> avaliação(ões) ·
            <strong>${alugueis.length}</strong> aluguel(is)
        </p>

        <button
            class="nexus-action-button"
            data-acao-conta="recomendacoes">
            Ver recomendações
        </button>

        <button
            class="nexus-action-button"
            data-acao-conta="sair">
            Sair da conta
        </button>

        <hr>

        <h3>Meus favoritos</h3>

        ${renderizarFavoritos()}

        <hr>

        <h3 id="nexusSecaoRecomendacoes">Recomendados para você</h3>

        <div id="nexusRecomendacoes"></div>

        <hr>

        <h3>Meus aluguéis e histórico</h3>

        <p class="nexus-muted">
            Aqui aparecem somente os jogos que você alugou.
            Compras não são registradas neste histórico.
        </p>

        ${renderizarAlugueis()}
    `;

    atualizarRecomendacoes();
}

function renderizarFavoritos() {
    const favoritos = obterDadosUsuario("favoritos");

    if (favoritos.length === 0) {
        return `<p class="nexus-muted">Você ainda não favoritou nenhum jogo.</p>`;
    }

    return favoritos.map(id => {
        const jogo = encontrarJogo(id);
        if (!jogo) return "";

        return `
            <div class="nexus-list-item">
                <img src="${escaparHTML(jogo.imagem)}" alt="">
                <div>
                    <strong>${escaparHTML(jogo.nome)}</strong>
                    <p class="nexus-muted">${formatarPreco(jogo.preco)}</p>
                    <button
                        class="nexus-action-button"
                        data-ver-jogo="${jogo.id}">
                        Ver jogo
                    </button>
                </div>
            </div>
        `;
    }).join("");
}


/* =====================================================
   21. NOTIFICAÇÕES
===================================================== */

function mostrarNotificacao(mensagem) {
    const anterior = document.querySelector(".nexus-notification");

    if (anterior) anterior.remove();

    const notificacao = document.createElement("div");

    notificacao.className = "nexus-notification";
    notificacao.textContent = mensagem;

    notificacao.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        z-index: 9000;
        max-width: calc(100% - 40px);
        padding: 15px 22px;
        background: #1689e8;
        color: white;
        border-radius: 10px;
        font-size: 13px;
        font-weight: 700;
        box-shadow: 0 8px 25px rgba(0,0,0,.25);
    `;

    document.body.appendChild(notificacao);

    setTimeout(() => notificacao.remove(), 3000);
}


/* =====================================================
   22. LOGIN NECESSÁRIO PARA RECURSOS PESSOAIS
===================================================== */

function exigirLogin() {
    if (usuarioLogado) return true;

    mostrarNotificacao("Entre na sua conta para utilizar este recurso.");

    abrirPainelConta();

    return false;
}


/* =====================================================
   23. EVENTOS GERAIS
===================================================== */

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        fecharCarrinho();
        fecharModalCompra();
        fecharDetalhesJogo();
        fecharPainelConta();
        fecharModalAluguel();
    }
});


/* =====================================================
   24. INICIALIZAÇÃO
===================================================== */

function iniciarNexusGames() {
    renderizarJogos();
    renderizarOfertas();
    renderizarCarrinho();

    prepararPainelConta();
    atualizarBotaoConta();

    if (usuarioLogado) {
        atualizarStatusAlugueis();
    }

    console.log("Nexus Games iniciado com sucesso!");
    console.log(`${jogos.length} jogos cadastrados.`);
}

iniciarNexusGames();
