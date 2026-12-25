// ============================================================
// MOVUK — language switch (EN / ES / PT / FR)
// The site is written in English. Each translation below is keyed by
// the exact English text; anything without a translation stays in English.
// To translate a new text, add its English sentence and the translations here.
// ============================================================
(function () {
  const LANGS = [
    ['en', 'English'],
    ['es', 'Español'],
    ['pt', 'Português'],
    ['fr', 'Français'],
  ];

  // Elements whose text gets translated (static and the ones the site renders from JSON)
  const TARGETS = [
    '.nav-links a', '.hero-links a',
    '.loader-row > span',
    '.footer-col h4', '.footer-col p', '.footer-col > a', '.footer-works a', '.footer-legal',
    '.eyebrow', '.hero h1', '.tr',
    '.about-copy > p', '.places-section h2', '.place-overlay span', '.more-work-label',
    '.contact-intro h1', '.contact-intro > p', '.contact-form label', '.contact-form .btn',
    '.film-info p', '.film-back', '.film-nav small', '.video-card p',
  ].join(',');

  const T = {
    es: {
      // nav, loader, footer
      'Works': 'Trabajos',
      'About me': 'Sobre mí',
      'Contact': 'Contacto',
      'Welcome to': 'Te damos la bienvenida a',
      'Page loading.': 'Cargando página.',
      'Creative Portfolio': 'Portafolio creativo',
      'Based in:': 'Con base en:',
      'Madrid, Spain.': 'Madrid, España.',
      'Mexico City, Mexico.': 'Ciudad de México, México.',
      'More / Socials': 'Más / Redes',
      "Available internationally.": "Disponible a nivel internacional.",
      '© MOVUK. All rights reserved.': '© MOVUK. Todos los derechos reservados.',
      "Sending…": "Enviando…",
      "Thank you — your message has been sent.": "Gracias, tu mensaje se ha enviado.",
      "Something went wrong. Please try again.": "Algo salió mal. Inténtalo de nuevo.",
      // works
      'Photography': 'Fotografía',
      'Outdoor Photography': 'Fotografía al aire libre',
      'Travel & Culture': 'Viajes y cultura',
      'Others': 'Otros',
      'Video': 'Video',
      'Overview': 'Vista general',
      'OCMT on Instagram ↗': 'OCMT en Instagram ↗',
      'of': 'de',
      'Analog picture': 'Foto analógica',
      'All photos': 'Todas las fotos',
      '← All videos': '← Todos los videos',
      'Philippines': 'Filipinas',
      'Thailand': 'Tailandia',
      'Tangier': 'Tánger',
      // about
      'About': 'Sobre mí',
      'Behind the work: Matías Marcín.': 'Detrás del trabajo: Matías Marcín.',
      "I was born in 2005 and raised in the chaotic but beautiful Mexico City. When I was 19, I left everything behind and traveled to Spain to pursue a degree in Communications and Digital Media on a scholarship at IE University in Madrid. I'm also having the opportunity to live and study in Rio de Janeiro, at ESPM University, and I'm currently working on my thesis documentary, THAT ALPINE FEELING, which will be produced in the Cordillera Blanca in Peru and the Bolivian Andes in the summer of 2027.":
        "Nací en 2005 y crecí en la caótica pero hermosa Ciudad de México. A los 19 años dejé todo atrás y viajé a España para estudiar Comunicación y Medios Digitales con una beca en IE University, en Madrid. También tengo la oportunidad de vivir y estudiar en Río de Janeiro, en la Universidad ESPM, y actualmente trabajo en mi documental de tesis, THAT ALPINE FEELING, que se producirá en la Cordillera Blanca, en Perú, y en los Andes bolivianos en el verano de 2027.",
      "My creative work began after moving to Europe and focuses primarily on videography and photography, with an emphasis on landscapes, nature, culture, and travel. While these are my main areas of focus, I see my practice as evolving, driven by curiosity, storytelling, and visual exploration.":
        "Mi trabajo creativo comenzó al mudarme a Europa y se centra principalmente en la videografía y la fotografía, con énfasis en paisajes, naturaleza, cultura y viajes. Aunque estas son mis principales áreas, veo mi práctica en constante evolución, impulsada por la curiosidad, la narración y la exploración visual.",
      "Being president of my university's Outdoors Club for 3 years allowed me to develop a passion for growing communities, organizing events, and, most importantly, giving life to movements that help people enrich their lives.":
        "Estar en la presidencia del Outdoors Club de mi universidad durante 3 años me permitió desarrollar una pasión por hacer crecer comunidades, organizar eventos y, sobre todo, dar vida a movimientos que ayudan a las personas a enriquecer sus vidas.",
      "OCMT is currently my most significant project. Through it, I've built an international community focused on entering the world of mountaineering, while also developing a creative hub dedicated to mountain sports content.":
        'OCMT es actualmente mi proyecto más importante. A través de él he construido una comunidad internacional enfocada en adentrarse en el mundo del montañismo, mientras desarrollo un espacio creativo dedicado al contenido de deportes de montaña.',
      "Apart from these passions, I find purpose in traveling the world and capturing moments that help me comprehend how small we are in this immense world, which in a way makes the human experience a unique thing. In addition, I've held positions and internships across a variety of projects and organizations that have allowed me to strengthen my organizational skills, gain real-world experience, work under pressure, and deliver results.":
        'Además de estas pasiones, encuentro propósito en viajar por el mundo y capturar momentos que me ayudan a comprender lo pequeños que somos en este mundo inmenso, lo que de alguna manera hace de la experiencia humana algo único. También he ocupado puestos y realizado prácticas en una variedad de proyectos y organizaciones que me han permitido fortalecer mis habilidades organizativas, adquirir experiencia real, trabajar bajo presión y obtener resultados.',
      "Places I've worked at.": 'Lugares donde he trabajado.',
      'For more variated and detailed work:': 'Para ver trabajo más variado y detallado:',
      'Pyrenees': 'Pirineos',
      'Tanzania, Africa': 'Tanzania, África',
      'Canary Islands, Spain': 'Islas Canarias, España',
      'Morocco': 'Marruecos',
      'Shanghai, China': 'Shanghái, China',
      'Yosemite, USA': 'Yosemite, EE. UU.',
      'Asturias, Spain': 'Asturias, España',
      'Mexico City, Mexico': 'Ciudad de México, México',
      'Madrid, Spain': 'Madrid, España',
      'Desierto de los Leones, Mexico': 'Desierto de los Leones, México',
      'Segovia, Spain': 'Segovia, España',
      // contact
      "Let's create something together.": 'Creemos algo juntos.',
      "If you're interested in collaborating, working together, or have any inquiries, don't hesitate to get in touch. I'm always open to new conversations and creative opportunities.":
        'Si te interesa colaborar, trabajar juntos o tienes alguna consulta, no dudes en escribirme. Siempre me interesan las nuevas conversaciones y oportunidades creativas.',
      'Name': 'Nombre',
      'Email address': 'Correo electrónico',
      'Message': 'Mensaje',
      'Send message': 'Enviar mensaje',
      // video page
      '← Previous': '← Anterior',
      'Next →': 'Siguiente →',
      'An OCMT film on outdoor sport climbing.': 'Una película de OCMT sobre escalada deportiva en roca.',
      'Role: Director, editor, and sound mixing and recording.': 'Rol: dirección, edición y grabación y mezcla de sonido.',
      'IE Film Challenge V — Best Cinematography award.': 'IE Film Challenge V — Premio a la Mejor Fotografía.',
      'Role: Cinematographer, camera operator, and concept development.': 'Rol: dirección de fotografía, operación de cámara y desarrollo del concepto.',
      'Commercial for LALA México.': 'Comercial para LALA México.',
      'Role: Editor.': 'Rol: edición.',
      "Show Don't Tell — VST. Interpreted by Gaetano Maria Cavalleri and Carolina Ferreira.": "Show Don't Tell — VST. Interpretado por Gaetano Maria Cavalleri y Carolina Ferreira.",
      'Asociación Protectora de Animales de Segovia. Video production, micro-documentary.': 'Asociación Protectora de Animales de Segovia. Producción de video, microdocumental.',
      'VST final project. Interpreted by Lucía Piedereit and Matías Marcin.': 'Proyecto final de VST. Interpretado por Lucía Piedereit y Matías Marcin.',
      'Personal project.': 'Proyecto personal.',
      'IE Outdoors Club end-of-year trip.': 'Viaje de fin de curso del IE Outdoors Club.',
      'Aftermovie for OCMT expedition to Mount Toubkal.': 'Aftermovie de la expedición de OCMT al monte Toubkal.',
      'Sierra de Gredos Overnight Hike recap.': 'Resumen de la excursión con pernocta en la Sierra de Gredos.',
      'South East Asia audio-visual collage.': 'Collage audiovisual del sudeste asiático.',
    },

    pt: {
      'Works': 'Trabalhos',
      'About me': 'Sobre mim',
      'Contact': 'Contato',
      'Welcome to': 'Boas-vindas ao',
      'Page loading.': 'Carregando a página.',
      'Creative Portfolio': 'Portfólio criativo',
      'Based in:': 'Com base em:',
      'Madrid, Spain.': 'Madri, Espanha.',
      'Mexico City, Mexico.': 'Cidade do México, México.',
      'More / Socials': 'Mais / Redes',
      "Available internationally.": "Disponível internacionalmente.",
      '© MOVUK. All rights reserved.': '© MOVUK. Todos os direitos reservados.',
      "Sending…": "Enviando…",
      "Thank you — your message has been sent.": "Obrigado, sua mensagem foi enviada.",
      "Something went wrong. Please try again.": "Algo deu errado. Tente novamente.",
      'Photography': 'Fotografia',
      'Outdoor Photography': 'Fotografia ao ar livre',
      'Travel & Culture': 'Viagens e cultura',
      'Others': 'Outros',
      'Video': 'Vídeo',
      'Overview': 'Visão geral',
      'OCMT on Instagram ↗': 'OCMT no Instagram ↗',
      'of': 'de',
      'Analog picture': 'Foto analógica',
      'All photos': 'Todas as fotos',
      '← All videos': '← Todos os vídeos',
      'Philippines': 'Filipinas',
      'Thailand': 'Tailândia',
      'Tangier': 'Tânger',
      'About': 'Sobre',
      'Behind the work: Matías Marcín.': 'Por trás do trabalho: Matías Marcín.',
      "I was born in 2005 and raised in the chaotic but beautiful Mexico City. When I was 19, I left everything behind and traveled to Spain to pursue a degree in Communications and Digital Media on a scholarship at IE University in Madrid. I'm also having the opportunity to live and study in Rio de Janeiro, at ESPM University, and I'm currently working on my thesis documentary, THAT ALPINE FEELING, which will be produced in the Cordillera Blanca in Peru and the Bolivian Andes in the summer of 2027.":
        "Nasci em 2005 e cresci na caótica, mas bela, Cidade do México. Aos 19 anos, deixei tudo para trás e viajei para a Espanha para cursar Comunicação e Mídia Digital com uma bolsa de estudos na IE University, em Madri. Também estou tendo a oportunidade de viver e estudar no Rio de Janeiro, na ESPM, e atualmente trabalho no meu documentário de conclusão de curso, THAT ALPINE FEELING, que será produzido na Cordilheira Branca, no Peru, e nos Andes bolivianos no verão de 2027.",
      "My creative work began after moving to Europe and focuses primarily on videography and photography, with an emphasis on landscapes, nature, culture, and travel. While these are my main areas of focus, I see my practice as evolving, driven by curiosity, storytelling, and visual exploration.":
        "Meu trabalho criativo começou depois que me mudei para a Europa e se concentra principalmente em videografia e fotografia, com ênfase em paisagens, natureza, cultura e viagens. Embora essas sejam minhas principais áreas, vejo minha prática em constante evolução, movida pela curiosidade, pela narrativa e pela exploração visual.",
      "Being president of my university's Outdoors Club for 3 years allowed me to develop a passion for growing communities, organizing events, and, most importantly, giving life to movements that help people enrich their lives.":
        "Estar na presidência do Outdoors Club da minha universidade por 3 anos me permitiu desenvolver uma paixão por fazer comunidades crescerem, organizar eventos e, acima de tudo, dar vida a movimentos que ajudam as pessoas a enriquecer suas vidas.",
      "OCMT is currently my most significant project. Through it, I've built an international community focused on entering the world of mountaineering, while also developing a creative hub dedicated to mountain sports content.":
        'A OCMT é atualmente meu projeto mais importante. Por meio dela, construí uma comunidade internacional focada em entrar no mundo do montanhismo, enquanto desenvolvo um espaço criativo dedicado a conteúdo de esportes de montanha.',
      "Apart from these passions, I find purpose in traveling the world and capturing moments that help me comprehend how small we are in this immense world, which in a way makes the human experience a unique thing. In addition, I've held positions and internships across a variety of projects and organizations that have allowed me to strengthen my organizational skills, gain real-world experience, work under pressure, and deliver results.":
        'Além dessas paixões, encontro propósito em viajar pelo mundo e registrar momentos que me ajudam a compreender o quão pequenos somos neste mundo imenso, o que, de certa forma, torna a experiência humana algo único. Também ocupei cargos e fiz estágios em diversos projetos e organizações que me permitiram fortalecer minhas habilidades de organização, ganhar experiência prática, trabalhar sob pressão e entregar resultados.',
      "Places I've worked at.": 'Lugares onde trabalhei.',
      'For more variated and detailed work:': 'Para trabalhos mais variados e detalhados:',
      'Pyrenees': 'Pireneus',
      'Tanzania, Africa': 'Tanzânia, África',
      'Canary Islands, Spain': 'Ilhas Canárias, Espanha',
      'Morocco': 'Marrocos',
      'Shanghai, China': 'Xangai, China',
      'Yosemite, USA': 'Yosemite, EUA',
      'Asturias, Spain': 'Astúrias, Espanha',
      'Mexico City, Mexico': 'Cidade do México, México',
      'Madrid, Spain': 'Madri, Espanha',
      'Desierto de los Leones, Mexico': 'Desierto de los Leones, México',
      'Segovia, Spain': 'Segóvia, Espanha',
      "Let's create something together.": 'Vamos criar algo juntos.',
      "If you're interested in collaborating, working together, or have any inquiries, don't hesitate to get in touch. I'm always open to new conversations and creative opportunities.":
        'Se você tem interesse em colaborar, trabalhar junto ou tem alguma dúvida, não hesite em entrar em contato. Sempre tenho interesse em novas conversas e oportunidades criativas.',
      'Name': 'Nome',
      'Email address': 'E-mail',
      'Message': 'Mensagem',
      'Send message': 'Enviar mensagem',
      '← Previous': '← Anterior',
      'Next →': 'Próximo →',
      'An OCMT film on outdoor sport climbing.': 'Um filme da OCMT sobre escalada esportiva ao ar livre.',
      'Role: Director, editor, and sound mixing and recording.': 'Função: direção, edição e captação e mixagem de som.',
      'IE Film Challenge V — Best Cinematography award.': 'IE Film Challenge V — Prêmio de Melhor Fotografia.',
      'Role: Cinematographer, camera operator, and concept development.': 'Função: direção de fotografia, operação de câmera e desenvolvimento do conceito.',
      'Commercial for LALA México.': 'Comercial para a LALA México.',
      'Role: Editor.': 'Função: edição.',
      "Show Don't Tell — VST. Interpreted by Gaetano Maria Cavalleri and Carolina Ferreira.": "Show Don't Tell — VST. Interpretado por Gaetano Maria Cavalleri e Carolina Ferreira.",
      'Asociación Protectora de Animales de Segovia. Video production, micro-documentary.': 'Asociación Protectora de Animales de Segovia. Produção de vídeo, microdocumentário.',
      'VST final project. Interpreted by Lucía Piedereit and Matías Marcin.': 'Projeto final da VST. Interpretado por Lucía Piedereit e Matías Marcin.',
      'Personal project.': 'Projeto pessoal.',
      'IE Outdoors Club end-of-year trip.': 'Viagem de fim de ano do IE Outdoors Club.',
      'Aftermovie for OCMT expedition to Mount Toubkal.': 'Aftermovie da expedição da OCMT ao Monte Toubkal.',
      'Sierra de Gredos Overnight Hike recap.': 'Resumo da trilha com pernoite na Sierra de Gredos.',
      'South East Asia audio-visual collage.': 'Colagem audiovisual do Sudeste Asiático.',
    },

    fr: {
      'Works': 'Projets',
      'About me': 'À propos',
      'Contact': 'Contact',
      'Welcome to': 'Bienvenue sur',
      'Page loading.': 'Chargement de la page.',
      'Creative Portfolio': 'Portfolio créatif',
      'Based in:': 'Basé à :',
      'Madrid, Spain.': 'Madrid, Espagne.',
      'Mexico City, Mexico.': 'Mexico, Mexique.',
      'More / Socials': 'Plus / Réseaux',
      "Available internationally.": "Disponible à l'international.",
      '© MOVUK. All rights reserved.': '© MOVUK. Tous droits réservés.',
      "Sending…": "Envoi…",
      "Thank you — your message has been sent.": "Merci, votre message a bien été envoyé.",
      "Something went wrong. Please try again.": "Une erreur s'est produite. Veuillez réessayer.",
      'Photography': 'Photographie',
      'Outdoor Photography': 'Photographie en plein air',
      'Travel & Culture': 'Voyages et culture',
      'Others': 'Autres',
      'Video': 'Vidéo',
      'Overview': 'Vue d’ensemble',
      'OCMT on Instagram ↗': 'OCMT sur Instagram ↗',
      'of': 'sur',
      'Analog picture': 'Photo argentique',
      'All photos': 'Toutes les photos',
      '← All videos': '← Toutes les vidéos',
      'China': 'Chine',
      'Thailand': 'Thaïlande',
      'Tangier': 'Tanger',
      'About': 'À propos',
      'Behind the work: Matías Marcín.': 'Derrière le travail : Matías Marcín.',
      "I was born in 2005 and raised in the chaotic but beautiful Mexico City. When I was 19, I left everything behind and traveled to Spain to pursue a degree in Communications and Digital Media on a scholarship at IE University in Madrid. I'm also having the opportunity to live and study in Rio de Janeiro, at ESPM University, and I'm currently working on my thesis documentary, THAT ALPINE FEELING, which will be produced in the Cordillera Blanca in Peru and the Bolivian Andes in the summer of 2027.":
        "J'ai vu le jour en 2005 et j'ai grandi dans la chaotique mais magnifique ville de Mexico. À 19 ans, j'ai tout quitté pour partir en Espagne et y suivre, grâce à une bourse, des études en Communication et Médias numériques à l'IE University de Madrid. J'ai aussi la chance de vivre et d'étudier à Rio de Janeiro, à l'université ESPM, et je travaille actuellement sur mon documentaire de fin d'études, THAT ALPINE FEELING, qui sera produit dans la Cordillère Blanche, au Pérou, et dans les Andes boliviennes à l'été 2027.",
      "My creative work began after moving to Europe and focuses primarily on videography and photography, with an emphasis on landscapes, nature, culture, and travel. While these are my main areas of focus, I see my practice as evolving, driven by curiosity, storytelling, and visual exploration.":
        "Mon travail créatif a commencé après mon arrivée en Europe et se concentre principalement sur la vidéographie et la photographie, en mettant l'accent sur les paysages, la nature, la culture et le voyage. Même si ce sont mes principaux domaines, je vois ma pratique comme évolutive, guidée par la curiosité, la narration et l'exploration visuelle.",
      "Being president of my university's Outdoors Club for 3 years allowed me to develop a passion for growing communities, organizing events, and, most importantly, giving life to movements that help people enrich their lives.":
        "Trois ans à la présidence de l'Outdoors Club de mon université m'ont permis de développer une passion pour faire grandir des communautés, organiser des événements et, surtout, donner vie à des mouvements qui aident les gens à enrichir leur vie.",
      "OCMT is currently my most significant project. Through it, I've built an international community focused on entering the world of mountaineering, while also developing a creative hub dedicated to mountain sports content.":
        "OCMT est actuellement mon projet le plus important. Grâce à lui, j'ai construit une communauté internationale tournée vers la découverte de l'alpinisme, tout en développant un pôle créatif consacré aux contenus de sports de montagne.",
      "Apart from these passions, I find purpose in traveling the world and capturing moments that help me comprehend how small we are in this immense world, which in a way makes the human experience a unique thing. In addition, I've held positions and internships across a variety of projects and organizations that have allowed me to strengthen my organizational skills, gain real-world experience, work under pressure, and deliver results.":
        "En dehors de ces passions, je trouve un sens à parcourir le monde et à capturer des moments qui m'aident à comprendre à quel point nous sommes petits dans ce monde immense, ce qui rend en quelque sorte l'expérience humaine unique. J'ai aussi occupé des postes et effectué des stages dans des projets et des organisations variés, qui m'ont permis de renforcer mes compétences d'organisation, d'acquérir une expérience concrète, de travailler sous pression et d'obtenir des résultats.",
      "Places I've worked at.": "Lieux où j'ai travaillé.",
      'For more variated and detailed work:': 'Pour un travail plus varié et détaillé :',
      'Pyrenees': 'Pyrénées',
      'Tanzania, Africa': 'Tanzanie, Afrique',
      'Canary Islands, Spain': 'Îles Canaries, Espagne',
      'Morocco': 'Maroc',
      'Shanghai, China': 'Shanghai, Chine',
      'Yosemite, USA': 'Yosemite, États-Unis',
      'Asturias, Spain': 'Asturies, Espagne',
      'Mexico City, Mexico': 'Mexico, Mexique',
      'Madrid, Spain': 'Madrid, Espagne',
      'Desierto de los Leones, Mexico': 'Desierto de los Leones, Mexique',
      'Segovia, Spain': 'Ségovie, Espagne',
      "Let's create something together.": 'Créons quelque chose ensemble.',
      "If you're interested in collaborating, working together, or have any inquiries, don't hesitate to get in touch. I'm always open to new conversations and creative opportunities.":
        "Si vous souhaitez collaborer, travailler ensemble ou si vous avez des questions, n'hésitez pas à me contacter. Les nouvelles conversations et opportunités créatives m'intéressent toujours.",
      'Name': 'Nom',
      'Email address': 'Adresse e-mail',
      'Message': 'Message',
      'Send message': 'Envoyer le message',
      '← Previous': '← Précédent',
      'Next →': 'Suivant →',
      'An OCMT film on outdoor sport climbing.': "Un film OCMT sur l'escalade sportive en extérieur.",
      'Role: Director, editor, and sound mixing and recording.': 'Rôle : réalisation, montage, prise de son et mixage.',
      'IE Film Challenge V — Best Cinematography award.': 'IE Film Challenge V — Prix de la meilleure photographie.',
      'Role: Cinematographer, camera operator, and concept development.': 'Rôle : direction de la photographie, cadrage et développement du concept.',
      'Commercial for LALA México.': 'Publicité pour LALA México.',
      'Role: Editor.': 'Rôle : montage.',
      "Show Don't Tell — VST. Interpreted by Gaetano Maria Cavalleri and Carolina Ferreira.": "Show Don't Tell — VST. Interprété par Gaetano Maria Cavalleri et Carolina Ferreira.",
      'Asociación Protectora de Animales de Segovia. Video production, micro-documentary.': 'Asociación Protectora de Animales de Segovia. Production vidéo, micro-documentaire.',
      'VST final project. Interpreted by Lucía Piedereit and Matías Marcin.': "Projet de fin d'études VST. Interprété par Lucía Piedereit et Matías Marcin.",
      'Personal project.': 'Projet personnel.',
      'IE Outdoors Club end-of-year trip.': "Voyage de fin d'année de l'IE Outdoors Club.",
      'Aftermovie for OCMT expedition to Mount Toubkal.': "Aftermovie de l'expédition OCMT au mont Toubkal.",
      'Sierra de Gredos Overnight Hike recap.': 'Récap de la randonnée avec bivouac dans la Sierra de Gredos.',
      'South East Asia audio-visual collage.': "Collage audiovisuel de l'Asie du Sud-Est.",
    },
  };

  // The site always opens in English. A chosen language is kept only while
  // moving between pages in the same visit (sessionStorage), not on the next visit.
  const KEY = 'movuk-lang';
  function saved() {
    try { return sessionStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(lang) {
    try { sessionStorage.setItem(KEY, lang); } catch (e) { /* private mode: just don't remember */ }
  }
  let lang = T[saved()] ? saved() : 'en';

  // translate one English text; "… Role: …" descriptions are translated in two parts
  function tr(en) {
    if (lang === 'en' || !en) return en;
    const d = T[lang];
    if (d[en]) return d[en];
    const i = en.indexOf(' Role:');
    if (i > 0) return tr(en.slice(0, i)) + ' ' + tr(en.slice(i + 1));
    return en;
  }
  window.movukT = tr;

  function apply() {
    document.querySelectorAll(TARGETS).forEach(el => {
      if (el.dataset.en === undefined) {
        if (el.children.length) return; // only plain-text elements
        el.dataset.en = el.textContent.trim();
      }
      const text = tr(el.dataset.en);
      if (el.textContent !== text) el.textContent = text;
    });
    document.documentElement.lang = lang;
  }

  // ---- the small language tab in the nav bar ----
  function buildSwitch() {
    const nav = document.querySelector('.site-nav');
    if (!nav) return;
    const wrap = document.createElement('div');
    wrap.className = 'lang-switch';
    wrap.innerHTML = `
      <button type="button" class="lang-current" aria-haspopup="true" aria-expanded="false" aria-label="Language">
        <span>${lang.toUpperCase()}</span>
        <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
      </button>
      <ul class="lang-menu">
        ${LANGS.map(([code, name]) => `<li><button type="button" data-lang="${code}"><span>${code.toUpperCase()}</span>${name}</button></li>`).join('')}
      </ul>`;
    nav.appendChild(wrap);

    const btn = wrap.querySelector('.lang-current');
    const label = btn.querySelector('span');
    const mark = () => wrap.querySelectorAll('[data-lang]').forEach(b =>
      b.setAttribute('aria-current', b.dataset.lang === lang ? 'true' : 'false'));
    const close = () => { wrap.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); };
    mark();

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = wrap.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
    });
    wrap.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
      lang = b.dataset.lang;
      save(lang);
      label.textContent = lang.toUpperCase();
      mark();
      apply();
      close();
    }));
    document.addEventListener('click', e => { if (!wrap.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  buildSwitch();
  apply();

  // content rendered later from the JSON files (photos, places, films) gets translated too
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; apply(); });
  }).observe(document.body, { childList: true, subtree: true });
})();
