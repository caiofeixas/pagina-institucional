const perguntas = document.querySelectorAll(".pergunta-faq");

perguntas.forEach((pergunta) => {
    pergunta.addEventListener("click", () => {
        const itemAtual = pergunta.parentElement;
        const estaAberto = itemAtual.classList.contains("ativo");

        document.querySelectorAll(".item-faq").forEach((item) => {
            item.classList.remove("ativo");

            const botao = item.querySelector(".pergunta-faq");
            botao.setAttribute("aria-expanded", "false");
        });

        if (!estaAberto) {
            itemAtual.classList.add("ativo");
            pergunta.setAttribute("aria-expanded", "true");
        }
    });
});

const slides = document.querySelectorAll(".slide");
const indicadores = document.querySelectorAll(".indicador");

const botaoAnterior = document.querySelector(".seta-anterior");
const botaoProximo = document.querySelector(".seta-proxima");
const carrossel = document.querySelector(".carrossel");

let slideAtual = 0;
let intervaloCarrossel;

function mostrarSlide(indice) {
    slides.forEach((slide) => {
        slide.classList.remove("ativo");
    });

    indicadores.forEach((indicador) => {
        indicador.classList.remove("ativo");
    });

    slideAtual = indice;

    if (slideAtual >= slides.length) {
        slideAtual = 0;
    }

    if (slideAtual < 0) {
        slideAtual = slides.length - 1;
    }

    slides[slideAtual].classList.add("ativo");
    indicadores[slideAtual].classList.add("ativo");
}

function proximoSlide() {
    mostrarSlide(slideAtual + 1);
}

function slideAnterior() {
    mostrarSlide(slideAtual - 1);
}

function iniciarCarrossel() {
    pararCarrossel();

    intervaloCarrossel = setInterval(() => {
        proximoSlide();
    }, 5000);
}

function pararCarrossel() {
    clearInterval(intervaloCarrossel);
}

botaoProximo.addEventListener("click", () => {
    proximoSlide();
    iniciarCarrossel();
});

botaoAnterior.addEventListener("click", () => {
    slideAnterior();
    iniciarCarrossel();
});

indicadores.forEach((indicador) => {
    indicador.addEventListener("click", () => {
        const indice = Number(indicador.dataset.slide);

        mostrarSlide(indice);
        iniciarCarrossel();
    });
});

carrossel.addEventListener("mouseenter", pararCarrossel);
carrossel.addEventListener("mouseleave", iniciarCarrossel);

mostrarSlide(slideAtual);
iniciarCarrossel();