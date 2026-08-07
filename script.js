let curtido = false;
let totalCurtidas = 0;

const btnCurtir = document.getElementById('btnCurtir');
const numCurtidas = document.getElementById('numCurtidas');
const icone = btnCurtir.querySelector('i');

btnCurtir.addEventListener('click', () => {
    curtido = !curtido;

    if (curtido) {
        totalCurtidas++;
        btnCurtir.classList.add('curtido');
        icone.className = 'fa-solid fa-heart';
    } else {
        totalCurtidas--;
        btnCurtir.classList.remove('curtido');
        icone.className = 'fa-regular fa-heart';
    }

    numCurtidas.textContent = totalCurtidas;
});