const dadosPeriodos = [
    {
        id: "antiga",
        titulo: "Filosofia Antiga",
        periodo: "séculos VII a V a.C.",
        cor: "#2563EB",
        descricao: "A mitologia (explicação metafórica e religiosa do início ou funcionamento de algo da realidade) era a guia do conhecimento, mas a Filosofia Antiga surge com a transição do pensamento mítico para o racional. O “como?” fundamenta o pensamento. Como postura, a filosofia associa phylos (amor à prática) e sophia (entendimento, conhecimento, busca).",
        pensadores: [
            {
                id: "tales",
                nome: "Tales de Mileto",
                datas: "624 a.C. - c. 546 a.C.",
                conteudo: "• considerado o primeiro filósofo; • substituição das explicações míticas pelo raciocínio racional; • água como arché; • tudo é permeado pelo princípio originário (vida)"
            },
            {
                id: "anaximandro",
                nome: "Anaximandro",
                datas: "610 a.C. - c. 547 a.C.",
                conteudo: "• discípulo de Tales de Mileto;\n• apéiron (o indeterminado e infinito) como origem do mundo;\n• as coisas surgem enquanto dois opostos interligados;\n• a origem está para além do universo"
            },
            {
                id: "anaximenes",
                nome: "Anaxímenes",
                datas: "588 a.C. - c. 524 a.C.",
                conteudo: "• discípulo de Anaximandro;\n• ar como arché;\n• ar infinito é o sopro vital que sustenta o cosmo;\n• ar como substância em constante movimento natural"
            },
            {
                id: "heraclito",
                nome: "Heráclito",
                datas: "540 a.C. – c. 480 a.C.",
                conteudo: "• fogo como arché;\n• a realidade é causada pelo conflito entre contrários;\n• a existência é um fluxo contínuo;\n• o logos estrutura o mundo"
            },
            {
                id: "parmenides",
                nome: "Parmênides",
                datas: "515 a.C. – c. 440 a.C.",
                conteudo: "• via da verdade (absoluta; coletiva) vs. via da opinião (individual; sentidos);\n• argumento falho dos sentidos por serem facilmente manipuláveis;\n• para que as coisas mudem é preciso movimento;\n• a forma de se expressar racionalidade é pelo raciocínio matemático;\n• tudo que “é”, é uno, fixo e imutável"
            },
            {
                id: "democrito",
                nome: "Demócrito",
                datas: "460 a.C. – c. 370 a.C.",
                conteudo: "• discípulo de Leucipo de Mileto;\n• “Teoria Atômica”;\n• organização da realidade a fim de átomos influenciarem o comportamento;\n• universo composto por átomos (elemento indivisível e eterno, em constante movimento) e o vácuo;\n• átomos se chocam, aglomeram e formam as coisas"
            }
        ],
        relacoes: [
            ["tales", "anaximandro"],
            ["anaximandro", "anaximenes"]
        ]
    },
    {
        id: "grego",
        titulo: "Apogeu Grego",
        periodo: "séculos V a IV a.C.",
        cor: "#16A34A",
        descricao: "O foco da filosofia vai da natureza para o homem e a vida na pólis (período humanista). Com o estudo da linguagem, da ética e da essência da alma (psyché), surgem sínteses metafísicas e políticas que moldam o pensamento ocidental. O “como viver bem e agir com justiça?” passa a orientar a reflexão.",
        pensadores: [
            {
                id: "sofistas",
                nome: "Sofistas",
                datas: "séc. V a.C.",
                conteudo: "• a verdade se constrói coletivamente, a partir do discurso;\n• não existe verdade absoluta: a verdade surge do consenso;\n• professores da retórica e da gramática;\n• ausência de doutrina comum, pois cada indivíduo tem seu próprio ponto de vista"
            },
            {
                id: "socrates",
                nome: "Sócrates",
                datas: "470 a.C. - 399 a.C.",
                conteudo: "• tudo que “é” provém da verdade;\n• o conhecimento é fruto do encontro coerente entre a razão e a verdade;\n• ironia socrática: perguntas sucessivas, cuja respostas não interessam, para estimular o pensamento - sozinho, qualquer um chega à verdade;\n• “só sei que nada sei, conhece-te a ti mesmo”;\n• hermenêutica: uma boa organização do discurso resulta em verdade;\n• maiêutica socrática: o filósofo auxilia o encontro da verdade;\n• ao delegar seu conhecimento para outrem, você abdica da sua humanidade"
            },
            {
                id: "platao",
                nome: "Platão",
                datas: "427 a.C. - 347 a.C.",
                conteudo: "• discípulo de Sócrates;\n• a verdade é perfeita, absoluta, indefinida, plena;\n• a verdade como um Sol: reside, parada, no centro da realidade, iluminando as coisas com verdade pura (sumo bem);\n• alegoria da caverna: a sombra é a projeção, na realidade, de uma ideia (cópia da verdade);\n• quanto mais usa a razão mais humano se é;\n• alma e corpo se relacionam mas não são mutuamente determinantes;\n• a razão é consequência da localização da alma como contempladora da verdade;\n• para ter boa alma, deve-se ter um bom corpo (físico)"
            },
            {
                id: "aristoteles",
                nome: "Aristóteles",
                datas: "384 a.C. - 322 a.C.",
                conteudo: "• discípulo de Platão;\n• os sentidos informam se uma ação deve ser repetida (experiência);\n• conhecimento verdadeiro é a adequação da síntese dos sentidos à realidade;\n• o Ser é o que constitui a realidade;\n• substância é aquilo que define uma coisa como ela é;\n• tudo que É tem uma causa e é efeito de outra coisa (teoria da causalidade);\n• a causa primeira sempre É, não possuindo ato e potência (imóvel);\n• acidentes (material, formal, de finalidade, de eficiência/origem) individualizam as coisas;\n• a lógica permite, a partir da indução e da dedução, compreender o funcionamento da realidade sem necessariamente experienciar tudo;\n• falácia: argumento inválido\nex.: generalização apressada (“todos da sala votaram no Lula”), apelo ao povo (“meus amigos gostaram dessa matéria, então ela deve ser boa”), ad hominem (“você está errado porque é paulista”), falsa causa (“usei essa roupa e sofri um acidente, ou seja, a roupa foi a culpada”), apelo a autoridade (“se o diretor disse que não pode jogar baralho, então é verdade”), falsa dicotomia (“ou a gente compra um sorvete ou eu vou desmaiar”), petição de princípio (“dar grau de moto pode dar problema, logo, dar grau de moto é perigoso”), tu quoque (“você também roubou um brigadeiro”)"
            }
        ],
        relacoes: [
            ["socrates", "platao"],
            ["platao", "aristoteles"]
        ]
    },
    {
        id: "medieval",
        titulo: "Filosofia Medieval",
        periodo: "séculos V a XV d.C.",
        cor: "#EA580C",
        descricao: "A reflexão filosófica encontra a tradição cristã, inaugurando a tentativa de fazer a razão concordar com a fé. O centro do debate é a essência de Deus, a criação do mundo, a salvação da alma e os limites da razão humana frente à revelação divina.",
        pensadores: [
            {
                id: "agostinho",
                nome: "Santo Agostinho",
                datas: "354 - 430",
                conteudo: "• influenciado por Platão;\n• o que pertence ao divino está além da matéria;\n• doutrina do pecado original;\n• liberdade é equivalente à rejeição da necessidade que a matéria (corpo) emana;\n• não tem como se separar completamente de Deus, pois ele é o fundamento da realidade;\n• inferno: a alma encarando o limite do nada (afastamento de Deus)"
            },
            {
                id: "tomas-aquino",
                nome: "São Tomás de Aquino",
                datas: "1225 – 1274",
                conteudo: "• influenciado por Aristóteles;\n• a fé não é necessária para alcançar a salvação;\n• o propósito do ser humano está no conhecimento que Deus o dá para diferenciá-lo;\n• a realidade se estrutura no meio de dois argumentos: contingente e necessário;\n• Deus, enquanto racionalidade plena, grau supremo de perfeição, organiza toda a realidade, mantendo-a estruturada"
            }
        ],
        relacoes: []
    },
    {
        id: "moderna",
        titulo: "Filosofia Moderna",
        periodo: "séculos XVII a XIX d.C.",
        cor: "#9333EA",
        descricao: "O foco da filosofia desloca-se de Deus para o indivíduo racional (antropocentrismo). Com o nascimento da ciência moderna e do método, a questão passa a ser o alcance, as regras e os limites do conhecimento humano (epistemologia).",
        pensadores: [
            {
                id: "descartes",
                nome: "Descartes",
                datas: "1596 - 1650",
                conteudo: "• lógica e matemática são o fundamento da verdade, sustentando a realidade;\n• vigília: estado de estar acordado (algo é real pois não estou sonhando);\n• existir é a capacidade de captar a realidade (sum);\n• método cartesiano: forma de aplicar verdades quantificáveis em verdades abstratas"
            },
            {
                id: "kant",
                nome: "Kant",
                datas: "1724 - 1804",
                conteudo: "• a razão pura é suprema e independe do mundo externo;\n• razão como coletivo de juízos (fundamentos da capacidade de compreender);\n• juízos: a priori (é preciso antes do contato com a realidade); a posteriori (surge do contato); analítico (de análise lógica); sintético (conclui um novo conhecimento); de gosto interessado (manchados pela necessidade e vontade); de gosto desinteressado (vem do belo e sublime - estético);\n• imperativo categórico (único juízo à priori da razão prática): “age de tal modo que a máxima da tua ação possa se tornar lei universal”;\n• a liberdade, fundamento da felicidade, resulta da superação dos instintos, verdadeiras amarras da sociedade"
            },
            {
                id: "kierkegaard",
                nome: "Kierkegaard",
                datas: "1813 - 1855",
                conteudo: "• a existência partilha-se com todos, mas é algo de mim mesmo;\n• entre o “eu” e o “nada” há a liberdade, e isso causa vertigem ;\n• “ser” é responsabilidade da escolha;\n• estágios: estético (prazer fundamenta a existência); ético (existência pautada no bom agir, no propósito); religioso (contato com aquilo que não é você mas toca seu “eu”, transcendental)"
            },
            {
                id: "nietzsche",
                nome: "Nietzsche",
                datas: "1844 - 1900",
                conteudo: "• influenciado por Kant;\n• conhecido como “martelo da moral” por ser contra a estrutura;\n• valor é unidade de poder;\n• a humanidade se desloca do poder natural (poder acontecer) para o poder moral (permissão de fazer);\n• transvaloração: inversão de polaridade de valores;\n• moral do senhor vs. moral do escravo;\n• crítica à tradição cristã por seu culto à fraqueza;\n• “Deus está morto”: não existe juiz de moral, você é o responsável pelas suas ações"
            }
        ],
        relacoes: []
    },
    {
        id: "contemporanea",
        titulo: "Filosofia Contemporânea",
        periodo: "séculos XX e XXI",
        cor: "#DB2777",
        descricao: "A filosofia volta-se para a análise da existência concreta, da subjetividade e das estruturas sociais. A investigação foca na liberdade, no sentido de estar no mundo, nas relações singulares e nos mecanismos institucionais que exercem poder sobre os corpos, a cultura e a vida.",
        pensadores: [
            {
                id: "heidegger",
                nome: "Heidegger",
                datas: "1889 - 1976",
                conteudo: "• fenômeno é como a coisa aparece e é isso que acessamos, sem que seja preciso ser a coisa em si;\n• tudo que “é”, é de acordo com 6 modos de ser: existência, utensílio, presentidade, consistência, vida e verdade;\n• a existência não é previamente definida;\n• privilégio ontológico da existência: interage com todos os outros modos de ser;\n• a morte é a possibilidade mais própria de todo ser"
            },
            {
                id: "sartre",
                nome: "Sartre",
                datas: "1905 - 1980",
                conteudo: "• não existe nada além do que existe;\n• você sempre tem ao menos uma escolha;\n• a liberdade enquanto humanidade traz o peso da existência (escolhas próprias);\n• impessoal (deslocamento da existência, desresponsabilização de quem sou) vs. outros (barulho que se convida para as decisões que angustiam ser quem sou);\n• propriedade (quando sou de acordo com quem sou) vs. impropriedade (sou porque os outros são)"
            },
            {
                id: "simone-de-beauvoir",
                nome: "Simone de Beauvoir",
                datas: "1908 - 1986",
                conteudo: "• “não se nasce mulher, torna-se.”;\n• o feminino é um processo de adestramento;\n• mulher como “o Outro”: inessencial perante a soberania masculina;\n• figura feminina estereotipada para limitar autonomia e liberdade"
            },
            {
                id: "foucault",
                nome: "Foucault",
                datas: "1926 - 1984",
                conteudo: "• microfísica do poder: se não aparenta uma pessoa que está no topo, não se chega ao topo;\n• panoptismo: o costume de funcionar sob uma lógica de poder faz com que haja autovigilância;\n• o poder se capilariza em toda e qualquer relação;\n• o poder promove o saber que, por sua vez, legitima o controle social"
            },
            {
                id: "bell-hooks",
                nome: "Bell Hooks",
                datas: "1952 - 2021",
                conteudo: "• necessidade de cruzar raça, classe social e gênero;\n• produção cultural como ferramentas ativas de resistência política;\n• a experiência concreta de pessoas marginalizadas compõem a construção do conhecimento científico;\n• representatividade não garante reestruturação do poder"
            },
            {
                id: "judith-butler",
                nome: "Judith Butler",
                datas: "1956 - presente",
                conteudo: "• gênero não é atributo essencial, mas performance com base em normas sociais;\n• pessoas tendem a ser reconhecidas socialmente conforme se ajustam ou não às normas de gênero vigentes;\n• desconstrução do modelo normativo que vincula sexo biológico, identidade de gênero e desejo (matriz heterossexual);\n• certas vidas e corpos são socialmente expostos à violência"
            },
            {
                id: "achille-mbembe",
                nome: "Achille Mbembe",
                datas: "1957 d.C. – presente",
                conteudo: "• necropolítica: quem pode viver e quem deve morrer;\n• o soberano exerce seu poder criando “zonas de morte”;\n• “mortos-vivos”: pessoas vistas como dispensáveis em espaços marcados por violência e abandono estatal;\n• descolonização de estruturas de pensamento e política como forma de libertação"
            }
        ],
        relacoes: []
    }
];

const titulo = document.querySelector("#titulo");
const periodos = document.querySelector("#periodos");
const mapa = document.querySelector(".mapa");
const linhasMapa = document.querySelector("#linhas-mapa");
const listaPeriodos = document.querySelector("#lista-periodos");
const detalhesPeriodo = document.querySelector("#detalhes-periodo");
const descricaoDetalhesPeriodo = document.querySelector("#descricao-detalhes-periodo");
const conteudoRedePensadores = document.querySelector("#conteudo-rede-pensadores");
const linhasPensadores = document.querySelector("#linhas-pensadores");
const listaPensadores = document.querySelector("#lista-pensadores");

let periodoSelecionado = null;

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) {
        elemento.className = classe;
    }
    if (texto) {
        elemento.textContent = texto;
    }
    return elemento;
}

function renderizarPeriodos() {
    dadosPeriodos.forEach((periodo) => {
        const artigo = criarElemento("article", `periodo periodo-${periodo.id}`);
        artigo.dataset.periodo = periodo.id;
        artigo.style.setProperty("--periodo-cor", periodo.cor);

        const botao = criarElemento("button", "periodo-titulo");
        botao.type = "button";
        botao.dataset.periodo = periodo.id;
        botao.setAttribute("aria-expanded", "false");
        botao.setAttribute("aria-controls", "detalhes-periodo");
        botao.append(
            criarElemento("span", "periodo-nome", periodo.titulo),
            criarElemento("span", "periodo-data", periodo.periodo)
        );

        artigo.append(botao);
        listaPeriodos.append(artigo);

        botao.addEventListener("click", () => selecionarPeriodo(periodo.id));
    });
}

function renderizarPensadores(periodo) {
    listaPensadores.dataset.periodo = periodo.id;
    conteudoRedePensadores.dataset.periodo = periodo.id;
    listaPensadores.replaceChildren();
    linhasPensadores.replaceChildren();

    periodo.pensadores.forEach((pensador) => {
        const artigo = criarElemento("article", "pensador");
        artigo.id = `pensador-${pensador.id}`;
        artigo.dataset.pensador = pensador.id;

        const botao = criarElemento("button", "pensador-botao");
        botao.type = "button";
        botao.setAttribute("aria-expanded", "false");
        botao.setAttribute("aria-controls", `conteudo-${pensador.id}`);

        const nome = criarElemento("span", "pensador-nome", pensador.nome);
        const datas = criarElemento("span", "pensador-datas", pensador.datas);
        botao.append(nome, datas);

        const conteudo = criarElemento("div", "pensador-conteudo");
        conteudo.id = `conteudo-${pensador.id}`;
        conteudo.hidden = true;
        const textoConteudo = pensador.conteudo
            ? pensador.conteudo.replace(/;\s*/g, ";\n")
            : "Conteúdo ainda não adicionado.";
        conteudo.append(criarElemento(
            "p",
            "",
            textoConteudo
        ));

        artigo.append(botao, conteudo);
        listaPensadores.append(artigo);

        botao.addEventListener("click", () => {
            conteudo.hidden = !conteudo.hidden;
            botao.setAttribute("aria-expanded", String(!conteudo.hidden));
            requestAnimationFrame(desenharLinhasPensadores);
        });
    });

    requestAnimationFrame(desenharLinhasPensadores);
}

function selecionarPeriodo(periodoId) {
    const periodo = dadosPeriodos.find((item) => item.id === periodoId);

    periodoSelecionado = periodoId;
    mapa.classList.add("mapa--periodo-selecionado");
    document.querySelectorAll(".periodo").forEach((artigo) => {
        artigo.hidden = artigo.dataset.periodo !== periodoId;
    });
    document.querySelectorAll(".periodo-titulo").forEach((botao) => {
        botao.setAttribute("aria-expanded", String(botao.dataset.periodo === periodoId));
    });
    detalhesPeriodo.style.setProperty("--periodo-cor", periodo.cor);
    descricaoDetalhesPeriodo.textContent = periodo.descricao;
    renderizarPensadores(periodo);
    detalhesPeriodo.hidden = false;
    animarLinhasDuranteTransicao();
}

function voltarParaPeriodos() {
    periodoSelecionado = null;
    mapa.classList.remove("mapa--periodo-selecionado");
    detalhesPeriodo.hidden = true;
    document.querySelectorAll(".periodo").forEach((artigo) => {
        artigo.hidden = false;
    });
    document.querySelectorAll(".periodo-titulo").forEach((botao) => {
        botao.setAttribute("aria-expanded", "false");
    });
    linhasPensadores.replaceChildren();
    titulo.setAttribute("aria-expanded", "true");
    animarLinhasDuranteTransicao();
}

function animarLinhasDuranteTransicao() {
    const fimDaTransicao = performance.now() + 700;

    function atualizarLinhas() {
        desenharLinhasMapa();
        desenharLinhasPensadores();
        if (performance.now() < fimDaTransicao) {
            requestAnimationFrame(atualizarLinhas);
        }
    }

    requestAnimationFrame(atualizarLinhas);
}

function desenharLinhasMapa() {
    if (periodos.hidden) {
        linhasMapa.replaceChildren();
        return;
    }

    const mapaRect = mapa.getBoundingClientRect();
    const tituloRect = titulo.getBoundingClientRect();
    const inicioX = tituloRect.left - mapaRect.left + tituloRect.width / 2;
    const inicioY = tituloRect.top - mapaRect.top + tituloRect.height / 2;

    linhasMapa.setAttribute("viewBox", `0 0 ${mapaRect.width} ${mapaRect.height}`);
    linhasMapa.replaceChildren();

    if (periodoSelecionado) {
        const periodo = document.querySelector(`.periodo[data-periodo="${periodoSelecionado}"]`);
        const periodoRect = periodo.getBoundingClientRect();
        const fimX = periodoRect.left - mapaRect.left + periodoRect.width / 2;
        const fimY = periodoRect.top - mapaRect.top;
        const cor = getComputedStyle(periodo).getPropertyValue("--periodo-cor").trim();
        const linha = document.createElementNS("http://www.w3.org/2000/svg", "polyline");

        linha.setAttribute("points", `${inicioX},${inicioY} ${fimX},${fimY}`);
        linha.setAttribute("stroke", cor);
        linhasMapa.append(linha);
        return;
    }

    document.querySelectorAll(".periodo-titulo").forEach((botao) => {
        const botaoRect = botao.getBoundingClientRect();
        const fimX = botaoRect.left - mapaRect.left + botaoRect.width / 2;
        const fimY = botaoRect.top - mapaRect.top + botaoRect.height / 2;
        const periodo = botao.closest(".periodo");
        const cor = getComputedStyle(periodo).getPropertyValue("--periodo-cor").trim();
        const linha = document.createElementNS("http://www.w3.org/2000/svg", "polyline");

        linha.setAttribute("points", `${inicioX},${inicioY} ${fimX},${inicioY} ${fimX},${fimY}`);
        linha.setAttribute("stroke", cor);
        linhasMapa.append(linha);
    });
}

function desenharLinhasPensadores() {
    if (detalhesPeriodo.hidden || !periodoSelecionado) {
        linhasPensadores.replaceChildren();
        return;
    }

    const periodo = dadosPeriodos.find((item) => item.id === periodoSelecionado);
    const redeRect = conteudoRedePensadores.getBoundingClientRect();

    linhasPensadores.setAttribute("viewBox", `0 0 ${redeRect.width} ${redeRect.height}`);
    linhasPensadores.replaceChildren();

    periodo.relacoes.forEach(([origemId, destinoId]) => {
        const origem = document.querySelector(`#pensador-${origemId}`);
        const destino = document.querySelector(`#pensador-${destinoId}`);
        if (!origem || !destino) {
            return;
        }

        const origemRect = origem.getBoundingClientRect();
        const destinoRect = destino.getBoundingClientRect();
        const origemX = origemRect.left - redeRect.left + origemRect.width / 2;
        const origemY = origemRect.top - redeRect.top + origemRect.height / 2;
        const destinoX = destinoRect.left - redeRect.left + destinoRect.width / 2;
        const destinoY = destinoRect.top - redeRect.top + destinoRect.height / 2;
        const linha = document.createElementNS("http://www.w3.org/2000/svg", "polyline");

        if (Math.abs(destinoX - origemX) >= Math.abs(destinoY - origemY)) {
            const origemBordaX = origemRect.left - redeRect.left +
                (destinoX > origemX ? origemRect.width : 0);
            const destinoBordaX = destinoRect.left - redeRect.left +
                (destinoX > origemX ? 0 : destinoRect.width);
            const meioX = origemBordaX + (destinoBordaX - origemBordaX) / 2;
            linha.setAttribute(
                "points",
                `${origemBordaX},${origemY} ${meioX},${origemY} ${meioX},${destinoY} ${destinoBordaX},${destinoY}`
            );
        } else {
            const origemBordaY = origemRect.top - redeRect.top +
                (destinoY > origemY ? origemRect.height : 0);
            const destinoBordaY = destinoRect.top - redeRect.top +
                (destinoY > origemY ? 0 : destinoRect.height);
            const meioY = origemBordaY + (destinoBordaY - origemBordaY) / 2;
            linha.setAttribute(
                "points",
                `${origemX},${origemBordaY} ${origemX},${meioY} ${destinoX},${meioY} ${destinoX},${destinoBordaY}`
            );
        }
        linhasPensadores.append(linha);
    });
}

renderizarPeriodos();

titulo.addEventListener("click", () => {
    if (periodoSelecionado) {
        voltarParaPeriodos();
        return;
    }

    const estaAberto = !periodos.hidden;

    periodos.hidden = estaAberto;
    titulo.setAttribute("aria-expanded", String(!estaAberto));
    requestAnimationFrame(desenharLinhasMapa);
});

document.querySelector("#minimizar-periodo").addEventListener("click", voltarParaPeriodos);

window.addEventListener("resize", () => {
    desenharLinhasMapa();
    desenharLinhasPensadores();
});

window.addEventListener("scroll", desenharLinhasMapa, { passive: true });
