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
      'Creative Portfolio': 'Portafolio creativo',
      'Currently based in:': 'Actualmente con base en:',
      'Rio de Janeiro, Brazil, until September 2027.': 'Río de Janeiro, Brasil, hasta septiembre de 2027.',
      'Mexico City, Mexico.': 'Ciudad de México, México.',
      'More / Socials': 'Más / Redes',
      "Available internationally.": "Disponible a nivel internacional.",
      '© MOVUK. All rights reserved.': '© MOVUK. Todos los derechos reservados.',
      "Sending…": "Enviando…",
      "Thank you — your message has been sent.": "Gracias, tu mensaje se ha enviado.",
      "Something went wrong. Please try again.": "Algo salió mal. Inténtalo de nuevo.",
      // works
      'Photography': 'Fotografía',
      'Projects + Clients': 'Proyectos + Clientes',
      'Outdoors Club Through The Years': 'Outdoors Club a través de los años',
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
      "Born in 2005 and raised in the chaotic but beautiful Mexico City, I left everything behind at 19 and moved to Spain to study Communications and Digital Media at IE University in Madrid on a scholarship. I'm also having the opportunity to live and study in Rio de Janeiro, at ESPM University.":
        "Nací en 2005 y crecí en la caótica pero hermosa Ciudad de México. A los 19 años dejé todo atrás y me mudé a España para estudiar Comunicación y Medios Digitales en IE University, en Madrid, con una beca. También tengo la oportunidad de vivir y estudiar en Río de Janeiro, en la Universidad ESPM.",
      "My creative work began when I moved to Europe. Through videography and photography, I focus on outdoor sports, nature, culture, and the human experience, always driven by curiosity and storytelling.":
        "Mi trabajo creativo comenzó cuando me mudé a Europa. A través de la videografía y la fotografía, me enfoco en los deportes al aire libre, la naturaleza, la cultura y la experiencia humana, siempre con la curiosidad y la narración como motor.",
      "I'm currently working on my thesis documentary, THAT ALPINE FEELING, which will be produced in the Cordillera Blanca in Peru and the Bolivian Andes in mid-2027.":
        "Actualmente trabajo en mi documental de tesis, THAT ALPINE FEELING, que se producirá en la Cordillera Blanca, en Perú, y en los Andes bolivianos a mediados de 2027.",
      "Being president of my university's Outdoors Club for 3 years gave me a passion for growing communities, organizing events, and, most importantly, giving life to movements that help people enrich their lives.":
        "Estar en la presidencia del Outdoors Club de mi universidad durante 3 años me dio una pasión por hacer crecer comunidades, organizar eventos y, sobre todo, dar vida a movimientos que ayudan a las personas a enriquecer sus vidas.",
      "OCMT is my most significant project today: an international community that helps people enter the world of mountaineering, and a creative hub for mountain sports content.":
        "OCMT es hoy mi proyecto más importante: una comunidad internacional que ayuda a las personas a entrar en el mundo del montañismo y un espacio creativo para contenido de deportes de montaña.",
      "I'm now looking to build a full-time career in the audiovisual sector, and I'm open to collaborating with any brand that shares my vision.":
        "Ahora busco construir una carrera a tiempo completo en el sector audiovisual y me interesa colaborar con cualquier marca que comparta mi visión.",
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
      'Creative Portfolio': 'Portfólio criativo',
      'Currently based in:': 'Atualmente com base em:',
      'Rio de Janeiro, Brazil, until September 2027.': 'Rio de Janeiro, Brasil, até setembro de 2027.',
      'Mexico City, Mexico.': 'Cidade do México, México.',
      'More / Socials': 'Mais / Redes',
      "Available internationally.": "Disponível internacionalmente.",
      '© MOVUK. All rights reserved.': '© MOVUK. Todos os direitos reservados.',
      "Sending…": "Enviando…",
      "Thank you — your message has been sent.": "Obrigado, sua mensagem foi enviada.",
      "Something went wrong. Please try again.": "Algo deu errado. Tente novamente.",
      'Photography': 'Fotografia',
      'Projects + Clients': 'Projetos + Clientes',
      'Outdoors Club Through The Years': 'Outdoors Club ao longo dos anos',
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
      "Born in 2005 and raised in the chaotic but beautiful Mexico City, I left everything behind at 19 and moved to Spain to study Communications and Digital Media at IE University in Madrid on a scholarship. I'm also having the opportunity to live and study in Rio de Janeiro, at ESPM University.":
        "Nasci em 2005 e cresci na caótica, mas bela, Cidade do México. Aos 19 anos, deixei tudo para trás e me mudei para a Espanha para estudar Comunicação e Mídia Digital na IE University, em Madri, com uma bolsa de estudos. Também estou tendo a oportunidade de viver e estudar no Rio de Janeiro, na ESPM.",
      "My creative work began when I moved to Europe. Through videography and photography, I focus on outdoor sports, nature, culture, and the human experience, always driven by curiosity and storytelling.":
        "Meu trabalho criativo começou quando me mudei para a Europa. Por meio da videografia e da fotografia, meu foco está nos esportes ao ar livre, na natureza, na cultura e na experiência humana, sempre com a curiosidade e a narrativa como motor.",
      "I'm currently working on my thesis documentary, THAT ALPINE FEELING, which will be produced in the Cordillera Blanca in Peru and the Bolivian Andes in mid-2027.":
        "Atualmente trabalho no meu documentário de conclusão de curso, THAT ALPINE FEELING, que será produzido na Cordilheira Branca, no Peru, e nos Andes bolivianos em meados de 2027.",
      "Being president of my university's Outdoors Club for 3 years gave me a passion for growing communities, organizing events, and, most importantly, giving life to movements that help people enrich their lives.":
        "Estar na presidência do Outdoors Club da minha universidade por 3 anos me deu uma paixão por fazer comunidades crescerem, organizar eventos e, acima de tudo, dar vida a movimentos que ajudam as pessoas a enriquecer suas vidas.",
      "OCMT is my most significant project today: an international community that helps people enter the world of mountaineering, and a creative hub for mountain sports content.":
        "A OCMT é hoje meu projeto mais importante: uma comunidade internacional que ajuda as pessoas a entrar no mundo do montanhismo e um espaço criativo para conteúdo de esportes de montanha.",
      "I'm now looking to build a full-time career in the audiovisual sector, and I'm open to collaborating with any brand that shares my vision.":
        "Agora busco construir uma carreira em tempo integral no setor audiovisual e tenho interesse em colaborar com qualquer marca que compartilhe a minha visão.",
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
      'Creative Portfolio': 'Portfolio créatif',
      'Currently based in:': 'Actuellement à :',
      'Rio de Janeiro, Brazil, until September 2027.': 'Rio de Janeiro, Brésil, jusqu\'en septembre 2027.',
      'Mexico City, Mexico.': 'Mexico, Mexique.',
      'More / Socials': 'Plus / Réseaux',
      "Available internationally.": "Disponible à l'international.",
      '© MOVUK. All rights reserved.': '© MOVUK. Tous droits réservés.',
      "Sending…": "Envoi…",
      "Thank you — your message has been sent.": "Merci, votre message a bien été envoyé.",
      "Something went wrong. Please try again.": "Une erreur s'est produite. Veuillez réessayer.",
      'Photography': 'Photographie',
      'Projects + Clients': 'Projets + Clients',
      'Outdoors Club Through The Years': 'L\'Outdoors Club au fil des ans',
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
      'Behind the work: Matías Marcín.': 'Derrière le travail : Matías Marcín.',
      "Born in 2005 and raised in the chaotic but beautiful Mexico City, I left everything behind at 19 and moved to Spain to study Communications and Digital Media at IE University in Madrid on a scholarship. I'm also having the opportunity to live and study in Rio de Janeiro, at ESPM University.":
        "J'ai vu le jour en 2005 et j'ai grandi dans la chaotique mais magnifique ville de Mexico. À 19 ans, j'ai tout quitté pour m'installer en Espagne et étudier la Communication et les Médias numériques à l'IE University de Madrid, grâce à une bourse. J'ai aussi la chance de vivre et d'étudier à Rio de Janeiro, à l'université ESPM.",
      "My creative work began when I moved to Europe. Through videography and photography, I focus on outdoor sports, nature, culture, and the human experience, always driven by curiosity and storytelling.":
        "Mon travail créatif a commencé à mon arrivée en Europe. À travers la vidéographie et la photographie, je me consacre aux sports de plein air, à la nature, à la culture et à l'expérience humaine, avec la curiosité et la narration pour moteur.",
      "I'm currently working on my thesis documentary, THAT ALPINE FEELING, which will be produced in the Cordillera Blanca in Peru and the Bolivian Andes in mid-2027.":
        "Je travaille actuellement sur mon documentaire de fin d'études, THAT ALPINE FEELING, qui sera produit dans la Cordillère Blanche, au Pérou, et dans les Andes boliviennes au milieu de l'année 2027.",
      "Being president of my university's Outdoors Club for 3 years gave me a passion for growing communities, organizing events, and, most importantly, giving life to movements that help people enrich their lives.":
        "Trois ans à la présidence de l'Outdoors Club de mon université m'ont donné la passion de faire grandir des communautés, d'organiser des événements et, surtout, de donner vie à des mouvements qui aident les gens à enrichir leur vie.",
      "OCMT is my most significant project today: an international community that helps people enter the world of mountaineering, and a creative hub for mountain sports content.":
        "OCMT est aujourd'hui mon projet le plus important : une communauté internationale qui aide les gens à entrer dans le monde de l'alpinisme et un espace créatif pour les contenus de sports de montagne.",
      "I'm now looking to build a full-time career in the audiovisual sector, and I'm open to collaborating with any brand that shares my vision.":
        "Je cherche maintenant à construire une carrière à plein temps dans le secteur audiovisuel, et toute collaboration avec une marque qui partage ma vision est la bienvenue.",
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
  // The Spanish pages (es.html, es-*.html) are in Spanish for search engines and AI
  // assistants that read the HTML; people see them in English too, until they choose.
  let lang = T[saved()] ? saved() : 'en';

  // the tab title and the hidden heading of those pages (data-en holds the English one)
  const own = document.documentElement.lang;
  const fixed = own === 'en' ? [] : [...document.querySelectorAll('title[data-en], h1.sr-only[data-en]')]
    .map(el => [el, el.textContent]);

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
  window.movukApply = apply;

  function apply() {
    document.querySelectorAll(TARGETS).forEach(el => {
      if (el.dataset.en === undefined) {
        if (el.children.length) return; // only plain-text elements
        el.dataset.en = el.textContent.trim();
      }
      const text = tr(el.dataset.en);
      if (el.textContent !== text) el.textContent = text;
    });
    fixed.forEach(([el, text]) => { el.textContent = lang === own ? text : el.dataset.en; });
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
