const titulo = document.querySelector("#titulo");
const periodos = document.querySelector("#periodos");
const mapa = document.querySelector(".mapa");
const linhasMapa = document.querySelector("#linhas-mapa");

function desenharLinhas() {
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

    document.querySelectorAll(".periodo-titulo").forEach((botao) => {
        const botaoRect = botao.getBoundingClientRect();
        const fimX = botaoRect.left - mapaRect.left + botaoRect.width / 2;
        const fimY = botaoRect.top - mapaRect.top + botaoRect.height / 2;
        const periodo = botao.closest(".periodo");
        const cor = getComputedStyle(periodo).getPropertyValue("--periodo-cor").trim();
        const pontoDeCurvaX = fimX;
        const linha = document.createElementNS("http://www.w3.org/2000/svg", "polyline");

        linha.setAttribute(
            "points",
            `${inicioX},${inicioY} ${pontoDeCurvaX},${inicioY} ${fimX},${fimY}`
        );
        linha.setAttribute("stroke", cor);
        linhasMapa.append(linha);
    });

    document.querySelectorAll(".conteudo-mesmo:not([hidden])").forEach((conteudo) => {
        const periodo = document.querySelector(`.periodo[data-periodo="${conteudo.dataset.periodo}"]`);
        if (!periodo) {
            return;
        }

        const periodoRect = periodo.getBoundingClientRect();
        const conteudoRect = conteudo.getBoundingClientRect();
        const periodoCor = getComputedStyle(periodo).getPropertyValue("--periodo-cor").trim();
        const origemX = periodoRect.left - mapaRect.left;
        const origemY = periodoRect.top - mapaRect.top + periodoRect.height / 2;
        const destinoX = conteudoRect.right - mapaRect.left;
        const destinoY = conteudoRect.top - mapaRect.top + conteudoRect.height / 2;
        const degrauX = origemX - (origemX - destinoX) / 2;
        const linha = document.createElementNS("http://www.w3.org/2000/svg", "polyline");

        linha.setAttribute(
            "points",
            `${origemX},${origemY} ${degrauX},${origemY} ${degrauX},${destinoY} ${destinoX},${destinoY}`
        );
        linha.setAttribute("stroke", periodoCor);
        linhasMapa.append(linha);
    });
}

titulo.addEventListener("click", () => {
    const estaAberto = !periodos.hidden;

    periodos.hidden = estaAberto;
    titulo.setAttribute("aria-expanded", String(!estaAberto));
    requestAnimationFrame(desenharLinhas);
});

const botoesPeriodo = document.querySelectorAll(".periodo-titulo");

botoesPeriodo.forEach((botao) => {
    botao.addEventListener("click", () => {
        const conteudo = document.querySelector(`#${botao.getAttribute("aria-controls")}`);
        const estaAberto = !conteudo.hidden;

        conteudo.hidden = estaAberto;
        botao.setAttribute("aria-expanded", String(!estaAberto));
        requestAnimationFrame(desenharLinhas);
    });
});

window.addEventListener("resize", desenharLinhas);

document.querySelectorAll(".abrir-completo").forEach((botao) => {
    botao.addEventListener("click", () => {
        const periodoChave = botao.dataset.periodo;
        const conteudos = Array.from(
            document.querySelectorAll(`.conteudo-mesmo[data-periodo="${periodoChave}"]`)
        );
        const estaAberto = conteudos.some((conteudo) => !conteudo.hidden);

        document.querySelectorAll(".conteudo-mesmo").forEach((item) => {
            item.hidden = true;
        });
        document.querySelectorAll(".abrir-completo").forEach((item) => {
            item.setAttribute("aria-expanded", "false");
            item.textContent = "+";
        });

        if (!estaAberto) {
            const periodo = botao.closest(".periodo");
            const periodoCor = getComputedStyle(periodo).getPropertyValue("--periodo-cor").trim();
            conteudos.forEach((conteudo) => {
                conteudo.hidden = false;
                conteudo.style.width = "320px";
                conteudo.style.borderWidth = "2px";
                conteudo.style.borderStyle = "solid";
                conteudo.style.borderColor = periodoCor;
                conteudo.style.boxShadow = "none";
            });

            const periodoRect = periodo.getBoundingClientRect();
            const mapaRect = mapa.getBoundingClientRect();
            const largura = 320;
            const espaco = 5;
            const esquerda = Math.max(
                20,
                periodoRect.left - mapaRect.left - largura - 40
            );

            conteudos.forEach((conteudo, indice) => {
                const altura = conteudo.getBoundingClientRect().height;
                const topo = periodoRect.top - mapaRect.top +
                    indice * (altura + espaco);

                periodos.append(conteudo);
                conteudo.dataset.periodo = periodoChave;
                conteudo.style.borderColor =
                    getComputedStyle(periodo).getPropertyValue("--periodo-cor").trim();
                const deslocamentoEsquerda = indice === 1 ? 80 : 0;
                conteudo.style.left = `${Math.max(20, esquerda - deslocamentoEsquerda)}px`;
                conteudo.style.top = `${topo}px`;
            });
            botao.setAttribute("aria-expanded", "true");
            botao.textContent = "−";
        }

        requestAnimationFrame(desenharLinhas);
    });
});