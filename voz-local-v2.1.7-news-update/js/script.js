/* Voz Local v2.1.7 — script.js (Vanilla JS, sem dependências) */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const NEWS_KEY = 'vozlocal:noticias:v2';
  const THEME_KEY = 'vozlocal:tema';
  const CATEGORIES = ['Cidade', 'Cultura', 'Esporte', 'Educação'];

  const INITIAL_NEWS = [
    {
      id: 'noticia-aguas-do-piaui',
      title: 'Novo comunicado da Águas do Piauí',
      category: 'Cidade',
      summary: 'Manutenção no sistema de abastecimento de água de Piripiri interrompe fornecimento em bairros de Piripiri.',
      body: 'A concessionária Águas do Piauí realiza, nesta quarta-feira (23), uma manutenção no sistema de abastecimento de água de Piripiri. Em razão do serviço, o fornecimento pode ser temporariamente interrompido em bairros da cidade.\n\nSegundo a empresa, a suspensão pode afetar moradores do Centro, Fontes dos Matos, Garibaldi, Germano, Prado, Paciência, Morro da Saudade, Vila Alegre e Santa Maria.\n\nOs trabalhos tiveram início às 10h40, com previsão de conclusão às 19h. A normalização do abastecimento ocorrerá de forma gradativa, com previsão de retorno até as 21h.',
      image: 'img/aguas-do-piaui.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-09-23T16:36:00'
    },
    {
      id: 'noticia-bicicleta-gts',
      title: 'Bicicleta é encontrada e polícia procura o dono',
      category: 'Cidade',
      summary: 'Bicicleta estava na rodovia que dá acesso ao Caldeirão, perto do engancho.',
      body: 'Uma bicicleta da marca GTS, nas cores preta e verde, foi encontrada na estrada do Caldeirão, nas proximidades do balão do Engancho, próximo à rotatória, em Piripiri.\n\nO veículo foi encaminhado à Delegacia de Polícia Civil, onde permanece à disposição do proprietário. A Polícia Civil está tentando identificar o dono para realizar a devolução.\n\nQuem reconhecer a bicicleta ou souber informar quem é o proprietário pode procurar a Delegacia de Polícia Civil de Piripiri.',
      image: 'img/bicicleta-gts.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-12-04T13:40:00'
    },
    {
      id: 'noticia-chico-fogoio',
      title: 'Morre em Piripiri Chico Fogoió, aos 91 anos',
      category: 'Cidade',
      summary: 'Comerciante, vaqueiro e criador, ele tinha raízes em Cocal da Estação e chegou a Piripiri, onde construiu sua história.',
      body: 'Morreu nesta terça-feira (8), aos 91 anos, Francisco das Chagas Silva, conhecido popularmente como Chico Fogoió. Comerciante, vaqueiro e criador, ele tinha raízes em Cocal da Estação e chegou a Piripiri, onde construiu sua história e deixou sua contribuição para o comércio local e o Mercado Municipal, tendo atuado como chefe do espaço durante a gestão do ex-prefeito Odival Andrade.\n\nNascido em 4 de outubro de 1935, Chico Fogoió faleceu neste dia 8 de dezembro de 2026. O velório acontece na Capela Mortuária Campo das Palmas, em Piripiri.\n\nO sepultamento está marcado para esta quarta-feira (9), às 8h, no Cemitério Jardim da Saudade. A família agradece as manifestações de carinho e solidariedade neste momento de despedida.',
      image: 'img/chico-fogoio.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-12-08T20:13:00'
    },
    {
      id: 'noticia-senac-jovem-aprendiz',
      title: 'Senac de Piripiri reúne empresários e explica sobre o Programa Jovem Aprendiz',
      category: 'Educação',
      summary: 'Será dia 14, segunda-feira! Encontro com empresários aborda legislação, obrigações, critérios de contratação e vantagens do programa.',
      body: 'O Senac Piripiri realizará, na próxima segunda-feira, 14 de dezembro, às 14h30, um Encontro com Empresários voltado à apresentação e ao esclarecimento de informações sobre o Programa Jovem Aprendiz.\n\nA iniciativa tem como objetivo aproximar a instituição do setor empresarial, promovendo um momento de diálogo sobre a legislação, as obrigações das empresas, os critérios de contratação e as vantagens da participação no programa.\n\nO encontro contará com a participação de Gerardo Andrade, professor, especialista em Direito Trabalhista e servidor público do Tribunal Regional do Trabalho da 22ª Região – Vara do Trabalho de Piripiri, e Ienes Oliveira, gestora pedagógica do Programa Jovem Aprendiz do Senac Piripiri.',
      image: 'img/senac-jovem-aprendiz.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-12-10T08:58:00'
    },
    {
      id: 'noticia-francisco-limma',
      title: 'Livro sobre a trajetória do deputado Francisco Limma vai ser lançado',
      category: 'Cultura',
      summary: 'Nesta segunda-feira (14), reunindo relatos sobre a história pessoal, a militância social e a atuação pública do deputado estadual.',
      body: 'A trajetória de vida e a caminhada política do deputado estadual Francisco Limma (PT), vice-presidente da Assembleia Legislativa do Piauí (Alepi), são o tema do livro "Vozes Políticas – Francisco Limma", que será lançado na próxima segunda-feira (14), às 18h, no Salão Nobre Francisca Trindade.\n\nEscrito pelo jornalista e escritor Wellington Soares, o livro inaugura a coleção Vozes Políticas, da Lamparina Editora, que propõe dar espaço a personalidades da vida pública para falar sobre suas histórias, experiências e visões a respeito dos principais temas da atualidade.\n\nA obra percorre diferentes momentos da vida de Francisco Limma, desde a infância em São João do Arraial e a formação em Agronomia até o envolvimento com os movimentos sociais e a entrada na vida pública. Também aborda sua experiência como prefeito do município, a atuação na Alepi e a relação construída ao longo dos anos com organizações populares e comunidades.',
      image: 'img/francisco-limma.jpg',
      link: '',
      source: 'Piripiri Repórter',
      date: '2026-12-11T10:56:00'
    },
    {
      "id": "noticia-aula-ativismo",
      "title": "Piripiri promove aulão funcional de conscientização pelo fim da violência contra as mulheres",
      "category": "Cidade",
      "summary": "A programação da campanha dos 21 Dias de Ativismo incluiu dança funcional e capoterapia na Academia da Saúde.",
      "body": "A Prefeitura de Piripiri anunciou um aulão funcional aberto ao público para 9 de dezembro, às 17h, na Academia da Saúde, situada na Avenida Raimundo Holanda, em frente à AABB. A programação incluiu uma aula de capoterapia, prática corporal que se inspira nos movimentos e ritmos da capoeira.\n\nA ação fez parte da campanha 21 Dias de Ativismo pelo Fim da Violência e do Racismo contra as Mulheres. A iniciativa foi organizada pela Secretaria do Trabalho, Assistência e Desenvolvimento Social (SETAS), em parceria com as secretarias de Saúde (SESAM) e da Juventude, Cultura, Esporte e Turismo (SEJUCE).\n\nNo dia 8, o Conselho Municipal de Defesa dos Direitos da Mulher também promoveu uma atividade na Casa dos Conselhos. Entre os temas abordados estava a violência digital, incluindo a divulgação de imagens sem autorização e a invasão da privacidade. Nara Souza e Andréia Sanches, representantes do conselho, destacaram a importância da conscientização e da defesa dos direitos das mulheres.",
      "image": "img/aula-ativismo.jpg",
      "link": "",
      "source": "Material encaminhado ao Voz Local",
      "date": "2026-12-22T19:00:00"
    },
    {
      "id": "noticia-copa-maria-bonita",
      "title": "Piripiri FC avança às semifinais da Copa Maria Bonita 2026",
      "category": "Esporte",
      "summary": "Com quatro pontos, a equipe piauiense garantiu a liderança do Grupo B e a classificação para o mata-mata.",
      "body": "O Piripiri FC assegurou uma vaga nas semifinais da Copa Maria Bonita de 2026. A equipe terminou a primeira fase com quatro pontos e ficou na liderança do Grupo B.\n\nA posição foi confirmada após o Sampaio Corrêa vencer o Vitória por 7 a 0 na terceira rodada da chave. O resultado também garantiu a classificação do time maranhense.\n\nNo momento da notícia original, o Piripiri aguardava o fim da fase de grupos para descobrir seu adversário na semifinal da competição regional, equivalente à Copa do Nordeste da categoria.",
      "image": "img/copa-maria-bonita.jpg",
      "link": "",
      "source": "Material encaminhado ao Voz Local",
      "date": "2026-12-22T19:00:00"
    },
    {
      "id": "noticia-florenilson-espanha",
      "title": "Atleta de Piripiri assina com clube da Espanha",
      "category": "Esporte",
      "summary": "O zagueiro Florenilson Amaral acertou sua ida para o Safor FC, de Valência, para a temporada de 2027.",
      "body": "O futebol de Piripiri ganhou uma oportunidade de projeção internacional com a contratação de Florenilson Amaral pelo Safor FC, de Valência, na Espanha. O zagueiro, formado nas categorias de base locais e ligado ao 4 de Julho, assinou para disputar a temporada de 2027 no clube espanhol.\n\nEntre as conquistas de sua trajetória estão os títulos sub-17 pelo CAP e sub-20 pelo Fluminense-PI. Em setembro de 2026, Florenilson havia sido anunciado como reforço do 4 de Julho para a Série B do Campeonato Piauiense.\n\nA transferência representa uma nova etapa na carreira do jogador, que levará a experiência adquirida no futebol piauiense para a Europa.",
      "image": "img/florenilson-amaral.png",
      "link": "",
      "source": "Material encaminhado ao Voz Local",
      "date": "2026-12-22T19:00:00"
    },
    {
      "id": "noticia-natal-dos-sonhos",
      "title": "Natal dos Sonhos reúne famílias na Praça da Bandeira",
      "category": "Cultura",
      "summary": "A abertura das celebrações natalinas em Piripiri aconteceu em 12 de dezembro, com iluminação, música e personagens infantis.",
      "body": "A Praça da Bandeira recebeu centenas de famílias na noite de 12 de dezembro para a abertura do Natal dos Sonhos, promovido pela Prefeitura de Piripiri. O espaço ganhou iluminação especial e programação voltada ao público infantil e às famílias.\n\nA prefeita Jôve Oliveira Monteiro realizou o acendimento oficial das luzes. Música, personagens infantis e a participação dos moradores marcaram o início das comemorações natalinas na cidade.",
      "image": "img/natal-dos-sonhos.jpg",
      "link": "",
      "source": "Material encaminhado ao Voz Local",
      "date": "2026-12-22T19:00:00"
    },
    {
      "id": "noticia-alip-apresentacoes",
      "title": "ALIP encerra programação com apresentações culturais de estudantes",
      "category": "Educação",
      "summary": "O projeto de leitura da rede municipal de Piripiri reuniu estudantes, educadores e famílias entre 15 e 18 de dezembro.",
      "body": "A Secretaria Municipal de Educação de Piripiri encerrou as atividades do ALIP (Alunos Lendo, Interpretando e Produzindo) na Praça da Bandeira. Durante quatro dias, de 15 a 18 de dezembro, o projeto integrou a programação do Natal dos Sonhos e promoveu apresentações culturais e atividades relacionadas à leitura.\n\nEstudantes da rede municipal apresentaram encenações, trabalhos sobre literatura brasileira e produções preparadas pelas comunidades escolares. A iniciativa aproximou famílias e professores e valorizou a criatividade dos alunos.\n\nSegundo a secretária municipal de Educação, Tânia Monteiro, a programação mobilizou as 53 escolas de Piripiri e reuniu 40 apresentações artísticas, demonstrando o trabalho desenvolvido pela rede municipal.",
      "image": "img/alip-apresentacoes.jpg",
      "link": "",
      "source": "Material encaminhado ao Voz Local",
      "date": "2026-12-22T19:00:00"
    }
  ];

  /* Notícias iniciais e publicações locais: cada edição é registrada uma vez. */
  function readStorage(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }

  function loadNews() {
    const saved = readStorage(NEWS_KEY, null);
    if (saved && Array.isArray(saved.items) && Array.isArray(saved.known)) {
      return saved;
    }
    // Migração da v1.3.4: IDs já exibidos não devem voltar após exclusão.
    const old = readStorage('vozlocal:noticias', []);
    const legacy = readStorage('vozlocal:v1.3:seeded', null) === 1;
    const previousIds = [
      'noticia-aguas-do-piaui', 'noticia-bicicleta-gts', 'noticia-chico-fogoio',
      'noticia-senac-jovem-aprendiz', 'noticia-francisco-limma'
    ];
    return { items: Array.isArray(old) ? old : [], known: legacy ? previousIds : [] };
  }

  /* ---------- Utilidades ---------- */
  const isUrl = (v) => {
    try { const u = new URL(v); return u.protocol === 'http:' || u.protocol === 'https:'; } catch (e) { return false; }
  };
  const fmtDate = (iso) => new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  /* ---------- 5. Feedback visual (toast) ---------- */
  function toast(message, type) {
    const box = $('#toasts');
    if (!box) return;
    const isError = type === 'error';
    const t = el('div', 'ui icon message ' + (isError ? 'negative' : 'positive'));
    t.setAttribute('role', isError ? 'alert' : 'status');
    t.appendChild(el('i', (isError ? 'exclamation triangle' : 'check circle') + ' icon'));
    t.appendChild(el('div', 'content', message));
    box.appendChild(t);
    setTimeout(() => {
      t.classList.add('leaving');
      setTimeout(() => t.remove(), 150);
    }, 4500);
  }

  /* ---------- Validação genérica ---------- */
  // rules: [elemento, funçãoDeTeste(valorLimpo), mensagemDeErro]
  function validate(rules) {
    let first = null;
    rules.forEach(([input, ok, msg]) => {
      const bad = !ok(input.value.trim());
      const field = input.closest('.field');
      if (field) field.classList.toggle('error', bad);
      input.setAttribute('aria-invalid', String(bad));
      if (bad && !first) first = { input, msg };
    });
    if (first) { toast(first.msg, 'error'); first.input.focus(); return false; }
    return true;
  }
  document.addEventListener('input', (e) => {
    const field = e.target.closest && e.target.closest('.field.error');
    if (field) field.classList.remove('error');
    if (e.target.removeAttribute) e.target.removeAttribute('aria-invalid');
  });
  const required = (v) => v.length > 0;
  const minLen = (n) => (v) => v.length >= n;
  const optionalUrl = (v) => !v || isUrl(v);
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  /* ---------- about.html: envio sem redirecionamento ---------- */
  const contactForm = $('#contactForm');
  if (contactForm) {
    const submitBtn = $('button[type="submit"]', contactForm);
    const status = $('#contactStatus');
    const defaultLabel = submitBtn.textContent;
    let sending = false;

    function contactFeedback(message, type) {
      status.textContent = message;
      status.hidden = !message;
      status.className = message ? 'ui ' + (type === 'error' ? 'negative ' : type === 'success' ? 'positive ' : '') + 'message' : '';
      if (type) toast(message, type === 'error' ? 'error' : undefined);
    }

    contactForm.addEventListener('submit', async (e) => {
      // Evita a navegação padrão mesmo quando o envio falhar.
      e.preventDefault();
      if (sending) return;

      const ctName = $('#ctName');
      const ctEmail = $('#ctEmail');
      const ctSubject = $('#ctSubject');
      const ctMessage = $('#ctMessage');

      if (!validate([
        [ctName, minLen(3), 'Informe seu nome completo.'],
        [ctEmail, emailOk, 'Informe um e-mail válido.'],
        [ctSubject, required, 'Selecione o assunto.'],
        [ctMessage, minLen(10), 'A mensagem precisa ter pelo menos 10 caracteres.']
      ])) {
        contactFeedback('Confira os campos destacados antes de enviar.');
        return;
      }

      sending = true;
      submitBtn.disabled = true;
      submitBtn.classList.add('loading');
      submitBtn.textContent = 'Enviando...';
      contactForm.setAttribute('aria-busy', 'true');
      contactFeedback('Enviando sua mensagem...');

      try {
        const formData = new FormData(contactForm);
        formData.set('_subject', `[Voz Local] ${ctSubject.value} — ${ctName.value.trim()}`);
        const resp = await fetch(contactForm.action, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: formData
        });
        const data = await resp.json().catch(() => null);
        const errors = data && Array.isArray(data.errors) ? data.errors : [];
        if (!resp.ok || !data || data.ok === false || errors.length) {
          const detail = errors.map(item => item.message).filter(Boolean).join(' ');
          throw new Error(resp.status === 429
            ? 'Muitos envios. Aguarde um pouco antes de tentar novamente.'
            : detail || 'Não foi possível confirmar o envio da mensagem. Confira os dados e tente novamente.');
        }

        contactForm.reset();
        contactFeedback('Mensagem enviada com sucesso! Obrigado pelo contato.', 'success');
      } catch (err) {
        const message = err instanceof TypeError
          ? 'Não foi possível conectar ao Formspree. Confira sua conexão e tente novamente.'
          : err.message || 'Não foi possível enviar a mensagem.';
        contactFeedback(message, 'error');
      } finally {
        sending = false;
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.textContent = defaultLabel;
        contactForm.removeAttribute('aria-busy');
      }
    });

    // Só permite enviar depois que o evento de envio assíncrono está ativo.
    contactFeedback('');
    submitBtn.disabled = false;
  }

  const state = loadNews();
  function saveNews() {
    try {
      localStorage.setItem(NEWS_KEY, JSON.stringify(state));
      return true;
    } catch { return false; }
  }
  INITIAL_NEWS.forEach((news) => {
    const existing = state.items.findIndex((item) => item.id === news.id);
    if (existing !== -1) {
      state.items[existing] = news;
    } else if (!state.known.includes(news.id)) {
      state.items.push(news);
    }
    if (!state.known.includes(news.id)) state.known.push(news.id);
  });
  state.items.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveNews();

  /* ---------- 6. Tema claro/escuro (nas 3 páginas) ---------- */
  const themeBtn = $('#themeToggle');
  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.classList.toggle('light', !dark);
    document.body.classList.toggle('dark', dark);
    document.body.classList.toggle('light', !dark);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#242422' : '#d3c1a2');
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(dark));
      const label = dark ? 'Mudar para modo claro' : 'Mudar para modo escuro';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
      const icon = $('i', themeBtn);
      if (icon) icon.className = (dark ? 'sun' : 'moon') + ' icon';
      const themeLabel = $('.theme-label', themeBtn);
      if (themeLabel) themeLabel.textContent = dark ? 'Claro' : 'Escuro';
    }
  }
  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) { /* ignora */ }
  applyTheme(savedTheme === 'dark');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const dark = !document.body.classList.contains('dark');
      applyTheme(dark);
      try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (e) { /* ignora */ }
    });
  }

  /* Data da edição e retorno suave ao topo. */
  const editionDate = $('#editionDate');
  if (editionDate) {
    const now = new Date();
    const zone = 'America/Sao_Paulo';
    editionDate.textContent = new Intl.DateTimeFormat('pt-BR', {
      timeZone: zone, day: 'numeric', month: 'long', year: 'numeric'
    }).format(now);
    editionDate.dateTime = new Intl.DateTimeFormat('sv-SE', {
      timeZone: zone, day: '2-digit', month: '2-digit', year: 'numeric'
    }).format(now);
  }

  const brand = $('.brand');
  const topButton = $('#backToTop');
  // Os links de topo usam a âncora #topo e o scroll-behavior do CSS.
  // Apenas fechamos o menu mobile, sem interferir na rolagem nativa.
  [topButton, document.body.classList.contains('home-page') ? brand : null]
    .filter(Boolean).forEach((link) => link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      closeMenu();
    }));

  // Mede o masthead quando a tela ou a fonte muda. A barra compacta
  // fixa no topo por CSS, sem listeners de rolagem.
  const headerIntro = $('#headerIntro');
  const siteHeader = $('.site-header');
  if (headerIntro && siteHeader) {
    const measureIntro = () => {
      siteHeader.style.setProperty('--intro-height', headerIntro.getBoundingClientRect().height + 'px');
    };
    measureIntro();
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(measureIntro);
      observer.observe(headerIntro);
    } else {
      window.addEventListener('resize', measureIntro, { passive: true });
      document.fonts?.ready.then(measureIntro);
    }
  }

  /* ---------- 1. Menu responsivo (classList.toggle) ---------- */
  const menuBtn = $('#menuToggle');
  const nav = $('#mainNav');
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove('open');
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Abrir menu');
      $('i', menuBtn).className = 'bars icon';
    }
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      const icon = $('i', menuBtn);
      if (icon) icon.className = (open ? 'close' : 'bars') + ' icon';
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        closeMenu();
        const icon = $('i', menuBtn);
        if (icon) icon.className = 'bars icon';
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
  matchMedia('(min-width: 1024px)').addEventListener('change', closeMenu);

  /* ---------- Imagem/placeholder reutilizáveis ---------- */
  function placeholder(cls, iconName) {
    const ph = el('div', cls + ' ph');
    ph.appendChild(el('i', (iconName || 'newspaper outline') + ' big icon'));
    return ph;
  }
  function buildImage(news, cls) {
    if (!news.image) return placeholder(cls);
    const img = el('img', cls);
    img.src = news.image;
    img.alt = news.title;
    img.loading = 'lazy';
    img.addEventListener('error', () => img.replaceWith(placeholder(cls)));
    return img;
  }

  /* ---------- Card de notícia (createElement + appendChild) ---------- */
  function createCard(n) {
    const href = 'article.html?id=' + encodeURIComponent(n.id);
    const card = el('article', 'ui card news-card');
    card.dataset.id = n.id;
    card.dataset.category = n.category;

    const media = el('a', 'card-media');
    media.href = href;
    media.setAttribute('aria-label', 'Abrir notícia: ' + n.title);
    media.appendChild(buildImage(n, 'card-img'));

    const body = el('div', 'content');
    const meta = el('div', 'card-meta');
    meta.appendChild(el('span', 'ui tiny label cat-label', n.category));
    const time = el('time', '', fmtDate(n.date));
    time.dateTime = n.date;
    meta.appendChild(time);
    if (n.source) meta.appendChild(el('span', 'card-source', n.source));
    const h = el('h3', 'header headline');
    const link = el('a', '', n.title);
    link.href = href;
    h.appendChild(link);
    body.appendChild(meta);
    body.appendChild(h);
    body.appendChild(el('p', 'description', n.summary));

    const extra = el('div', 'extra content');
    const read = el('a', 'ui mini basic button', 'Ler notícia');
    read.href = href;
    extra.appendChild(read);
    if (isUrl(n.link)) {
      const src = el('a', 'ui mini basic button', 'Fonte original');
      src.href = n.link;
      src.target = '_blank';
      src.rel = 'noopener noreferrer';
      extra.appendChild(src);
    }

    card.appendChild(media);
    card.appendChild(body);
    card.appendChild(extra);
    return card;
  }

  /* ---------- Página inicial ---------- */
  const grid = $('#noticias');
  if (grid) {
    const emptyState = $('#emptyState');
    const removeBtn = $('#removeLastNews');

    /* 3. Filtro de editorias */
    const updateEmpty = () => {
      const cards = $$('.news-card', grid);
      const visible = cards.filter((c) => !c.hidden).length;
      if (emptyState) {
        emptyState.hidden = visible > 0;
        const msg = $('.content', emptyState);
        if (msg) msg.textContent = cards.length === 0
          ? 'Nenhuma notícia publicada ainda. Use o painel lateral para publicar a primeira.'
          : 'Nenhuma notícia nesta editoria ainda.';
      }
      if (removeBtn) removeBtn.disabled = state.items.length === 0;
      cards.filter((c) => !c.hidden).forEach((c, i) => c.classList.toggle('editorial-row', i >= 3));
    };
    function applyFilter(cat) {
      $$('.news-card', grid).forEach((c) => { c.hidden = !(cat === 'Todas' || c.dataset.category === cat); });
      $$('[data-filter]').forEach((b) => {
        const on = b.dataset.filter === cat;
        b.classList.toggle('active', on);
        if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(on));
        else if (on) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
      const home = $('[data-home]');
      if (home) {
        home.classList.toggle('active', cat === 'Todas');
        if (cat === 'Todas') home.setAttribute('aria-current', 'page');
        else home.removeAttribute('aria-current');
      }
      updateEmpty();
    }
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-filter]');
      if (!trigger) return;
      e.preventDefault();
      applyFilter(trigger.dataset.filter);
      const target = $('#titNoticias');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    /* 2. Carrossel automático com indicadores (setInterval) */
    const heroImg = $('#heroImg');
    const heroPh = $('#heroPh');
    const heroCat = $('#heroCat');
    const heroTitle = $('#heroTitle');
    const heroSummary = $('#heroSummary');
    const heroLink = $('#heroLink');
    const heroDots = $('#heroDots');
    const heroBox = $('#hero');
    const heroProgressBar = $('#heroProgressBar');
    const INTERVAL_MS = 5000;
    heroBox.style.setProperty('--hero-duration', INTERVAL_MS + 'ms');
    let slides = [];
    let idx = 0;
    let timer = null;

    function resetProgress() {
      if (!heroProgressBar) return;
      heroProgressBar.classList.remove('running');
      if (slides.length > 1) {
        void heroProgressBar.offsetWidth;
        heroProgressBar.classList.add('running');
      }
    }
    function showSlide(i) {
      if (!slides.length) return;
      idx = i;
      const n = slides[i];
      // Uma camada temporária da foto anterior suaviza a passagem,
      // sem bloquear a leitura, sem duplicar IDs e sem alterar a foto original.
      $('.hero-outgoing', heroBox)?.remove();
      if (n.image && !heroImg.hidden &&
          heroImg.complete && heroImg.naturalWidth && heroImg.getAttribute('src') !== n.image) {
        const outgoing = heroImg.cloneNode(false);
        outgoing.removeAttribute('id');
        outgoing.alt = '';
        outgoing.setAttribute('aria-hidden', 'true');
        outgoing.classList.add('hero-outgoing');
        heroImg.parentElement.appendChild(outgoing);
        setTimeout(() => outgoing.remove(), 650);
      }
      if (n.image) {
        heroImg.onerror = () => { heroImg.hidden = true; heroPh.hidden = false; };
        heroImg.setAttribute('src', n.image);
        heroImg.alt = n.title;
        heroImg.hidden = false;
        heroPh.hidden = true;
      } else {
        heroImg.hidden = true;
        heroPh.hidden = false;
      }
      heroCat.textContent = n.category;
      heroTitle.textContent = n.title;
      heroSummary.textContent = n.summary;
      heroLink.href = 'article.html?id=' + encodeURIComponent(n.id);
      heroLink.hidden = false;
      $('.hero-text').animate?.([
        { opacity: .4, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 500, easing: 'cubic-bezier(.2,.65,.3,1)' });
      $$('.dot', heroDots).forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      resetProgress();
      const nextImage = slides[(idx + 1) % slides.length]?.image;
      if (slides.length > 1 && nextImage && typeof Image !== 'undefined') {
        const preload = new Image();
        preload.src = nextImage;
      }
    }
    function stopTimer() {
      clearInterval(timer);
      timer = null;
      if (heroBox) heroBox.classList.add('paused');
    }
    function startTimer() {
      clearInterval(timer);
      timer = null;
      if (document.hidden || heroLink.matches(':focus-visible')) { stopTimer(); return; }
      heroBox.classList.remove('paused');
      if (slides.length > 1) {
        resetProgress();
        timer = setInterval(() => showSlide((idx + 1) % slides.length), INTERVAL_MS);
      }
    }
    function buildHero() {
      const sourceList = state.items;
      slides = sourceList.slice(-5).reverse();
      heroDots.textContent = '';
      heroProgressBar.parentElement.hidden = slides.length < 2;
      heroDots.parentElement.hidden = slides.length < 2;
      if (!slides.length) {
        stopTimer();
        if (heroProgressBar) heroProgressBar.classList.remove('running');
        heroImg.hidden = true;
        heroPh.hidden = false;
        heroCat.textContent = 'Destaques';
        heroTitle.textContent = 'Destaques do dia';
        heroSummary.textContent = 'Os destaques do portal aparecem aqui. Publique notícias pelo painel lateral.';
        heroLink.hidden = true;
        return;
      }
      slides.forEach((n, k) => {
        const dot = el('button', 'dot');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Ir para o destaque ' + (k + 1));
        dot.addEventListener('click', () => { showSlide(k); startTimer(); });
        heroDots.appendChild(dot);
      });
      showSlide(0);
      startTimer();
    }
    // O mouse sobre os destaques não interrompe a rotação.
    // Pausa o link quando focalizado pelo teclado, evitando trocar o destino.
    heroLink.addEventListener('focus', () => {
      if (heroLink.matches(':focus-visible')) stopTimer();
    });
    heroLink.addEventListener('blur', () => setTimeout(startTimer, 0));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopTimer();
      else startTimer();
    });

    /* 4. Publicação dinâmica de notícias */
    const refresh = () => { buildHero(); updateEmpty(); };
    const initialList = state.items;
    grid.textContent = '';
    initialList.slice().reverse().forEach((n) => grid.appendChild(createCard(n)));

    const form = $('#newsForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = $('#nTitle'), category = $('#nCategory'), summary = $('#nSummary'), body = $('#nBody'), image = $('#nImage'), link = $('#nLink');
      const ok = validate([
        [title, minLen(5), 'Informe um título com pelo menos 5 caracteres.'],
        [category, (v) => CATEGORIES.includes(v), 'Selecione uma categoria.'],
        [summary, minLen(20), 'O resumo precisa ter pelo menos 20 caracteres.'],
        [body, minLen(50), 'O texto completo precisa ter pelo menos 50 caracteres.'],
        [image, optionalUrl, 'A URL da imagem deve começar com http:// ou https://.'],
        [link, optionalUrl, 'O link da notícia deve começar com http:// ou https://.']
      ]);
      if (!ok) return;
      const news = {
        id: Date.now().toString(36),
        title: title.value.trim(),
        category: category.value,
        summary: summary.value.trim(),
        body: body.value.trim(),
        image: image.value.trim(),
        link: link.value.trim(),
        source: $('#nSource').value.trim(),
        date: new Date().toISOString()
      };
      state.items.push(news);
      const saved = saveNews();
      grid.appendChild(createCard(news));
      grid.prepend(grid.lastElementChild);
      form.reset();
      refresh();
      applyFilter('Todas');
      toast(saved ? 'Notícia publicada com sucesso neste navegador!' : 'Notícia publicada, mas o navegador não permitiu salvar.', saved ? undefined : 'error');
    });


    removeBtn.addEventListener('click', () => {
      const last = state.items.pop();
      if (!last) { toast('Não há notícia para remover.', 'error'); return; }
      const saved = saveNews();
      const card = grid.querySelector('[data-id="' + last.id + '"]');
      if (card) grid.removeChild(card);
      refresh();
      toast(saved ? 'Última notícia removida.' : 'Removida nesta sessão; não foi possível salvar.', saved ? undefined : 'error');
    });

    buildHero();
    const q = new URLSearchParams(window.location.search).get('cat');
    applyFilter(CATEGORIES.includes(q) ? q : 'Todas');
  }

  /* ---------- article.html ---------- */
  const articleRoot = $('#articleRoot');
  if (articleRoot) {
    const id = new URLSearchParams(window.location.search).get('id');
    const all = state.items;
    const news = all.find((n) => n.id === id);
    if (news) {
      document.title = news.title + ' — Voz Local';
      $('#articleEmpty').hidden = true;
      articleRoot.hidden = false;
      $('.comments-section').hidden = false;
      $('#artCategory').textContent = news.category;
      $('#artTitle').textContent = news.title;
      if (news.summary) {
        const subtitle = $('#artSubtitle');
        subtitle.textContent = news.summary;
        subtitle.hidden = false;
      }
      const time = $('#artDate');
      time.textContent = fmtDate(news.date);
      time.dateTime = news.date;
      const img = $('#artImg');
      if (news.image) {
        img.addEventListener('error', () => { img.hidden = true; $('#artPh').hidden = false; });
        img.src = news.image;
        img.alt = news.title;
        img.hidden = false;
        $('#artPh').hidden = true;
      }
      if (news.source) {
        const origin = $('#artOrigin');
        origin.textContent = ' · Fonte: ' + news.source;
        origin.hidden = false;
      }
      const fullText = (news.body || news.summary || '').trim();
      fullText.split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).forEach((paragraph) => {
        $('#artBody').appendChild(el('p', '', paragraph.trim()));
      });
      if (isUrl(news.link)) {
        const src = $('#artSource');
        src.href = news.link;
        src.hidden = false;
      }
    }
    const related = all.filter((n) => n.id !== id).slice(-5).reverse();
    const relList = $('#relatedList');
    $('#relatedEmpty').hidden = related.length > 0;
    related.forEach((n) => {
      const a = el('a');
      a.href = 'article.html?id=' + encodeURIComponent(n.id);
      a.appendChild(el('span', '', n.title));
      a.appendChild(el('small', '', n.category + ' · ' + fmtDate(n.date)));
      relList.appendChild(a);
    });

    /* 4 e 5. Comentários dinâmicos */
    const cForm = $('#commentForm');
    const cList = $('#commentList');
    const cCount = $('#commentCount');
    const cEmpty = $('#noComments');
    const sync = () => {
      const total = cList.children.length;
      cCount.textContent = String(total);
      cEmpty.hidden = total > 0;
    };
    cForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#cName'), text = $('#cText');
      if (!validate([
        [name, minLen(2), 'Informe seu nome (mínimo 2 caracteres).'],
        [text, minLen(3), 'Escreva um comentário com pelo menos 3 caracteres.']
      ])) return;
      const item = el('div', 'comment');
      item.appendChild(el('span', 'c-avatar', name.value.trim().charAt(0).toUpperCase()));
      const content = el('div', 'content');
      const head = el('div');
      head.appendChild(el('span', 'author', name.value.trim()));
      head.appendChild(el('span', 'when', new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })));
      content.appendChild(head);
      content.appendChild(el('div', 'text', text.value.trim()));
      item.appendChild(content);
      cList.appendChild(item);
      cForm.reset();
      sync();
      toast('Comentário publicado!');
    });
    $('#removeLastComment').addEventListener('click', () => {
      const last = cList.lastElementChild;
      if (!last) { toast('Não há comentário para remover.', 'error'); return; }
      cList.removeChild(last);
      sync();
      toast('Último comentário removido.');
    });
    sync();
  }

  /* Accordion de FAQ (opção 4B) */
  $$('.ui.accordion .title').forEach((title) => {
    title.addEventListener('click', () => {
      const panel = title.nextElementSibling;
      const open = title.classList.toggle('active');
      if (panel) {
        panel.classList.toggle('active', open);
        panel.inert = !open;
      }
      title.setAttribute('aria-expanded', String(open));
    });
  });
})();
