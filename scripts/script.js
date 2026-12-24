// Efeitos visuais das três páginas.
// O visual de cada efeito fica no fim do styles.css, em "Efeitos visuais".

const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// 1. Elementos surgem quando entram na tela
function ativarRevelacao() {
    if (!('IntersectionObserver' in window)) return;

    const elementos = document.querySelectorAll(`
        .apresentacao__conteudo > *,
        .retrato,
        .curriculo__intro > *,
        .curriculo__ilustracao,
        .secao__titulo,
        .cartao,
        .competencias__item,
        .linha-do-tempo__item,
        .objetivos__item,
        .frase
    `);

    let respondeu = false;

    const observador = new IntersectionObserver((entradas) => {
        respondeu = true;
        entradas
            .filter((entrada) => entrada.isIntersecting)
            .forEach(({ target }, ordem) => {
                // Pequeno atraso para surgirem um depois do outro
                target.style.animationDelay = `${Math.min(ordem * 60, 600)}ms`;
                target.classList.add('revelar--visivel');
                observador.unobserve(target);
            });
    }, { threshold: 0.1 });

    elementos.forEach((elemento) => {
        elemento.classList.add('revelar');
        observador.observe(elemento);
    });

    // Segurança: se o navegador não avisar nada, mostra tudo
    setTimeout(() => {
        if (respondeu) return;
        observador.disconnect();
        elementos.forEach((elemento) => elemento.classList.remove('revelar'));
    }, 2000);
}

// 2. Luz laranja que segue o mouse nos cartões
function ativarLuzNosCartoes() {
    document.querySelectorAll('.cartao').forEach((cartao) => {
        cartao.addEventListener('pointermove', (evento) => {
            const area = cartao.getBoundingClientRect();
            cartao.style.setProperty('--luz-x', `${evento.clientX - area.left}px`);
            cartao.style.setProperty('--luz-y', `${evento.clientY - area.top}px`);
        });
    });
}

// 3. Foto da Home inclina e as formas do fundo se movem com o mouse
function ativarInclinacaoDaFoto() {
    const retrato = document.querySelector('.retrato');
    if (!retrato) return;

    retrato.addEventListener('pointermove', (evento) => {
        const area = retrato.getBoundingClientRect();
        // De -0.5 (esquerda/topo) a 0.5 (direita/base)
        const x = (evento.clientX - area.left) / area.width - 0.5;
        const y = (evento.clientY - area.top) / area.height - 0.5;
        retrato.style.setProperty('--mouse-x', x.toFixed(3));
        retrato.style.setProperty('--mouse-y', y.toFixed(3));
    });

    retrato.addEventListener('pointerleave', () => {
        retrato.style.removeProperty('--mouse-x');
        retrato.style.removeProperty('--mouse-y');
    });
}

if (!semAnimacao) {
    ativarRevelacao();

    if (temMouse) {
        ativarLuzNosCartoes();
        ativarInclinacaoDaFoto();
    }
}
