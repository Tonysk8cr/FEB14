const btnYes = document.getElementById('btnSi');
const btnNo = document.getElementById('btnNo');
const container = document.querySelector('.YesOrNo');
const audio = document.getElementById('audio');
const h1 = document.getElementById('titulo');   

container.addEventListener('mousemove', (e) => {
    const rect = btnNo.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    const btnX = rect.left - containerRect.left;
    const btnY = rect.top - containerRect.top;

    const mouseX = e.clientX - containerRect.left;
    const mouseY = e.clientY - containerRect.top;

    const distanciaX = btnX - mouseX;
    const distanciaY = btnY - mouseY;
    const distancia = Math.sqrt(distanciaX**2 + distanciaY**2);

    if(distancia < 150 && !btnNo.classList.contains('desaparecer')) {
        const maxX = container.clientWidth - btnNo.offsetWidth;
        const maxY = container.clientHeight - btnNo.offsetHeight;

        btnNo.style.position = 'relative';

        // Primer brinco
        btnNo.style.left = `${Math.random() * maxX}px`;
        btnNo.style.top = `${Math.random() * maxY}px`;

        // Segundo brinco con delay
        setTimeout(() => {
            btnNo.style.left = `${Math.random() * maxX}px`;
            btnNo.style.top = `${Math.random() * maxY}px`;
        }, 200);

        // Desaparece después de un tiempo
        setTimeout(() => {
            btnNo.style.transition = 'opacity 0.5s';
            btnNo.style.opacity = '0';
            btnNo.classList.add('desaparecer');
        }, 500);
    }
});

btnNo.addEventListener('click', () => {
    btnNo.style.transition = 'opacity 0.5s';
    btnNo.style.opacity = '0';
});

btnYes.addEventListener('click', () => {
    audio.play();
    alert('¡Gracias por decir que sí! Te amo mucho ❤️');
    btnYes.style.transition = 'opacity 0.5s';
    btnYes.style.opacity = '0';
    h1.textContent = '¡Eres la mejor novia del mundo!';
});