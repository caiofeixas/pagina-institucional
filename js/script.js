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