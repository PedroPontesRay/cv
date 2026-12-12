// Textos do site em cada idioma.
// Cada chave corresponde ao atributo data-lang de um elemento no index.html.
// Para adicionar um texto novo: crie a chave em "pt" e em "en" e use data-lang="chave" no HTML.

const translations = {
    pt: {
        // Header
        nome_titulo: "Pedro Pontes",
        menu_inicio: "Início",
        menu_sobre: "Sobre Mim",
        menu_habilidades: "Habilidades",
        menu_projetos: "Projetos",
        menu_shaders: "Shaders",
        menu_contato: "Contato",
        
        // Introdução
        introducao_titulo: "OLÁ, EU SOU",
        nome_destaque: "PEDRO PONTES",
        card_game_dev: "Game Dev.",
        card_tech_artist: "Tech Artist",
        
        // Sobre Mim
        sobre_mim_titulo: "Sobre Mim",
        sobre_mim_texto: "Sou um Tech Artist com {anos} anos de experiência em desenvolvimento de jogos, com foco em criação de shaders, efeitos visuais e integração de arte técnica em engines como Unity e Unreal. Combinando arte e programação, busco elevar a experiência visual dos jogos.",
        
        // Contato
        contato_email: "E-mail",
        contato_artstation: "ArtStation",
        contato_linkedin: "LinkedIn",
        contato_behance: "Behance",
        contato_github: "GitHub",
        contato_telefone: "(+55) 11 99752-6474",
        
        // Habilidades
        hard_skills_titulo: "Hard Skills",
        soft_skills_titulo: "Soft Skills",
        soft_skill_1: "Gestão de Tempo",
        soft_skill_2: "Adaptabilidade",
        soft_skill_3: "Comunicação Eficaz",
        soft_skill_4: "Trabalho em Equipe",
        soft_skill_5: "Resolução de Problemas",
        
        // Projetos
        projetos_titulo: "PROJETOS",
        projetos_subtitulo: "Projetos que eu trabalhei durante minha carreira como game dev",
        projeto_1_titulo: "Kids Coloring Book and Drawing",
        projeto_1_descricao: "Desenvolvi um jogo educativo em Unity com sistemas de menus, seleção de cores e ferramentas de pintura (pincéis, glitter, texturas). Implementei um plugin de pintura com touch/mouse, salvamento de arte (JSON) e compartilhamento. Otimizei para mobile e desktop, adicionando feedbacks visuais e sonoros. Tecnologias: C#, Unity UI, Shaders, DOTween. Foco em usabilidade infantil e criatividade.",
        projeto_2_titulo: "Toy Defense",
        projeto_2_descricao: "Como projeto de faculdade, desenvolvi um sistema completo de animação de menus no Unity, criando transições fluidas e interativas entre telas. No Maya, trabalhei na animação de personagens, explorando técnicas profissionais para alcançar movimentos expressivos e naturais. Este projeto, concluído em menos de seis meses, foi premiado como o melhor do curso, destacando-se pela qualidade técnica e aplicação criativa dos princípios de animação.",
        projeto_3_titulo: "Sokowinter",
        projeto_3_descricao: "Em apenas 2 meses, executei com sucesso o porte completo deste puzzle game no estilo Sokoban para Nintendo Switch, PS4 e Xbox One. Desenvolvi sistemas de salvamento multiplataforma, adaptei os controles incluindo funcionalidade touch exclusiva para o Switch, e implementei trophies/achievements para as plataformas da Sony e Microsoft. Aprendi e apliquei o novo sistema de input da Unity durante o processo, garantindo uma experiência de jogo consistente e otimizada em todas as plataformas, superando os desafios técnicos específicos de cada console dentro do curto prazo estabelecido.",
        projeto_4_titulo: "Astrea",
        projeto_4_descricao: "Finalizei o port para Xbox One e também desenvolvi os ports para iOS, Android e WebGL, com foco em otimização de performance, adaptação de controles para diferentes telas e implementação de achievements em todas as plataformas. O jogo conta com mais de 10.000 downloads no Android e chegou ao top 7 nos charts de card na App Store.",
        projeto_5_titulo: "Hit It Back",
        projeto_5_descricao: "Atuei no desenvolvimento do jogo com foco em interface, gameplay e estabilidade. Criei as animações dos menus usando tweens, construindo transições suaves entre telas, entradas e saídas de painéis e feedbacks visuais nos botões, deixando a navegação mais fluida e responsiva. Implementei novas mecânicas de gameplay, integrando-as aos sistemas já existentes do jogo, e trabalhei na investigação e correção de bugs, garantindo uma experiência mais polida e consistente para o lançamento na Steam.",
        projeto_4_resumo: "Finalizei o port para Xbox One e desenvolvi os ports para iOS, Android e WebGL, com foco em performance e achievements. Mais de 10.000 downloads no Android.",
        projeto_5_resumo: "Atuei em interface, gameplay e estabilidade: animações de menus com tweens, transições e feedbacks visuais, além de novas mecânicas e correção de bugs para a Steam.",
        projeto_3_resumo: "Porte completo de um puzzle estilo Sokoban para Switch, PS4 e Xbox One em 2 meses, com salvamento multiplataforma, controles touch e achievements.",
        projeto_2_resumo: "Tower defense feito inteiramente na Unity, com animação de menus e transições fluidas. Projeto de faculdade premiado como o melhor do curso.",
        projeto_1_resumo: "Jogo educativo de colorir feito como freelancer: menus, seleção de cores e ferramentas de pintura com touch e mouse, com salvamento e compartilhamento das artes.",
        tag_multiplataforma: "Multiplataforma",
        tag_animacao: "Animação",

        tag_mecanicas: "Mecânicas de jogo",
        botao_ver_projeto: "Ver Projeto",
        
        // Shaders
        shaders_titulo: "SHADER",
        shaders_subtitulo: "São shaders que fiz durante meus estudos com shader graph e HLSL.",
        shader_1_titulo: "Shader Cloth",
        shader_1_descricao: "Shader que simula o efeito de tecido, com textura e sombreamento.",
        shader_2_titulo: "Shader Pedra e Grama",
        shader_2_descricao: "Shader que muda a posição da grama e da posição da pedra com base na posição da pedra.",
        shader_3_titulo: "Shader flipbook",
        shader_3_descricao: "Shader que faz animação de sprites usando blueprint",
        shader_4_titulo: "Shader water",
        shader_4_descricao: "Shader que faz um efeito de água em fundo de piscina.",
        shader_5_titulo: "Shader Ice",
        shader_5_descricao: "Shader que faz um efeito de gelo.",
        botao_ver_github: "Ver no GitHub",
        
        // Rodapé
        rodape_titulo: "VAMOS TRABALHAR EM",
        rodape_subtitulo: "um projeto juntos!",
        botao_linkedin: "LinkedIn",
        botao_github: "GitHub",
        botao_artstation: "ArtStation",
        botao_behance: "Behance",
        rodape_direitos: "© 2025 Pedro Pontes. Todos os direitos reservados.",
        
        // Título da página
        titulo_pagina: "Pedro Pontes - Game Developer Tech Artist"
    },
    en: {
        // Header
        nome_titulo: "Pedro Pontes",
        menu_inicio: "Home",
        menu_sobre: "About Me",
        menu_habilidades: "Skills",
        menu_projetos: "Projects",
        menu_shaders: "Shaders",
        menu_contato: "Contact",
        
        // Introdução
        introducao_titulo: "HI, I'M",
        nome_destaque: "PEDRO PONTES",
        card_game_dev: "Game Dev.",
        card_tech_artist: "Tech Artist",
        
        // Sobre Mim
        sobre_mim_titulo: "About Me",
        sobre_mim_texto: "I'm a Tech Artist with {anos} years of experience in game development, focused on shader creation, visual effects and technical art integration in engines like Unity and Unreal. Combining art and programming, I aim to elevate the visual experience of games.",
        
        // Contato
        contato_email: "Email",
        contato_artstation: "ArtStation",
        contato_linkedin: "LinkedIn",
        contato_behance: "Behance",
        contato_github: "GitHub",
        contato_telefone: "(+55) 11 99752-6474",
        
        // Habilidades
        hard_skills_titulo: "Hard Skills",
        soft_skills_titulo: "Soft Skills",
        soft_skill_1: "Time Management",
        soft_skill_2: "Adaptability",
        soft_skill_3: "Effective Communication",
        soft_skill_4: "Teamwork",
        soft_skill_5: "Problem Solving",
        
        // Projetos
        projetos_titulo: "PROJECTS",
        projetos_subtitulo: "Projects I've worked on throughout my career as a game dev",
        projeto_1_titulo: "Kids Coloring Book and Drawing",
        projeto_1_descricao: "Developed an educational Unity game featuring dynamic menus, color selection, and painting tools (brushes, glitter, textures). Integrated a touch/mouse painting plugin with artwork saving (JSON) and sharing. Optimized for mobile and desktop with visual/audio feedback. Tech stack: C#, Unity UI, Shaders, DOTween. Focused on child-friendly usability and creativity.",
        projeto_2_titulo: "Toy Defense",
        projeto_2_descricao: "As a college project, I developed a complete menu animation system in Unity, creating fluid and interactive screen transitions. In Maya, I worked on character animation, exploring professional techniques to achieve expressive, natural movements. Completed in under six months, this project earned recognition as the best in the course for its technical quality and creative application of animation principles.",
        projeto_3_titulo: "Sokowinter",
        projeto_3_descricao: "In just 2 months, I successfully completed the full console port of this Sokoban-style puzzle game to Nintendo Switch, PS4 and Xbox One. Developed cross-platform save systems, adapted controls including Switch-exclusive touch functionality, and implemented trophy/achievement systems for Sony and Microsoft platforms. Learned and applied Unity's new input system during the process, ensuring consistent and optimized gameplay experience across all platforms while overcoming console-specific technical challenges within the tight deadline.",
        projeto_4_titulo: "Astrea",
        projeto_4_descricao: "Completed the Xbox One port and also developed the iOS, Android, and WebGL ports, focusing on performance optimization, adaptive controls for different screens, and achievements across all platforms. The game reached over 10,000 downloads on Android and climbed to top 7 in the card charts on the App Store.",
        projeto_5_titulo: "Hit It Back",
        projeto_5_descricao: "Contributed to the game's development with a focus on UI, gameplay, and stability. Built the menu animations using tweens, creating smooth screen transitions, panel enter/exit animations, and visual button feedback for more fluid, responsive navigation. Implemented new gameplay mechanics, integrating them with the game's existing systems, and tracked down and fixed bugs to deliver a more polished, consistent experience for the Steam release.",
        projeto_4_resumo: "Completed the Xbox One port and built the iOS, Android and WebGL ports, focusing on performance and achievements. Over 10,000 downloads on Android.",
        projeto_5_resumo: "Worked on UI, gameplay and stability: menu animations with tweens, transitions and visual feedback, plus new mechanics and bug fixes for Steam.",
        projeto_3_resumo: "Full port of a Sokoban-style puzzle game to Switch, PS4 and Xbox One in 2 months, with cross-platform saves, touch controls and achievements.",
        projeto_2_resumo: "Tower defense built entirely in Unity, with menu animations and smooth transitions. College project awarded best in the course.",
        projeto_1_resumo: "Educational coloring game made as a freelancer: menus, color selection and touch/mouse painting tools, with artwork saving and sharing.",
        tag_multiplataforma: "Cross-platform",
        tag_animacao: "Animation",

        tag_mecanicas: "Game Mechanics",
        botao_ver_projeto: "View Project",
        
        // Shaders
        shaders_titulo: "SHADER",
        shaders_subtitulo: "They are shaders I made during my studies with Shader Graph and HLSL.",
        shader_1_titulo: "Shader Cloth",
        shader_1_descricao: "Shader that simulates cloth ilumination using the cloth simulation system in unreal engine.",
        shader_2_titulo: "Shader Stone with Grass",
        shader_2_descricao: "Shader that changes the position of the grass and the position on the stone based on stone position.",
        shader_3_titulo: "Shader Flipbook",
        shader_3_descricao: "shader that do animation of sprites using blueprint",
        shader_4_titulo: "Shader Water",
        shader_4_descricao: "Shader that simulates water animation on a pool",
        shader_5_titulo: "Shader Ice",
        shader_5_descricao: "Shader that simulates a ice cube",
        botao_ver_github: "View on GitHub",
        
        // Rodapé
        rodape_titulo: "LET'S WORK ON",
        rodape_subtitulo: "a project together!",
        botao_linkedin: "LinkedIn",
        botao_github: "GitHub",
        botao_artstation: "ArtStation",
        botao_behance: "Behance",
        rodape_direitos: "© 2025 Pedro Pontes. All rights reserved.",

        // Título da página
        titulo_pagina: "Pedro Pontes - Game Developer Tech Artist"
    },
    es: {
        // Header
        nome_titulo: "Pedro Pontes",
        menu_inicio: "Inicio",
        menu_sobre: "Sobre Mí",
        menu_habilidades: "Habilidades",
        menu_projetos: "Proyectos",
        menu_shaders: "Shaders",
        menu_contato: "Contacto",

        // Introdução
        introducao_titulo: "HOLA, SOY",
        nome_destaque: "PEDRO PONTES",
        card_game_dev: "Game Dev.",
        card_tech_artist: "Tech Artist",

        // Sobre Mim
        sobre_mim_titulo: "Sobre Mí",
        sobre_mim_texto: "Soy un Tech Artist con {anos} años de experiencia en desarrollo de videojuegos, con enfoque en la creación de shaders, efectos visuales e integración de arte técnico en motores como Unity y Unreal. Combinando arte y programación, busco elevar la experiencia visual de los juegos.",

        // Contato
        contato_email: "Correo",
        contato_artstation: "ArtStation",
        contato_linkedin: "LinkedIn",
        contato_behance: "Behance",
        contato_github: "GitHub",
        contato_telefone: "(+55) 11 99752-6474",

        // Habilidades
        hard_skills_titulo: "Hard Skills",
        soft_skills_titulo: "Soft Skills",
        soft_skill_1: "Gestión del Tiempo",
        soft_skill_2: "Adaptabilidad",
        soft_skill_3: "Comunicación Efectiva",
        soft_skill_4: "Trabajo en Equipo",
        soft_skill_5: "Resolución de Problemas",

        // Projetos
        projetos_titulo: "PROYECTOS",
        projetos_subtitulo: "Proyectos en los que trabajé durante mi carrera como game dev",
        projeto_1_titulo: "Kids Coloring Book and Drawing",
        projeto_1_descricao: "Desarrollé un juego educativo en Unity con sistemas de menús, selección de colores y herramientas de pintura (pinceles, brillantina, texturas). Implementé un plugin de pintura con touch/mouse, guardado de dibujos (JSON) y opción para compartir. Lo optimicé para móvil y escritorio, añadiendo feedback visual y sonoro. Tecnologías: C#, Unity UI, Shaders, DOTween. Enfoque en la usabilidad infantil y la creatividad.",
        projeto_2_titulo: "Toy Defense",
        projeto_2_descricao: "Como proyecto universitario, desarrollé un sistema completo de animación de menús en Unity, creando transiciones fluidas e interactivas entre pantallas. En Maya, trabajé en la animación de personajes, explorando técnicas profesionales para lograr movimientos expresivos y naturales. Este proyecto, concluido en menos de seis meses, fue premiado como el mejor del curso, destacándose por su calidad técnica y la aplicación creativa de los principios de animación.",
        projeto_3_titulo: "Sokowinter",
        projeto_3_descricao: "En solo 2 meses, realicé con éxito el port completo de este juego de puzles estilo Sokoban para Nintendo Switch, PS4 y Xbox One. Desarrollé sistemas de guardado multiplataforma, adapté los controles, incluida la funcionalidad táctil exclusiva de Switch, e implementé trofeos/logros para las plataformas de Sony y Microsoft. Aprendí y apliqué el nuevo sistema de input de Unity durante el proceso, garantizando una experiencia de juego consistente y optimizada en todas las plataformas y superando los desafíos técnicos de cada consola dentro del corto plazo establecido.",
        projeto_4_titulo: "Astrea",
        projeto_4_descricao: "Finalicé el port para Xbox One y también desarrollé los ports para iOS, Android y WebGL, con enfoque en la optimización del rendimiento, la adaptación de los controles a diferentes pantallas y la implementación de logros en todas las plataformas. El juego cuenta con más de 10.000 descargas en Android y llegó al top 7 en las listas de juegos de cartas de la App Store.",
        projeto_5_titulo: "Hit It Back",
        projeto_5_descricao: "Participé en el desarrollo del juego con enfoque en la interfaz, el gameplay y la estabilidad. Creé las animaciones de los menús usando tweens, construyendo transiciones suaves entre pantallas, entradas y salidas de paneles y feedback visual en los botones, haciendo la navegación más fluida y receptiva. Implementé nuevas mecánicas de gameplay, integrándolas con los sistemas existentes del juego, y trabajé en la investigación y corrección de bugs, garantizando una experiencia más pulida y consistente para el lanzamiento en Steam.",
        projeto_4_resumo: "Finalicé el port para Xbox One y desarrollé los ports para iOS, Android y WebGL, con foco en rendimiento y logros. Más de 10.000 descargas en Android.",
        projeto_5_resumo: "Trabajé en interfaz, gameplay y estabilidad: animaciones de menús con tweens, transiciones y feedback visual, además de nuevas mecánicas y corrección de bugs para Steam.",
        projeto_3_resumo: "Port completo de un puzle estilo Sokoban para Switch, PS4 y Xbox One en 2 meses, con guardado multiplataforma, controles táctiles y logros.",
        projeto_2_resumo: "Tower defense hecho íntegramente en Unity, con animación de menús y transiciones fluidas. Proyecto universitario premiado como el mejor del curso.",
        projeto_1_resumo: "Juego educativo para colorear hecho como freelancer: menús, selección de colores y herramientas de pintura táctiles y con ratón, con guardado y opción de compartir los dibujos.",
        tag_multiplataforma: "Multiplataforma",
        tag_animacao: "Animación",

        tag_mecanicas: "Mecánicas de juego",
        botao_ver_projeto: "Ver Proyecto",

        // Shaders
        shaders_titulo: "SHADER",
        shaders_subtitulo: "Son shaders que hice durante mis estudios con Shader Graph y HLSL.",
        shader_1_titulo: "Shader Cloth",
        shader_1_descricao: "Shader que simula el efecto de tela, con textura y sombreado.",
        shader_2_titulo: "Shader Piedra y Césped",
        shader_2_descricao: "Shader que cambia la posición del césped y de la piedra según la posición de la piedra.",
        shader_3_titulo: "Shader Flipbook",
        shader_3_descricao: "Shader que anima sprites usando blueprint.",
        shader_4_titulo: "Shader Water",
        shader_4_descricao: "Shader que crea un efecto de agua en el fondo de una piscina.",
        shader_5_titulo: "Shader Ice",
        shader_5_descricao: "Shader que crea un efecto de hielo.",
        botao_ver_github: "Ver en GitHub",

        // Rodapé
        rodape_titulo: "TRABAJEMOS EN",
        rodape_subtitulo: "¡un proyecto juntos!",
        botao_linkedin: "LinkedIn",
        botao_github: "GitHub",
        botao_artstation: "ArtStation",
        botao_behance: "Behance",
        rodape_direitos: "© 2025 Pedro Pontes. Todos los derechos reservados.",

        // Título da página
        titulo_pagina: "Pedro Pontes - Game Developer Tech Artist"
    }
};
