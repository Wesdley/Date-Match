const btnclick = document.querySelectorAll('.btn');
const som3 = new Audio('audio/click.mp3');

btnclick.forEach(function (btn) {
    btn.addEventListener('click', function () {
        som3.currentTime = 0;
        som3.play();
    });
});