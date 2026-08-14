document.addEventListener('DOMContentLoaded', () => {
    const btnCurtir = document.getElementById('btnCurtir');
    const numCurtidas = document.getElementById('numCurtidas');
    const iconeHeart = btnCurtir.querySelector('i');
    const btnText = btnCurtir.querySelector('.btn-text');

    let curtido = false;
    let contador = 0;

    btnCurtir.addEventListener('click', () => {
        curtido = !curtido;

        if (curtido) {
            contador++;
            btnCurtir.classList.add('curtido');
            iconeHeart.classList.remove('fa-regular');
            iconeHeart.classList.add('fa-solid');
            btnText.textContent = 'Curtido';
        } else {
            contador--;
            btnCurtir.classList.remove('curtido');
            iconeHeart.classList.remove('fa-solid');
            iconeHeart.classList.add('fa-regular');
            btnText.textContent = 'Curtir';
        }

        numCurtidas.textContent = contador;
    });
});