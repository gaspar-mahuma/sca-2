console.log ("Script loaded successfully!");

const menusSuspensos = document.querySelectorAll(
    'nav details.menu-sobre, nav details.menu-servicos'
);

function fecharOutrosMenus(menuAtual) {
    menusSuspensos.forEach((menu) => {
        if (menu !== menuAtual) {
            menu.open = false;
        }
    });
}

menusSuspensos.forEach((menu) => {
    menu.addEventListener('mouseenter', () => {
        fecharOutrosMenus(menu);
        menu.open = true;
    });

    menu.addEventListener('mouseleave', () => {
        menu.open = false;
    });

    menu.addEventListener('toggle', () => {
        if (menu.open) {
            fecharOutrosMenus(menu);
        }
    });
});

const slides = document.querySelectorAll('.slide');
console.log(slides.length);

let indiceAtual = 0;

mostrarSlide(indiceAtual);

function mostrarSlide(index) {
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
}

function avancarSlide() {
    indiceAtual = (indiceAtual + 1) % slides.length;
    mostrarSlide(indiceAtual);
}

const botaoProximo = document.querySelector('#proximo-slide');
botaoProximo.addEventListener('click', avancarSlide);

const botaoAnterior = document.querySelector('#anterior-slide');
botaoAnterior.addEventListener('click', () => {
    indiceAtual = (indiceAtual - 1 + slides.length) % slides.length;
    mostrarSlide(indiceAtual);
});

setInterval(avancarSlide, 5000);

