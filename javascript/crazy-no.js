const btnNao = document.querySelector('#btn-nao');
const som = new Audio('audio/sad-meow-song.mp3');
const som2 = new Audio('audio/eu-nao-acredito-nao-charlene.mp3');
let contador = 0;

btnNao.addEventListener('click', function () {
    // para acionar o som
    contador++;

    // pegamos o tamanho da div para não sair da tela
    const maxX = window.innerWidth - btnNao.offsetWidth;
    const maxY = window.innerHeight - btnNao.offsetHeight;
    
    // utilizamos o Math para colocarmos um random na posição
    const novaX = Math.random() * maxX;
    const novaY = Math.random() * maxY;

    // aplicamos os parametros do btn no css
    btnNao.style.position = 'fixed';
    btnNao.style.left = `${novaX}px`;
    btnNao.style.top = `${novaY}px`;

    if (contador === 1) {
        som.currentTime = 0;
        som.play();
    } else if (contador === 3) {
        som.pause();
        som2.play();
        contador = 0;
    }
});
