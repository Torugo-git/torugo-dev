export const DEV_WHATSAPP = '5521970453147';

export const SOCIAL_LINKS = {
  github: 'https://github.com/Torugo-git',
  instagram: 'https://www.instagram.com/victor.cianela/',
};

export function buildWaUrl(customText) {
  const msg =
    customText ||
    'Olá! Vi o seu portfólio (Torugo Dev) e gostaria de fazer um orçamento para um site/sistema.';
  return `https://wa.me/${DEV_WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

export function buildProjectQuoteUrl(projectType) {
  return buildWaUrl(
    `Olá Torugo! Vi seu portfólio e tenho interesse em fazer um orçamento para: *${projectType}*.`
  );
}

/**
 * Resolves relative portfolio paths against Vite's BASE_URL (/torugo-dev/)
 * while keeping external http(s) URLs untouched.
 */
export function resolveProjectUrl(url) {
  if (!url) return '#';
  if (/^https?:\/\//i.test(url)) return url;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${url.replace(/^\/+/, '')}`;
}

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'stores', label: 'Lojas & Cardápios' },
  { id: 'systems', label: 'Sistemas & Apps' },
];

export const PROJECTS = [
  {
    id: 'malala-store',
    name: 'Malala Store',
    category: 'stores',
    categoryLabel: 'E-commerce Completo',
    shortDescription:
      'Loja de perfumaria e moda fitness com checkout PIX transparente, cartão e painel admin.',
    fullDescription:
      'E-commerce próprio de perfumaria importada, beleza e moda fitness. Desenvolvido com Checkout Transparente PIX (aprovação em tempo real via Webhook), Cartão de Crédito via Mercado Pago, Área do Cliente com linha do tempo de rastreio e Painel Admin em tempo real com impressão de etiquetas de envio.',
    liveUrl: 'https://www.malalastore.com.br',
    displayUrl: 'malalastore.com.br',
    quoteTopic: 'E-commerce completo no estilo da Malala Store',
    stack: [
      'HTML5 + Tailwind',
      'Node.js (Render)',
      'Firebase Auth & Firestore',
      'API Mercado Pago PIX',
    ],
    extraLinks: [],
  },
  {
    id: 'lumina-oticas',
    name: 'Lumina Óticas',
    category: 'stores',
    categoryLabel: 'Rede de Óticas & Franquias',
    shortDescription:
      'Ecossistema de 29 páginas: site, 10 unidades, 6 LPs de ofertas, CRM de leads e portal B2B.',
    fullDescription:
      'Portal completo desenvolvido para rede de óticas em expansão: Site Principal com carrossel de 6 campanhas, vitrine de 28 modelos e 10 páginas exclusivas por unidade (RJ, MG, ES e SP); Landing Page de Expansão "Seja um Franqueado" com vídeo hero; 6 Landing Pages de Tráfego Pago com contador de vouchers; Painel Gestor de Leads (CRM) com filtros por unidade/UTM e exportação CSV; e Portal B2B do Franqueado com carrinho de reposição de estoque.',
    liveUrl: 'lumina-oticas/index.html',
    displayUrl: 'torugo-dev/lumina-oticas',
    quoteTopic: 'Ecossistema multi-páginas e CRM no estilo da Lumina Óticas',
    stack: [
      'Site + 10 Unidades',
      '6 LPs de Campanhas',
      'Expansão de Franquias',
      'Portal Franqueado + CRM Leads',
    ],
    extraLinks: [
      { label: 'Site Principal', url: 'lumina-oticas/index.html' },
      { label: 'LP Seja Franqueado', url: 'lumina-oticas/franqueado.html' },
      { label: '6 LPs de Ofertas', url: 'lumina-oticas/ofertas/promo-2por299.html' },
      { label: 'Portal do Franqueado', url: 'lumina-oticas/portal-franqueado.html' },
      { label: 'Painel de Leads (CRM)', url: 'lumina-oticas/ofertas/assets/painel.html' },
    ],
  },
  {
    id: 'danicia-gelato',
    name: 'Danícia — Gelato Saudável',
    category: 'stores',
    categoryLabel: 'Landing Page & Cardápio',
    shortDescription:
      'Vitrine gastronômica de gelatos artesanais com tabela nutricional e pedido no WhatsApp.',
    fullDescription:
      'Site institucional e vitrine gastronômica de alta conversão para marca artesanal de Gelatos Saudáveis (Zero Açúcar, Zero Glúten, Zero Lactose e rico em Whey Protein). Design focado em apetite visual, tabela nutricional transparente, história da marca e pedido direto via WhatsApp e iFood.',
    liveUrl: 'https://danicia.com.br',
    displayUrl: 'danicia.com.br',
    quoteTopic: 'Landing Page Gastronômica no estilo da Danícia Gelato',
    stack: [
      'Design Gastronômico',
      'Vitrine de Sabores',
      'Integração WhatsApp & iFood',
      '100% Responsivo',
    ],
    extraLinks: [
      { label: 'Site em Produção (danicia.com.br)', url: 'https://danicia.com.br' },
      { label: 'Espelho no Portfólio', url: 'danicia/index.html' },
    ],
  },
  {
    id: 'supremo-3d',
    name: 'Supremo 3D',
    category: 'stores',
    categoryLabel: 'Loja de Colecionáveis 3D',
    shortDescription:
      'Loja de estatuetas 3D com filtros por clube, frete automático ViaCEP, PIX e rastreio.',
    fullDescription:
      'Loja virtual especializada em estatuetas e mascotes esportivos em impressão 3D de alta definição. Conta com vitrine interativa 3D, filtros dinâmicos por estado/clube, simulador de frete via CEP (ViaCEP), Checkout Transparente com QR Code PIX e modal de rastreamento de encomendas em tempo real.',
    liveUrl: 'supremo3d/index.html',
    displayUrl: 'torugo-dev/supremo3d',
    quoteTopic: 'Loja de Colecionáveis / E-commerce no estilo da Supremo 3D',
    stack: [
      'Galeria 3D Interativa',
      'Frete Automático ViaCEP',
      'Checkout PIX + Rastreio',
      'Meta Pixel Tracking',
    ],
    extraLinks: [],
  },
  {
    id: 'cianela-doceria',
    name: 'Cianela Doceria Gourmet',
    category: 'stores',
    categoryLabel: 'Cardápio Digital & Carrinho',
    shortDescription:
      'Cardápio interativo com variações de sabor/tamanho, sacola lateral e pedido no WhatsApp.',
    fullDescription:
      'Cardápio digital interativo para confeitarias, docerias e delivery. Permite escolher variações de tamanho/peso e sabor no mesmo card com atualização instantânea de preço, sacola lateral inteligente e envio do resumo completo do pedido direto para o WhatsApp da loja sem taxas de aplicativos.',
    liveUrl: 'cianela-doceria/index.html',
    displayUrl: 'torugo-dev/cianela-doceria',
    quoteTopic: 'Cardápio Digital com Carrinho no estilo da Cianela Doceria',
    stack: [
      'Seletores de Sabor & Tamanho',
      'Sacola Lateral Dinâmica',
      'Resumo Automático WhatsApp',
    ],
    extraLinks: [],
  },
  {
    id: 'precifica-pro',
    name: 'PrecificaPro',
    category: 'systems',
    categoryLabel: 'Sistema SaaS Comercial',
    shortDescription:
      'Precificação em 4 módulos para gastronomia: ficha técnica em PDF, CMV e margem real.',
    fullDescription:
      'Sistema profissional em 4 módulos para confeitarias, restaurantes e produção artesanal: cálculo proporcional de ingredientes, fracionamento inteligente de caldas/recheios, rateio de embalagens, valor da hora de mão de obra, impostos/taxas de maquininha e CMV alvo com exportação de Ficha Técnica em PDF.',
    liveUrl: 'precificar/index.html?demo=1',
    displayUrl: 'torugo-dev/precificar',
    quoteTopic: 'Licença de Uso do Sistema PrecificaPro (Acesso Desbloqueado)',
    stack: [
      'Cálculo em 4 Módulos',
      'Calda Fracionada',
      'CMV & Margem Real',
      'Ficha Técnica PDF',
    ],
    extraLinks: [],
  },
  {
    id: 'gymprogress',
    name: 'GymProgress',
    category: 'systems',
    categoryLabel: 'Web App Fitness (PWA)',
    shortDescription:
      'App de musculação com progressão de carga, 1RM Epley, cronômetro, medidas e nuvem.',
    fullDescription:
      'Aplicativo mobile-first em Dark Mode para musculação e acompanhamento físico: memória automática do último treino, registro de carga/reps/RIR, cronômetro de descanso integrado, cálculo de Volume Total e 1RM (Epley), medidas corporais com metas, proporção estética Cintura/Peito, gráficos Chart.js e sincronização em nuvem (Supabase).',
    liveUrl: 'gymprogress/index.html?demo=1',
    displayUrl: 'torugo-dev/gymprogress',
    quoteTopic:
      'Licença ou versão personalizada do GymProgress (App Fitness / Personal Trainer)',
    stack: [
      'Progressão & 1RM Epley',
      'Cronômetro Integrado',
      'Medidas & Metas',
      'Gráficos Chart.js + Supabase',
    ],
    extraLinks: [],
  },
  {
    id: 'ja-financas',
    name: 'J&A Finanças',
    category: 'systems',
    categoryLabel: 'Dashboard Financeiro',
    shortDescription:
      'Gestão de fluxo de caixa, divisão de despesas, cofres de metas e projeção de 6 meses.',
    fullDescription:
      'Aplicação web dark-mode para organização financeira pessoal, familiar ou empresarial. Possui controle de fluxo de caixa mensal, divisão inteligente de despesas conjuntas (50/50 ou proporcional), cofres de metas com barra de progresso e gráficos interativos (Chart.js) com projeção de saldo para 6 meses.',
    liveUrl: 'ja-financas/index.html',
    displayUrl: 'torugo-dev/ja-financas',
    quoteTopic: 'Sistema de Gestão Financeira / Dashboard no estilo do J&A Finanças',
    stack: [
      'Gráficos Chart.js',
      'Cofres de Metas',
      'Projeção de 6 Meses',
      'Sincronização Cloud',
    ],
    extraLinks: [],
  },
  {
    id: 'rv-vitality',
    name: 'R&V Vitality Prime',
    category: 'systems',
    categoryLabel: 'Web App PWA + Nutri IA',
    shortDescription:
      'Acompanhamento nutricional, biometria, hidratação e otimizador matemático de macros.',
    fullDescription:
      'Web App (PWA) de alta performance para acompanhamento nutricional e biometria. Calcula Taxa Metabólica Basal (Mifflin-St Jeor), percentual de gordura (Marinha dos EUA), meta dinâmica de hidratação, calendário de consistência e assistente Nutri IA com algoritmo matemático que calcula a gramatura exata dos alimentos para fechar os macros do dia.',
    liveUrl: 'rv-saude/index.html',
    displayUrl: 'torugo-dev/rv-saude',
    quoteTopic: 'Aplicativo Web / PWA Fitness & Saúde no estilo do R&V Vitality',
    stack: [
      'Algoritmo Otimizador de Macros',
      'Assistente Nutri IA',
      'Biometria & Hidratação',
      'Interface Multi-Perfil',
    ],
    extraLinks: [],
  },
];

export const SERVICE_PLANS = [
  {
    id: 'site-lp',
    icon: 'Globe',
    title: 'Site Profissional & LP',
    description:
      'Apareça no Google, passe credibilidade imediata e receba contatos qualificados direto no WhatsApp.',
    quoteTopic: 'Site Profissional / Página de Vendas para meu negócio',
  },
  {
    id: 'cardapio-whatsapp',
    icon: 'ShoppingBag',
    title: 'Cardápio & Catálogo WhatsApp',
    description:
      'Cliente escolhe variações, calcula entrega pelo CEP e envia o pedido pronto no seu WhatsApp — sem taxas.',
    quoteTopic: 'Cardápio / Catálogo Digital com pedido no WhatsApp',
  },
  {
    id: 'loja-virtual',
    icon: 'CreditCard',
    title: 'Loja Virtual PIX & Cartão',
    description:
      'Venda 24h no automático com checkout PIX/Cartão, baixa de estoque e painel simples para gerenciar pedidos.',
    quoteTopic: 'Loja Virtual Completa com PIX, Cartão e Painel Admin',
  },
  {
    id: 'sistemas',
    icon: 'Layers',
    title: 'Sistemas Sob Medida',
    description:
      'Ferramentas personalizadas para gestão: precificação, controle financeiro, CRM de leads ou portal B2B.',
    quoteTopic: 'Sistema ou Aplicativo Sob Medida para minha empresa',
  },
];

export const PAYMENT_MODELS = [
  {
    id: 'one-time',
    title: 'Pagamento Único',
    subtitle: 'Site 100% seu — sem mensalidade',
    points: [
      'Código e domínio 100% em seu nome',
      'Painel simples para você mesmo editar',
      'Zero mensalidade fixa ou comissão por venda',
    ],
  },
  {
    id: 'maintenance',
    title: 'Manutenção Mensal Opcional',
    subtitle: 'Para quem prefere delegar tudo',
    points: [
      'Peça alterações de preços e banners no WhatsApp',
      'Monitoramento técnico e backups contínuos',
      'Suporte direto sem fidelidade obrigatória',
    ],
  },
];
