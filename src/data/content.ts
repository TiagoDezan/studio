export const LANGS = ['pt', 'es', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const langPath: Record<Lang, string> = { pt: '/', es: '/es/', en: '/en/' };
export const langLabel: Record<Lang, string> = { pt: 'PT', es: 'ES', en: 'EN' };
export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', es: 'es', en: 'en' };

type L = Record<Lang, string>;

export interface Project {
  id: string;
  kind: 'client' | 'own';
  name: string;
  client?: string;
  tag: L;
  summary: L;
  stack: string[];
  image: string;
  imageFit?: 'cover' | 'contain';
  /** background behind a logo-style image (used with imageFit: 'contain') */
  imageBg?: string;
  url?: string;
  urlLabel?: L;
  status?: L;
  /** longer text shown in the project window (falls back to nothing; the summary is always shown) */
  details?: L;
  /** extra screenshots/photos shown in the project window */
  gallery?: string[];
  appStore?: string;
  googlePlay?: string;
  /** privacy policy: a slug of src/data/policies (served at /policies/<slug>) or a full URL.
   *  When empty, /policies/<slug-of-the-name> is used if it exists. */
  policy?: string;
}

export const projects: Project[] = [
  {
    id: 'semilla',
    kind: 'client',
    name: 'Iglesia Semilla de Vida',
    client: 'Iglesia Semilla de Vida · España',
    tag: { pt: 'Aplicativo + web', es: 'App + web', en: 'App + web' },
    summary: {
      pt: 'O site da igreja e o Sistema de Gestión Eclesiástica, que cuida de membros, tesouraria com relatórios em PDF e permissões por cargo. Tem app nativo para iPhone e roda em produção todos os dias.',
      es: 'La web de la iglesia y el Sistema de Gestión Eclesiástica, que gestiona miembros, tesorería con informes en PDF y permisos por cargo. Tiene app nativa para iPhone y funciona en producción a diario.',
      en: "The church's website and the Sistema de Gestión Eclesiástica, which runs member records, treasury with PDF reports and role-based access. It ships with a native iPhone app and runs in production every day.",
    },
    stack: ['React', 'Supabase', 'SwiftUI', 'Docker'],
    image: '/projects/semilla-logo.svg',
    imageFit: 'contain',
    imageBg: '#3e4c59',
    url: 'https://semilladevida.org.es',
    appStore: '#',
    urlLabel: { pt: 'Ver o site', es: 'Ver la web', en: 'Visit site' },
  },
  {
    id: 'reunio',
    kind: 'client',
    name: 'Reunio',
    client: 'SaaS para igrejas',
    tag: { pt: 'SaaS multi-igreja', es: 'SaaS multi-iglesia', en: 'Multi-church SaaS' },
    summary: {
      pt: 'Gestão de igrejas na web, iOS e Android: membros, tesouraria completa, notificações push, espanhol e português e modo escuro. Nasceu do Sistema de Gestión Eclesiástica da Semilla de Vida e hoje atende várias igrejas.',
      es: 'Gestión de iglesias en web, iOS y Android: miembros, tesorería completa, notificaciones push, español y portugués y modo oscuro. Nació del Sistema de Gestión Eclesiástica de Semilla de Vida y hoy da servicio a varias iglesias.',
      en: 'Church management on web, iOS and Android: members, full treasury, push notifications, Spanish and Portuguese, and dark mode. It grew out of the Semilla de Vida Sistema de Gestión Eclesiástica and now serves several churches.',
    },
    stack: ['React', 'TypeScript', 'Supabase', 'SwiftUI', 'PWA'],
    image: '/projects/reunio-1.webp',
    url: 'https://reunio.app',
    appStore: '#',
    googlePlay: '#',
    urlLabel: { pt: 'Conhecer o Reunio', es: 'Conocer Reunio', en: 'Discover Reunio' },
  },
  {
    id: 'levita',
    kind: 'own',
    name: 'Levita',
    tag: { pt: 'Gestão de louvor · iPhone, iPad e Android', es: 'Gestión de alabanza · iPhone, iPad y Android', en: 'Worship planner · iPhone, iPad & Android' },
    summary: {
      pt: 'O braço de música do Reunio: escalas por função, setlist e cifra no tom do culto, modo palco com rolagem e metrônomo, ensaios, avisos e afinador. Funciona sem internet e a assinatura é por igreja.',
      es: 'El brazo musical de Reunio: turnos por función, setlist y cifrado en el tono del culto, modo escenario con desplazamiento y metrónomo, ensayos, avisos y afinador. Funciona sin internet y la suscripción es por iglesia.',
      en: "Reunio's music arm: schedules by role, setlists and chord charts in the service key, stage mode with auto-scroll and metronome, rehearsals, announcements and a tuner. Works offline, with one subscription per church.",
    },
    details: {
      pt: 'Cada pessoa recebe o convite da escala no app e confirma, recusa com um motivo ou pede troca, e o Levita sugere primeiro quem está disponível e tocou menos. Cole uma cifra de qualquer lugar e ele reconhece acordes, seções e tom; transponha com um toque ou veja só a letra ou os graus.\n\nNo palco, cifra grande, rolagem automática e metrônomo no andamento da música. Planos Grátis, Essential e Pro, com PDFs de partitura e áudios de referência no Pro.',
      es: 'Cada persona recibe la invitación al turno en la app y confirma, rechaza con un motivo o pide un cambio, y Levita sugiere primero a quien está disponible y tocó menos. Pega un cifrado de cualquier sitio y reconoce acordes, secciones y tono; transpón con un toque o muestra solo la letra o los grados.\n\nEn el escenario, cifrado grande, desplazamiento automático y metrónomo al tempo de la canción. Planes Gratis, Essential y Pro, con PDFs de partituras y audios de referencia en Pro.',
      en: 'Everyone gets their schedule invite in the app and can confirm, decline with a reason or ask for a swap, and Levita suggests available people who played least first. Paste a chart from anywhere and it picks up chords, sections and key; transpose with one tap or show lyrics only or Nashville numbers.\n\nOn stage: a large chart, auto-scroll and a metronome at the song tempo. Free, Essential and Pro plans, with sheet music PDFs and reference audio on Pro.',
    },
    stack: ['SwiftUI', 'Kotlin', 'Jetpack Compose', 'Supabase', 'StoreKit'],
    image: '/projects/levita-logo.svg',
    imageFit: 'contain',
    imageBg: '#0A0F14',
    gallery: ['/projects/levita-1.webp', '/projects/levita-2.webp', '/projects/levita-3.webp', '/projects/levita-4.webp', '/projects/levita-5.webp', '/projects/levita-6.webp', '/projects/levita-7.webp'],
    policy: 'levita',
    status: { pt: 'Em testes no TestFlight', es: 'En pruebas en TestFlight', en: 'In TestFlight beta' },
  },
  {
    id: 'nexus',
    kind: 'own',
    name: 'Nexus: Last Signal',
    tag: { pt: 'RPG de ação · iPhone e iPad', es: 'RPG de acción · iPhone y iPad', en: 'Action RPG · iPhone & iPad' },
    summary: {
      pt: 'Ano 2479. Um sinal chega da primeira colônia perdida e o Nexus deixa de ser um portal para virar uma prisão. Pixel art 3/4, combate híbrido e 8 capítulos.',
      es: 'Año 2479. Llega una señal de la primera colonia perdida y el Nexus deja de ser un portal para convertirse en una prisión. Pixel art 3/4, combate híbrido y 8 capítulos.',
      en: 'Year 2479. A signal arrives from the first lost colony, and the Nexus turns out to be a prison, not a gate. 3/4 pixel art, hybrid combat and 8 chapters.',
    },
    stack: ['Swift', 'SpriteKit', 'CloudKit'],
    image: '/projects/nexus-last-signal.svg',
    gallery: ['/projects/nexus-1.webp', '/projects/nexus-2.webp', '/projects/nexus-4.webp', '/projects/nexus-5.webp', '/projects/nexus-3.webp', '/projects/nexus-6.webp'],
    policy: 'nexus-last-signal',
    status: { pt: 'Em desenvolvimento', es: 'En desarrollo', en: 'In development' },
  },
  {
    id: 'zero',
    kind: 'own',
    name: 'Operação: Zero Absoluto',
    tag: { pt: 'Jogo educativo · 7 a 12 anos', es: 'Juego educativo · 7 a 12 años', en: 'Learning game · ages 7–12' },
    summary: {
      pt: 'Espiões mirins salvam a rede mundial de uma IA rebelde hackeando firewalls com matemática. 300 missões, dificuldade adaptativa e painel para os pais. Sem anúncios.',
      es: 'Pequeños espías salvan la red mundial de una IA rebelde hackeando cortafuegos con matemáticas. 300 misiones, dificultad adaptativa y panel para padres. Sin anuncios.',
      en: "Young spies save the world's network from a rogue AI by hacking firewalls with math. 300 missions, adaptive difficulty and a parents' dashboard. No ads.",
    },
    stack: ['Swift', 'SwiftUI', 'SpriteKit'],
    image: '/projects/zero-absoluto-1.webp',
    gallery: ['/projects/zero-absoluto-1.webp', '/projects/zero-absoluto-2.webp'],
    policy: 'https://tiagodezan.github.io/games_policy/zero-absoluto/',
    appStore: '#',
    url: 'https://tiagodezan.github.io/games_policy/zero-absoluto/',
    urlLabel: { pt: 'Mais informações', es: 'Más información', en: 'More info' },
  },
  {
    id: 'blockquest',
    kind: 'own',
    name: 'Block Quest',
    tag: { pt: 'Puzzle 3D · iPhone e iPad', es: 'Puzle 3D · iPhone y iPad', en: '3D puzzle · iPhone & iPad' },
    summary: {
      pt: 'Encaixe peças num tabuleiro 8×8, limpe linhas e cumpra a missão de cada fase em cinco mundos. Gerador de peças justo e um robô que testa cada nível. Sem anúncios, sem cronômetro.',
      es: 'Encaja piezas en un tablero de 8×8, limpia filas y cumple la misión de cada nivel en cinco mundos. Generador de piezas justo y un robot que prueba cada nivel. Sin anuncios, sin cronómetro.',
      en: "Fit pieces on an 8×8 board, clear lines and beat each level's mission across five worlds. A fair piece generator and a bot that tests every level. No ads, no timers.",
    },
    stack: ['Swift 6', 'SwiftUI', 'SpriteKit'],
    image: '/projects/block-quest-1.webp',
    gallery: ['/projects/block-quest-1.webp', '/projects/block-quest-2.webp'],
    policy: 'https://tiagodezan.github.io/games_policy/block-quest/',
    appStore: '#',
    url: 'https://tiagodezan.github.io/games_policy/block-quest/',
    urlLabel: { pt: 'Mais informações', es: 'Más información', en: 'More info' },
  },
  {
    id: 'desaas',
    kind: 'own',
    name: 'De-SaaS',
    tag: { pt: 'Gestão de empresas · web e iPhone', es: 'Gestión de empresas · web e iPhone', en: 'Business management · web & iPhone' },
    summary: {
      pt: 'Gestão para pequenas empresas na Espanha: CRM, clientes, orçamentos, faturas e recibos, receitas e despesas, folha de pagamento espanhola (nóminas), controle de ponto, férias, documentos e relatórios. Várias empresas por conta, com permissões por cargo e login com dois fatores.',
      es: 'Gestión para pequeñas empresas en España: CRM, clientes, presupuestos, facturas y recibos, ingresos y gastos, nóminas, control horario, vacaciones, documentos e informes. Varias empresas por cuenta, con permisos por rol e inicio de sesión con doble factor.',
      en: 'Management for small businesses in Spain: CRM, clients, quotes, invoices and receipts, income and expenses, Spanish payroll (nóminas), time tracking, vacations, documents and reports. Several companies per account, role-based access and two-factor login.',
    },
    stack: ['React', 'TypeScript', 'Supabase', 'SwiftUI', 'WidgetKit'],
    image: '/projects/desaas-1.webp',
    url: 'https://finance.dezan.me',
    urlLabel: { pt: 'Abrir o De-SaaS', es: 'Abrir De-SaaS', en: 'Open De-SaaS' },
    appStore: 'https://apps.apple.com/us/app/de-saas/id6835661981',
  },
  {
    id: 'lacesta',
    kind: 'own',
    name: 'LaCesta',
    tag: { pt: 'Lista de compras e orçamento · iPhone', es: 'Lista de la compra y presupuesto · iPhone', en: 'Grocery list & budget · iPhone' },
    summary: {
      pt: 'O assistente de compras do supermercado: marque o que vai pro carrinho e veja na hora quanto ainda pode gastar, com avisos em 80 % e 90 % do orçamento. Listas que aprendem ("2 leite, pão"), leitor de código de barras, histórico de preços e sugestões de onde sai mais barato. Sem contas, sem anúncios, sem rastreamento.',
      es: 'Tu asistente de compras en el súper: marca lo que metes en el carrito y mira al momento cuánto te queda, con avisos al 80 % y al 90 % del presupuesto. Listas que aprenden ("2 leche, pan"), escáner de código de barras, historial de precios y dónde sale más barato. Sin cuentas, sin anuncios, sin rastreo.',
      en: 'Your supermarket shopping assistant: tick what goes in the cart and see right away how much you have left, with alerts at 80% and 90% of the budget. Lists that learn ("2 milk, bread"), barcode scanner, price history and where it is cheaper. No accounts, no ads, no tracking.',
    },
    stack: ['Swift', 'SwiftUI'],
    image: '/projects/lacesta-1.webp',
    gallery: ['/projects/lacesta-1.webp', '/projects/lacesta-2.webp'],
    status: { pt: 'Em breve na App Store', es: 'Muy pronto en el App Store', en: 'Coming soon to the App Store' },
  },
  {
    id: 'rutea',
    kind: 'own',
    name: 'Rutea',
    tag: { pt: 'Rotas de entrega · iPhone e Android', es: 'Rutas de reparto · iPhone y Android', en: 'Delivery routes · iPhone & Android' },
    summary: {
      pt: 'O app do entregador: escaneie a etiqueta do pacote, importe fotos da galeria ou dite os endereços, e o Rutea monta a melhor rota a partir de onde você está. Depois é entregar parada a parada, com mapa em tela cheia e navegação.',
      es: 'La app del repartidor: escanea la etiqueta del paquete, importa fotos de la galería o dicta las direcciones, y Rutea monta la mejor ruta desde donde estás. Después, entrega parada a parada, con mapa a pantalla completa y navegación.',
      en: 'The delivery driver app: scan the parcel label, import photos from your library or dictate the addresses, and Rutea builds the best route from where you are. Then deliver stop by stop, with a full-screen map and navigation.',
    },
    details: {
      pt: 'A leitura da etiqueta acontece no próprio iPhone e o endereço é conferido antes de entrar na rota. Cada parada guarda notas, telefone do destinatário e tamanho do pacote, de carta a extra grande. Três perfis de rota (equilibrada, econômica e rápida) e um resumo com quilômetros, tempo e combustível economizados.\n\nGrátis até 10 paradas por rota. O Rutea Pro libera paradas ilimitadas e leitura com IA para etiquetas difíceis, com 3 dias grátis. Em espanhol, português, inglês, francês, italiano e alemão.',
      es: 'La lectura de la etiqueta se hace en el propio iPhone y la dirección se comprueba antes de entrar en la ruta. Cada parada guarda notas, teléfono del destinatario y tamaño del paquete, de carta a extra grande. Tres perfiles de ruta (equilibrada, económica y rápida) y un resumen con los kilómetros, el tiempo y el combustible ahorrados.\n\nGratis hasta 10 paradas por ruta. Rutea Pro desbloquea paradas ilimitadas y lectura con IA para etiquetas difíciles, con 3 días gratis. En español, portugués, inglés, francés, italiano y alemán.',
      en: 'Labels are read on the iPhone itself and each address is checked before it joins the route. Every stop keeps notes, the recipient phone and the package size, from letter to extra large. Three route profiles (balanced, economical and fast) and a summary of the kilometres, time and fuel saved.\n\nFree up to 10 stops per route. Rutea Pro unlocks unlimited stops and AI reading for hard labels, with a 3-day free trial. In Spanish, Portuguese, English, French, Italian and German.',
    },
    stack: ['SwiftUI', 'Kotlin', 'Jetpack Compose', 'Vision', 'Fastify', 'PostgreSQL', 'StoreKit'],
    image: '/projects/rutea-1.webp',
    gallery: ['/projects/rutea-1.webp', '/projects/rutea-2.webp', '/projects/rutea-3.webp', '/projects/rutea-4.webp'],
    policy: 'rutea',
    status: { pt: 'Em breve na App Store', es: 'Muy pronto en el App Store', en: 'Coming soon to the App Store' },
  },
];

export const t = {
  meta: {
    title: { pt: 'Noob Perdido Studio · Apps, sites e jogos', es: 'Noob Perdido Studio · Apps, webs y juegos', en: 'Noob Perdido Studio · Apps, websites and games' },
    description: {
      pt: 'Estúdio que cria apps para iPhone e Android, sites, sistemas web e jogos. Do rascunho à loja, sem deixar você perdido no caminho.',
      es: 'Estudio que crea apps para iPhone y Android, webs, sistemas web y juegos. Del boceto a la tienda, sin que te pierdas por el camino.',
      en: 'A studio that builds iPhone and Android apps, websites, web systems and games. From sketch to store, without getting you lost on the way.',
    },
  },
  nav: {
    ai: { pt: 'Consultoria IA', es: 'Consultoría IA', en: 'AI consulting' },
    services: { pt: 'Serviços', es: 'Servicios', en: 'Services' },
    work: { pt: 'Projetos', es: 'Proyectos', en: 'Work' },
    process: { pt: 'Como funciona', es: 'Cómo trabajamos', en: 'Process' },
    contact: { pt: 'Falar com a gente', es: 'Hablemos', en: "Let's talk" },
  },
  hero: {
    eyebrow: { pt: 'Studio de apps, sites e jogos', es: 'Estudio de apps, webs y juegos', en: 'App, web and game studio' },
    title: { pt: 'Perdido com a sua ideia? A gente acha o caminho.', es: '¿Perdido con tu idea? Nosotros encontramos el camino.', en: 'Lost with your idea? We find the way.' },
    lead: {
      pt: 'Todo mundo começa noob. A gente transforma o seu rascunho em app, site ou sistema que funciona de verdade, e explica cada passo sem complicar.',
      es: 'Todo el mundo empieza siendo noob. Convertimos tu boceto en una app, web o sistema que funciona de verdad, y te explicamos cada paso sin complicaciones.',
      en: 'Everyone starts as a noob. We turn your rough idea into an app, website or system that really works, and explain every step in plain words.',
    },
    searchLabel: { pt: 'O que você precisa?', es: '¿Qué necesitas?', en: 'What do you need?' },
    searchHint: {
      pt: 'Escreva e aperte Enter. A gente leva a sua ideia direto para o formulário.',
      es: 'Escribe y pulsa Enter. Llevamos tu idea directamente al formulario.',
      en: 'Type and press Enter. We carry your idea straight to the form.',
    },
    searchExamples: {
      pt: ['um app para minha igreja', 'um site para o meu negócio', 'um sistema de agendamentos', 'um jogo para iPhone'],
      es: ['una app para mi iglesia', 'una web para mi negocio', 'un sistema de reservas', 'un juego para iPhone'],
      en: ['an app for my church', 'a website for my business', 'a booking system', 'an iPhone game'],
    },
    cta: { pt: 'Ver projetos', es: 'Ver proyectos', en: 'See our work' },
  },
  stats: [
    { value: '5', label: { pt: 'produtos no ar e em produção', es: 'productos publicados y en producción', en: 'products live and in production' } },
    { value: '3', label: { pt: 'plataformas: web, iOS e Android', es: 'plataformas: web, iOS y Android', en: 'platforms: web, iOS and Android' } },
    { value: '4', label: { pt: 'idiomas entregues nos apps', es: 'idiomas entregados en las apps', en: 'languages shipped in our apps' } },
  ],
  ai: {
    eyebrow: { pt: 'Carro-chefe', es: 'Servicio estrella', en: 'Flagship service' },
    title: {
      pt: 'Consultoria IA: a inteligência artificial trabalhando na sua empresa',
      es: 'Consultoría IA: la inteligencia artificial trabajando en tu empresa',
      en: 'AI consulting: artificial intelligence at work in your company',
    },
    lead: {
      pt: 'Sem hype e sem jargão. A gente descobre onde a IA economiza tempo e dinheiro no seu negócio, integra nos sistemas que você já usa e treina a sua equipe para aproveitar no dia a dia.',
      es: 'Sin humo y sin jerga. Descubrimos dónde la IA ahorra tiempo y dinero en tu negocio, la integramos en los sistemas que ya usas y formamos a tu equipo para sacarle partido cada día.',
      en: 'No hype, no jargon. We find where AI saves time and money in your business, plug it into the systems you already use and train your team to get value from it every day.',
    },
    cta: { pt: 'Agendar um diagnóstico', es: 'Reservar un diagnóstico', en: 'Book an assessment' },
    trust: {
      pt: 'Privacidade em primeiro lugar: projetos alinhados ao RGPD e à Lei de IA europeia, com os seus dados sob controle.',
      es: 'La privacidad primero: proyectos alineados con el RGPD y la Ley de IA europea, con tus datos bajo control.',
      en: 'Privacy first: projects aligned with the GDPR and the EU AI Act, with your data under your control.',
    },
    items: [
      {
        title: { pt: 'Diagnóstico de IA', es: 'Diagnóstico de IA', en: 'AI assessment' },
        body: {
          pt: 'Mapeamos processos e dados para achar onde a IA traz retorno de verdade, com prioridade, custo e prazo de cada ideia.',
          es: 'Analizamos procesos y datos para encontrar dónde la IA da retorno real, con prioridad, coste y plazo de cada idea.',
          en: 'We map your processes and data to find where AI really pays off, with priority, cost and timeline for each idea.',
        },
      },
      {
        title: { pt: 'Assistentes e agentes', es: 'Asistentes y agentes', en: 'Assistants and agents' },
        body: {
          pt: 'Chatbots que respondem com base nos seus documentos, atendimento no site e no WhatsApp, e agentes que preenchem, classificam e resumem por você.',
          es: 'Chatbots que responden con tus propios documentos, atención en la web y en WhatsApp, y agentes que rellenan, clasifican y resumen por ti.',
          en: 'Chatbots that answer from your own documents, support on your site and WhatsApp, and agents that fill in, sort and summarize for you.',
        },
      },
      {
        title: { pt: 'Automação e integração', es: 'Automatización e integración', en: 'Automation and integration' },
        body: {
          pt: 'IA conectada ao seu CRM, ERP, planilhas e e-mail: relatórios automáticos, triagem de pedidos e extração de dados de PDFs e faturas.',
          es: 'IA conectada a tu CRM, ERP, hojas de cálculo y correo: informes automáticos, clasificación de pedidos y extracción de datos de PDFs y facturas.',
          en: 'AI wired into your CRM, ERP, spreadsheets and email: automatic reports, request triage and data extraction from PDFs and invoices.',
        },
      },
      {
        title: { pt: 'IA dentro do seu produto', es: 'IA dentro de tu producto', en: 'AI inside your product' },
        body: {
          pt: 'Recursos inteligentes no seu app ou SaaS: busca que entende o que a pessoa quis dizer, recomendações, geração de conteúdo e análise de dados.',
          es: 'Funciones inteligentes en tu app o SaaS: búsqueda que entiende lo que quiso decir el usuario, recomendaciones, generación de contenido y análisis de datos.',
          en: 'Smart features in your app or SaaS: search that understands intent, recommendations, content generation and data analysis.',
        },
      },
      {
        title: { pt: 'Treinamento de equipes', es: 'Formación de equipos', en: 'Team training' },
        body: {
          pt: 'Workshops práticos para a equipe usar IA com segurança no dia a dia, com guias e prompts feitos para a sua área.',
          es: 'Talleres prácticos para que tu equipo use la IA con seguridad cada día, con guías y prompts pensados para tu sector.',
          en: 'Hands-on workshops so your team uses AI safely every day, with guides and prompts built for your field.',
        },
      },
    ],
  },
  game: {
    start: { pt: 'Press start', es: 'Press start', en: 'Press start' },
    help: { pt: '← → mover · espaço atirar · Esc sair', es: '← → mover · espacio disparar · Esc salir', en: '← → move · space shoot · Esc quit' },
    helpTouch: { pt: 'Arraste para mover · toque para atirar', es: 'Arrastra para mover · toca para disparar', en: 'Drag to move · tap to shoot' },
    over: { pt: 'Fim de jogo', es: 'Fin del juego', en: 'Game over' },
    again: { pt: 'Clique para jogar de novo', es: 'Haz clic para jugar otra vez', en: 'Click to play again' },
    wave: { pt: 'Fase', es: 'Fase', en: 'Wave' },
    quit: { pt: 'Sair do jogo', es: 'Salir del juego', en: 'Quit game' },
  },
  services: {
    eyebrow: { pt: 'Power-ups', es: 'Power-ups', en: 'Power-ups' },
    title: { pt: 'O que a gente faz', es: 'Lo que hacemos', en: 'What we do' },
    items: [
      {
        icon: 'phone',
        title: { pt: 'Apps para iPhone e Android', es: 'Apps para iPhone y Android', en: 'iPhone and Android apps' },
        body: {
          pt: 'Apps nativos em SwiftUI ou multiplataforma, publicados na App Store e no Google Play, com notificações, login e sincronização na nuvem.',
          es: 'Apps nativas en SwiftUI o multiplataforma, publicadas en App Store y Google Play, con notificaciones, inicio de sesión y sincronización en la nube.',
          en: 'Native SwiftUI or cross-platform apps, shipped to the App Store and Google Play, with notifications, sign-in and cloud sync.',
        },
      },
      {
        icon: 'web',
        title: { pt: 'Sites que convertem', es: 'Webs que convierten', en: 'Websites that convert' },
        body: {
          pt: 'Sites institucionais e landing pages rápidos, bonitos no celular e fáceis de achar no Google. Hospedagem e domínio inclusos se você quiser.',
          es: 'Webs corporativas y landing pages rápidas, bonitas en el móvil y fáciles de encontrar en Google. Alojamiento y dominio incluidos si quieres.',
          en: 'Fast company sites and landing pages that look great on phones and are easy to find on Google. Hosting and domain included if you like.',
        },
      },
      {
        icon: 'system',
        title: { pt: 'Sistemas e SaaS sob medida', es: 'Sistemas y SaaS a medida', en: 'Custom systems and SaaS' },
        body: {
          pt: 'Painéis, cadastros, financeiro, relatórios em PDF e permissões por cargo. O software que organiza o seu dia a dia, do jeito que você trabalha.',
          es: 'Paneles, registros, finanzas, informes en PDF y permisos por cargo. El software que organiza tu día a día, como tú trabajas.',
          en: 'Dashboards, records, finance, PDF reports and role-based access. Software that organizes your day, shaped around how you work.',
        },
      },
      {
        icon: 'game',
        title: { pt: 'Jogos mobile', es: 'Juegos móviles', en: 'Mobile games' },
        body: {
          pt: 'Do game design à publicação: puzzles, RPGs e jogos educativos com SpriteKit, pixel art e monetização honesta, sem pay-to-win.',
          es: 'Del game design a la publicación: puzles, RPG y juegos educativos con SpriteKit, pixel art y monetización honesta, sin pay-to-win.',
          en: 'From game design to launch: puzzles, RPGs and learning games with SpriteKit, pixel art and fair monetization, no pay-to-win.',
        },
      },
    ],
  },
  work: {
    clientsEyebrow: { pt: 'Clientes', es: 'Clientes', en: 'Clients' },
    clientsTitle: { pt: 'Quem já encontrou o caminho com a gente', es: 'Quien ya encontró el camino con nosotros', en: 'Who already found the way with us' },
    ownEyebrow: { pt: 'Criações próprias', es: 'Creaciones propias', en: 'Our own apps & games' },
    ownTitle: { pt: 'Apps e jogos que a gente cria (e testa muito)', es: 'Apps y juegos que creamos (y probamos mucho)', en: 'Apps and games we make (and test a lot)' },
    details: { pt: 'Ver detalhes', es: 'Ver detalles', en: 'View details' },
    close: { pt: 'Fechar', es: 'Cerrar', en: 'Close' },
    site: { pt: 'Visitar o site', es: 'Visitar la web', en: 'Visit website' },
    appStore: { pt: 'Baixar na App Store', es: 'Descargar en el App Store', en: 'Download on the App Store' },
    googlePlay: { pt: 'Baixar no Google Play', es: 'Descargar en Google Play', en: 'Get it on Google Play' },
    policy: { pt: 'Política de privacidade', es: 'Política de privacidad', en: 'Privacy policy' },
    photo: { pt: 'Imagem', es: 'Imagen', en: 'Image' },
  },
  process: {
    eyebrow: { pt: 'Como funciona', es: 'Cómo trabajamos', en: 'How it works' },
    title: { pt: 'Quatro fases, nenhum chefão surpresa', es: 'Cuatro fases, ningún jefe final sorpresa', en: 'Four levels, no surprise boss fight' },
    steps: [
      {
        title: { pt: 'Conversa', es: 'Charla', en: 'Chat' },
        body: { pt: 'Você conta a ideia do seu jeito. A gente faz as perguntas certas e devolve um escopo claro, com prazo e preço.', es: 'Nos cuentas la idea a tu manera. Hacemos las preguntas correctas y te devolvemos un alcance claro, con plazo y precio.', en: 'You tell us the idea your way. We ask the right questions and hand back a clear scope, timeline and price.' },
      },
      {
        title: { pt: 'Protótipo', es: 'Prototipo', en: 'Prototype' },
        body: { pt: 'Telas navegáveis antes de qualquer código, para você ver, clicar e mudar o que quiser enquanto é barato.', es: 'Pantallas navegables antes de escribir código, para que veas, hagas clic y cambies lo que quieras mientras es barato.', en: 'Clickable screens before any code, so you can see, tap and change anything while it is still cheap.' },
      },
      {
        title: { pt: 'Construção', es: 'Desarrollo', en: 'Build' },
        body: { pt: 'Entregas semanais que você testa no próprio celular. Nada de sumir por três meses.', es: 'Entregas semanales que pruebas en tu propio móvil. Nada de desaparecer tres meses.', en: 'Weekly builds you test on your own phone. No vanishing for three months.' },
      },
      {
        title: { pt: 'No ar', es: 'Lanzamiento', en: 'Launch' },
        body: { pt: 'Publicação na loja ou no seu domínio, hospedagem, monitoramento e suporte depois do lançamento.', es: 'Publicación en la tienda o en tu dominio, alojamiento, monitorización y soporte después del lanzamiento.', en: 'Store or domain launch, hosting, monitoring and support after release.' },
      },
    ],
  },
  contact: {
    eyebrow: { pt: 'Player 2, pronto?', es: 'Player 2, ¿listo?', en: 'Player 2, ready?' },
    title: { pt: 'Conte a sua ideia', es: 'Cuéntanos tu idea', en: 'Tell us your idea' },
    lead: {
      pt: 'Respondemos em até um dia útil, em português, espanhol ou inglês. Sem compromisso e sem juridiquês.',
      es: 'Respondemos en un día laborable como máximo, en español, portugués o inglés. Sin compromiso y sin jerga.',
      en: 'We reply within one business day, in English, Portuguese or Spanish. No commitment, no jargon.',
    },
    name: { pt: 'Seu nome', es: 'Tu nombre', en: 'Your name' },
    email: { pt: 'E-mail', es: 'Correo electrónico', en: 'Email' },
    type: { pt: 'Tipo de projeto', es: 'Tipo de proyecto', en: 'Project type' },
    types: {
      pt: ['Consultoria IA', 'App mobile', 'Site', 'Sistema / SaaS', 'Jogo', 'Ainda não sei'],
      es: ['Consultoría IA', 'App móvil', 'Web', 'Sistema / SaaS', 'Juego', 'Aún no lo sé'],
      en: ['AI consulting', 'Mobile app', 'Website', 'System / SaaS', 'Game', 'Not sure yet'],
    },
    message: { pt: 'Sobre o projeto', es: 'Sobre el proyecto', en: 'About the project' },
    messagePh: { pt: 'O que você quer construir, para quem e até quando?', es: '¿Qué quieres construir, para quién y para cuándo?', en: 'What do you want to build, for whom and by when?' },
    send: { pt: 'Enviar mensagem', es: 'Enviar mensaje', en: 'Send message' },
    sending: { pt: 'Enviando…', es: 'Enviando…', en: 'Sending…' },
    ok: { pt: 'Mensagem recebida! Respondemos em breve.', es: '¡Mensaje recibido! Te respondemos pronto.', en: 'Message received! We will get back to you soon.' },
    fail: { pt: 'Não deu para enviar. Tente de novo ou escreva para o nosso e-mail.', es: 'No se pudo enviar. Inténtalo de nuevo o escríbenos al correo.', en: 'Could not send. Try again or write to our email.' },
    or: { pt: 'Ou fale direto:', es: 'O escríbenos directamente:', en: 'Or reach us directly:' },
  },
  status: {
    open: { pt: 'Aceitando novos projetos', es: 'Aceptando nuevos proyectos', en: 'Taking new projects' },
    busy: { pt: 'Agenda cheia, abrindo lista de espera', es: 'Agenda llena, abrimos lista de espera', en: 'Fully booked, waitlist open' },
  },
  footer: {
    rights: { pt: 'Feito com café e muito Ctrl+Z.', es: 'Hecho con café y mucho Ctrl+Z.', en: 'Made with coffee and plenty of Ctrl+Z.' },
  },
  maintenance: {
    title: { pt: 'Voltamos já', es: 'Volvemos enseguida', en: 'Back soon' },
    body: { pt: 'Estamos dando um upgrade no site. Volte em alguns minutos.', es: 'Estamos mejorando la web. Vuelve en unos minutos.', en: 'We are upgrading the site. Check back in a few minutes.' },
  },
};

export const pick = (v: L, lang: Lang) => v[lang] ?? v.pt;
