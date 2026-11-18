const titulo = document.querySelector("#titulo");
const periodos = document.querySelector("#periodos");

titulo.addEventListener("click", () => {
    const estaAberto = !periodos.hidden;

    periodos.hidden = estaAberto;
    titulo.setAttribute("aria-expanded", String(!estaAberto));
});

const botoesPeriodo = document.querySelectorAll(".periodo-titulo");

botoesPeriodo.forEach((botao) => {
    botao.addEventListener("click", () => {
        const conteudo = document.querySelector(`#${botao.getAttribute("aria-controls")}`);
        const estaAberto = !conteudo.hidden;

        conteudo.hidden = estaAberto;
        botao.setAttribute("aria-expanded", String(!estaAberto));
    });
});