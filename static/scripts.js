
// Seleciona o botão de alternância
const themeToggle = document.getElementById('theme-toggle');
const profilePic = document.getElementById('profile-pic');

// Verifica se há uma preferência salva no localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
} else {
    // Se não houver preferência salva, define o tema escuro como padrão
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
}

const imagesProfile = {
    dark: "Images/PFP-night.webp", 
    light: "Images/PFP-day.webp"
}

function updateProfilePic(theme) {
    console.log(theme)
    if (profilePic) {
        profilePic.src = imagesProfile[theme];
    }
}

// Usa o tema já aplicado (savedTheme é null na primeira visita)
updateProfilePic(document.documentElement.getAttribute('data-theme'));

// Configura o ícone do botão de alternância com base no tema atual
if (document.documentElement.getAttribute('data-theme') === 'dark') {
    themeToggle.innerHTML = '<i class="fa-solid fa-sun" style="color: #ffffff;"></i>';
} else {
    themeToggle.innerHTML = '<i class="fa-solid fa-moon" style="color: #ffffff;"></i>';
}

// Função para alternar entre os temas
function applyTheme(newTheme) {

    // Atualiza o atributo no HTML
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Salva a escolha
    localStorage.setItem('theme', newTheme);
    
    // Troca a imagem de perfil
    updateProfilePic(newTheme);
    
    // Troca o ícone do botão
    themeToggle.innerHTML = newTheme === 'dark'
        ? '<i class="fa-solid fa-sun" style="color: #ffffff;"></i>'
        : '<i class="fa-solid fa-moon" style="color: #ffffff;"></i>';
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    // Transição suave entre os temas: a página inteira faz um crossfade
    // (inclusive imagens de fundo, que não dá para animar só com CSS).
    if (document.startViewTransition) {
        document.startViewTransition(() => applyTheme(newTheme));
        return;
    }

    // Navegadores sem View Transitions: anima só cores, fundos e bordas
    const root = document.documentElement;
    root.classList.add('theme-transition');
    applyTheme(newTheme);
    clearTimeout(root._themeTimer);
    root._themeTimer = setTimeout(() => root.classList.remove('theme-transition'), 700);
});

// Rolagem suave para as seções
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animação ao rolar a página
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    animateElements.forEach(element => {
        // As faixas de estrelas (altas demais para ficarem 50% visíveis) e os
        // elementos de estrela usam o observer abaixo, que dispara no meio da tela
        if (!element.matches('.stars-band, .star')) observer.observe(element);
    });

    // Faixas e elementos de estrela: aparecem quando o topo deles passa do meio da tela
    const starsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                starsObserver.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px 0px -50% 0px',
        threshold: 0
    });

    document.querySelectorAll('.stars-band, .star').forEach(el => starsObserver.observe(el));
});

// Idiomas disponíveis, na ordem em que o botão alterna entre eles.
// O ícone do botão mostra a bandeira do idioma ATUAL.
const languages = ["pt", "en", "es"];
const languageIcons = {
    pt: "Images/Icons/Icon-Ptbr.svg",
    en: "Images/Icons/Icon-Eng.svg",
    es: "Images/Icons/Icon-Es.svg"
};

const languageToggleButton = document.getElementById("languageToggle");
const languageIcon = document.getElementById("language-icon");

function nextLanguage(lang) {
    const index = languages.indexOf(lang);
    return languages[(index + 1) % languages.length];
}

function updateLanguageIcon(lang) {
    languageIcon.src = languageIcons[lang];
    languageIcon.alt = lang.toUpperCase();
}

async function animateLanguageIcon(lang) {
    // fade-out, troca a imagem, fade-in com um pequeno "pop"
    languageIcon.classList.add('fade-out');
    await new Promise(resolve => setTimeout(resolve, 300));
    updateLanguageIcon(lang);
    languageIcon.classList.remove('fade-out');
    languageIcon.style.transform = 'scale(1.1)';
    setTimeout(() => {
        languageIcon.style.transform = 'scale(1)';
    }, 100);
}

// Valores calculados que entram nos textos traduzidos, ex.: "{anos} anos de experiência"
const CAREER_START_YEAR = 2022;
const textValues = {
    anos: new Date().getFullYear() - CAREER_START_YEAR
};

// Texto traduzido de uma chave, com os {marcadores} preenchidos
function translate(lang, key) {
    const text = translations[lang] && translations[lang][key];
    if (!text) return text;
    return text.replace(/\{(\w+)\}/g, (m, name) => (name in textValues ? textValues[name] : m));
}

function changeLanguage(lang) {
    if (!translations[lang]) lang = "pt";
    const elements = document.querySelectorAll("[data-lang]");
    elements.forEach(element => {
        const key = element.getAttribute("data-lang");
        const text = translate(lang, key);
        if (text) {
            element.textContent = text;
        }
    });
    // Atualiza o atributo lang do HTML
    document.documentElement.lang = lang;
    return lang;
}

// Carrega o idioma salvo ou o padrão (pt) ao iniciar
const savedLang = changeLanguage(localStorage.getItem("language") || "pt");
updateLanguageIcon(savedLang);

// Troca de idioma com animação: os textos que mudam somem (fade + leve
// desfoque para cima), trocam e reaparecem. Usa a Web Animations API para
// não interferir nas transições CSS que os elementos já têm.
let languageAnimToken = 0;

async function animateTextChange(lang) {
    const token = ++languageAnimToken;
    const changing = [...document.querySelectorAll('[data-lang]')].filter(el => {
        const text = translate(lang, el.getAttribute('data-lang'));
        return text && text !== el.textContent;
    });

    const out = { duration: 200, easing: 'ease-in', fill: 'forwards' };
    const fadeOut = Promise.all(changing.map(el => el.animate([
        { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' },
        { opacity: 0, filter: 'blur(4px)', transform: 'translateY(-6px)' }
    ], out).finished.catch(() => {})));
    // Garantia: o texto troca mesmo se a animação não terminar (aba em segundo plano etc.)
    await Promise.race([fadeOut, new Promise(r => setTimeout(r, 260))]);

    // Outro clique começou no meio: ele cuida da troca
    if (token !== languageAnimToken) return;

    changeLanguage(lang);
    changing.forEach(el => {
        el.getAnimations().forEach(a => a.cancel());
        el.animate([
            { opacity: 0, filter: 'blur(4px)', transform: 'translateY(6px)' },
            { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' }
        ], { duration: 350, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
    });
}

function toggleLanguage() {
    const currentLang = languages.includes(document.documentElement.lang) ? document.documentElement.lang : 'pt';
    const newLang = translations[nextLanguage(currentLang)] ? nextLanguage(currentLang) : 'pt';
    // Atualiza o idioma já, para cliques rápidos seguirem a ordem certa
    document.documentElement.lang = newLang;
    localStorage.setItem('language', newLang);
    animateTextChange(newLang);
    animateLanguageIcon(newLang);
    return newLang;
}

languageToggleButton.addEventListener("click", toggleLanguage);

// Menu mobile
const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');
const languageToggleMobile = document.getElementById('languageToggleMobile');

// Abrir menu
menuToggle.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

// Fechar menu
closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Fechar menu ao clicar em um link
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Sincronizar toggle do tema
themeToggleMobile.addEventListener('click', () => {
    document.getElementById('theme-toggle').click();
});

// Sincronizar toggle de idioma
languageToggleMobile.addEventListener('click', () => {
    document.getElementById('languageToggle').click();
});
