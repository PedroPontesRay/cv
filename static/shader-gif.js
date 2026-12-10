// Shader cards: troca a imagem estática por um GIF (mesma resolução) enquanto
// o mouse está em cima do card. Em telas de toque (sem hover), o GIF toca
// enquanto o card está no centro da tela.
//
// Uso: <img src="imagem.webp" data-gif="animacao.gif">
// Se o GIF não existir ou falhar ao carregar, a imagem estática continua.
(function () {
    const imgs = document.querySelectorAll('.shader-card img[data-gif]');
    if (!imgs.length) return;

    function play(img) {
        if (img.dataset.gifState === 'broken') return;
        img.dataset.wantGif = '1';
        if (img.dataset.gifState === 'ready') {
            // Reatribuir o src faz o GIF recomeçar do primeiro quadro
            img.src = img.dataset.gif;
            return;
        }
        if (img.dataset.gifState === 'loading') return;
        img.dataset.gifState = 'loading';
        img.dataset.still = img.getAttribute('src');
        const pre = new Image();
        pre.onload = () => {
            img.dataset.gifState = 'ready';
            // Só troca se o mouse ainda estiver em cima quando terminar de carregar
            if (img.dataset.wantGif === '1') img.src = img.dataset.gif;
        };
        pre.onerror = () => { img.dataset.gifState = 'broken'; };
        pre.src = img.dataset.gif;
    }

    function stop(img) {
        img.dataset.wantGif = '';
        if (img.dataset.still && img.getAttribute('src') !== img.dataset.still) {
            img.src = img.dataset.still;
        }
    }

    const touch = window.matchMedia('(hover: none)').matches;

    if (touch) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => (e.isIntersecting ? play : stop)(e.target));
        }, { rootMargin: '-35% 0px -35% 0px' });
        imgs.forEach(img => io.observe(img));
    } else {
        imgs.forEach(img => {
            const card = img.closest('.shader-card');
            card.addEventListener('mouseenter', () => play(img));
            card.addEventListener('mouseleave', () => stop(img));
        });
    }
})();
