/* ==========================================================================
 *  animacoes.js
 *  - Revela cards, títulos e caixas quando entram na tela (rolagem).
 *  - Deixa o cabeçalho com sombra e logo menor depois que a página rola.
 *  O CSS só esconde os elementos se este script rodar (classe .js no <html>).
 * ========================================================================== */

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
    // Mesma lista usada no style.css
    var seletor = ".card, .cardProduto, .atalho, .caixaResumo, section:not(.hero) > h2, .headline, #contato > p, #contato > a";
    var elementos = document.querySelectorAll(seletor);

    // Atraso em cascata para itens que estão lado a lado (cards da mesma grade)
    elementos.forEach(function (el) {
        var irmaos = Array.prototype.filter.call(el.parentElement.children, function (filho) {
            return filho.matches(seletor);
        });
        var posicao = irmaos.indexOf(el);
        el.style.setProperty("--atraso", (posicao % 4) * 0.12 + "s");
    });

    if ("IntersectionObserver" in window) {
        var observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        elementos.forEach(function (el) {
            observador.observe(el);
        });
    } else {
        elementos.forEach(function (el) {
            el.classList.add("visivel");
        });
    }

    // Cabeçalho muda depois que a página rola um pouco
    var cabecalho = document.querySelector("header");
    if (cabecalho) {
        var verificar = function () {
            cabecalho.classList.toggle("rolou", window.scrollY > 20);
        };
        window.addEventListener("scroll", verificar, { passive: true });
        verificar();
    }

    // Barra do usuário com destaque: a pílula desliza até o link
    // sob o mouse (ou com foco do teclado) e volta para a página atual.
    var barra = document.querySelector(".barraUsuario");
    var pilula = barra ? barra.querySelector(".pilula") : null;
    if (barra && pilula) {
        var ativo = barra.querySelector("a.ativo");

        var moverPara = function (link) {
            if (!link || link.offsetWidth === 0) {      // menu fechado ou sem link ativo
                pilula.style.opacity = "0";
                return;
            }
            pilula.style.opacity = "1";
            pilula.style.width = link.offsetWidth + "px";
            pilula.style.height = link.offsetHeight + "px";
            pilula.style.transform = "translate(" + link.offsetLeft + "px, " + link.offsetTop + "px)";
        };

        barra.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("mouseenter", function () { moverPara(link); });
            link.addEventListener("focus", function () { moverPara(link); });
        });
        barra.addEventListener("mouseleave", function () { moverPara(ativo); });
        barra.addEventListener("focusout", function (e) {
            if (!barra.contains(e.relatedTarget)) {
                moverPara(ativo);
            }
        });

        // Abrir, fechar (clique fora / Esc) e as setas do teclado são do Dropdown
        // do Bootstrap. Aqui só reposicionamos a pílula quando a lista abre
        // (evento "shown.bs.dropdown", disparado no botão ☰ Menu).
        var botaoMenu = document.getElementById("menuUsuario");
        if (botaoMenu) {
            botaoMenu.addEventListener("shown.bs.dropdown", function () {
                pilula.classList.add("semTransicao");
                moverPara(ativo);
                requestAnimationFrame(function () { pilula.classList.remove("semTransicao"); });
            });
        }
        window.addEventListener("resize", function () { moverPara(ativo); });

        // Primeira posição sem animação (não "voa" do canto ao carregar)
        pilula.classList.add("semTransicao");
        moverPara(ativo);
        requestAnimationFrame(function () { pilula.classList.remove("semTransicao"); });
    }
});
