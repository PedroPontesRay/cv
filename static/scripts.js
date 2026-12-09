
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

updateProfilePic(savedTheme);

// Configura o ícone do botão de alternância com base no tema atual
if (document.documentElement.getAttribute('data-theme') === 'dark') {
    themeToggle.innerHTML = '<i class="fa-solid fa-sun" style="color: #ffffff;"></i>';
} else {
    themeToggle.innerHTML = '<i class="fa-solid fa-moon" style="color: #ffffff;"></i>';
}

// Função para alternar entre os temas
themeToggle.addEventListener('click', () => {
const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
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

function changeLanguage(lang) {
    if (!translations[lang]) lang = "pt";
    const elements = document.querySelectorAll("[data-lang]");
    elements.forEach(element => {
        const key = element.getAttribute("data-lang");
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    // Atualiza o atributo lang do HTML
    document.documentElement.lang = lang;
    return lang;
}

// Carrega o idioma salvo ou o padrão (pt) ao iniciar
const savedLang = changeLanguage(localStorage.getItem("language") || "pt");
updateLanguageIcon(savedLang);

function toggleLanguage() {
    const currentLang = languages.includes(document.documentElement.lang) ? document.documentElement.lang : 'pt';
    const newLang = changeLanguage(nextLanguage(currentLang));
    localStorage.setItem('language', newLang);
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
