// Carrossel das imagens/vídeos dos projetos.
// Marcação: <div class="carousel" data-carousel><div class="carousel-track">
//   <div class="carousel-slide"><img|video ...></div>
//   <div class="carousel-slide" data-youtube="ID_DO_VIDEO"></div>
// </div></div>
// O script cria as setas e as bolinhas; com um slide só, elas não aparecem.

(function () {
    const SWIPE_MIN = 40; // px arrastados para trocar de slide

    // Aceita o ID ou qualquer link do YouTube:
    // youtu.be/ID, youtube.com/watch?v=ID, /shorts/ID, /embed/ID
    function youtubeId(value) {
        const v = value.trim();
        const m = v.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
        return m ? m[1] : v;
    }

    // Carrega o player já tocando. Começa mudo (mute=1) porque os navegadores
    // só deixam vídeo tocar sozinho sem som; o som liga no próprio player.
    function playYouTube(slide) {
        if (slide.querySelector('iframe')) return;
        const id = youtubeId(slide.dataset.youtube);
        slide.innerHTML =
            '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
            '?autoplay=1&mute=1&rel=0&playsinline=1&loop=1&playlist=' + id + '" ' +
            'title="Vídeo do projeto" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    }

    function setupYouTube(slide) {
        const id = youtubeId(slide.dataset.youtube);
        // Mostra só a miniatura; o player (pesado) só carrega quando o slide fica ativo
        slide.innerHTML =
            '<button type="button" class="carousel-yt" aria-label="Reproduzir vídeo">' +
            '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" loading="lazy" alt="">' +
            '<span class="carousel-play" aria-hidden="true"></span></button>';
        slide.querySelector('button').addEventListener('click', () => playYouTube(slide));
    }

    function initCarousel(root) {
        const track = root.querySelector('.carousel-track');
        const slides = Array.from(track.children);
        slides.filter(s => s.dataset.youtube).forEach(setupYouTube);

        if (slides.length < 2) {
            root.classList.add('carousel-single');
            return;
        }

        let index = 0;

        const prev = document.createElement('button');
        prev.type = 'button';
        prev.className = 'carousel-btn carousel-prev';
        prev.setAttribute('aria-label', 'Anterior');
        prev.innerHTML = '&#8249;';

        const next = document.createElement('button');
        next.type = 'button';
        next.className = 'carousel-btn carousel-next';
        next.setAttribute('aria-label', 'Próximo');
        next.innerHTML = '&#8250;';

        const dots = document.createElement('div');
        dots.className = 'carousel-dots';
        const dotButtons = slides.map((_, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', 'Slide ' + (i + 1));
            dot.addEventListener('click', () => goManual(i));
            dots.appendChild(dot);
            return dot;
        });

        root.append(prev, next, dots);

        // autoplay = false só na montagem inicial (para não carregar players fora da tela)
        function goTo(i, autoplay = true) {
            index = (i + slides.length) % slides.length;
            track.style.transform = 'translateX(' + (-index * 100) + '%)';
            // Usado pelo CSS (ex.: esconder a faixa de título quando um vídeo está ativo)
            root.dataset.index = index;
            dotButtons.forEach((d, n) => d.setAttribute('aria-current', n === index ? 'true' : 'false'));

            slides.forEach((slide, n) => {
                const active = n === index;
                slide.setAttribute('aria-hidden', active ? 'false' : 'true');

                // Vídeo local: toca (mudo) só no slide ativo
                const video = slide.querySelector('video');
                if (video) {
                    if (active) video.play().catch(() => {});
                    else video.pause();
                }

                // YouTube: toca sozinho ao entrar no slide; ao sair, volta para a miniatura (para o vídeo)
                if (slide.dataset.youtube) {
                    if (active && autoplay) playYouTube(slide);
                    else if (!active && slide.querySelector('iframe')) setupYouTube(slide);
                }
            });
        }

        // ---- Passagem automática com o mouse em cima do card ----
        // Imagens ficam 3s; vídeos ficam mais tempo para dar para ver um trecho.
        // Qualquer navegação manual (setas, bolinhas, teclado, arraste) assume o controle.
        const IMAGE_MS = 3000;
        const VIDEO_MS = 6000;
        const hoverArea = root.closest('.project-card') || root;
        let autoTimer = null;
        let autoRunning = false;
        let manual = false;

        function isVideoSlide(slide) {
            return !!(slide.dataset.youtube || slide.querySelector('video'));
        }

        function scheduleAuto() {
            clearTimeout(autoTimer);
            if (!autoRunning) return;
            autoTimer = setTimeout(() => {
                goTo(index + 1);
                scheduleAuto();
            }, isVideoSlide(slides[index]) ? VIDEO_MS : IMAGE_MS);
        }

        function stopAuto() {
            autoRunning = false;
            clearTimeout(autoTimer);
        }

        function goManual(i) {
            manual = true;
            stopAuto();
            goTo(i);
        }

        if (window.matchMedia('(hover: hover)').matches) {
            hoverArea.addEventListener('mouseenter', () => {
                if (manual) return;
                autoRunning = true;
                goTo(index + 1); // já passa para o próximo ao entrar
                scheduleAuto();
            });
            hoverArea.addEventListener('mouseleave', () => {
                const wasAuto = autoRunning;
                stopAuto();
                // Se foi a passagem automática, volta para a capa (e para os vídeos)
                if (wasAuto && index !== 0) goTo(0, false);
                manual = false;
            });
        }

        prev.addEventListener('click', () => goManual(index - 1));
        next.addEventListener('click', () => goManual(index + 1));

        root.addEventListener('keydown', e => {
            if (e.key === 'ArrowLeft') goManual(index - 1);
            if (e.key === 'ArrowRight') goManual(index + 1);
        });

        // Arrastar / swipe
        let startX = null;
        track.addEventListener('pointerdown', e => { startX = e.clientX; });
        track.addEventListener('pointerup', e => {
            if (startX === null) return;
            const dx = e.clientX - startX;
            startX = null;
            if (Math.abs(dx) >= SWIPE_MIN) goManual(index + (dx < 0 ? 1 : -1));
        });
        track.addEventListener('pointercancel', () => { startX = null; });
        // Evita o "arrastar imagem" nativo do navegador
        track.addEventListener('dragstart', e => e.preventDefault());

        goTo(0, false);
    }

    document.querySelectorAll('[data-carousel]').forEach(initCarousel);
})();
