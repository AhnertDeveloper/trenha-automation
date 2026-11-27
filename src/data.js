// ============================================================
//  DADOS EDITÁVEIS — todo o texto do site fica aqui.
// ============================================================

export const site = {
  name: 'Trenha',                    // EDITÁVEL: marca
  tagline: 'Automação inteligente com MCPs',   // EDITÁVEL: tagline
  subtagline:
    'Construo servidores MCP e automações com IA local ou na nuvem — tirando tarefas complexas do humano e levando para fluxos.', // EDITÁVEL: sub-tagline do hero
  description:
    'Portfólio de desenvolvedor focado em automação: MCPs, IA local e em nuvem, integração de sistemas e fluxos de trabalho.', // EDITÁVEL: meta description
  email: 'ahnerttrenha@gmail.com', // EDITÁVEL: e-mail de contato
  founded: '2024',                    // EDITÁVEL: ano de fundação
};

export const nav = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Demos', href: '#demos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Contato', href: '#contato' },
];

export const hero = {
  badge: 'Portfólio — Desenvolvimento e IA',
  primaryCta: { label: 'Ver portfólio', href: '#portfolio' },
  secondaryCta: { label: 'Falar comigo', href: '#contato' },
};

export const about = {
  kicker: '01 · Sobre',
  title: 'Desenvolvedor de <span>automação</span> com IA',
  body: [
    'Sou desenvolvedor full stack em uma plataforma de força de vendas B2B. Trabalho nas três pontas: o app do vendedor (SAPUI5, web e Cordova), a API em Laravel e a integração que leva cada pedido ao ERP do cliente, seja ele SAP, SAP Business One, TOTVS (Datasul, Protheus, Winthor, Consinco), Sankhya, Omie, Bling ou outro.',
    'Em paralelo construo as ferramentas que tiram o trabalho repetitivo do caminho: servidores MCP que dão à IA acesso ao navegador, agentes de código rodando com LLM local e CLIs que deixam banco, testes e deploy seguros para um agente usar.',
  ],
  focus: ['SAPUI5', 'Laravel', 'SAP', 'TOTVS', 'Sankhya', 'MCP', 'LLM local'],
  stats: [
    { value: '2024', label: 'Construindo com MCP e agentes' },
    { value: '3', label: 'Camadas: app, API e ERP' },
    { value: '12', label: 'ERPs integrados' },
    { value: 'R$ 0', label: 'Por token no agente local' },
  ],
  values: [
    { icon: 'RO', title: 'Somente leitura por padrão', text: 'O agente consulta banco e sistemas sem poder gravar. A escrita passa por mim.' },
    { icon: 'IA', title: 'IA local + nuvem', text: 'Modelo local para o dia a dia, nuvem quando a tarefa pede mais.' },
    { icon: 'CT', title: 'Código transparente', text: 'Tudo versionado e revisado, com confirmação antes de commit e deploy.' },
  ],
};

export const services = {
  kicker: '02 · Serviços',
  title: 'O que <span>faço</span>',
  subtitle: 'Do pedido no celular do vendedor até a pedido no ERP do cliente, e as ferramentas de IA que aceleram esse trabalho.',
  items: [
    {
      number: '01',
      icon: 'mcp',
      accent: 'matrix',
      title: 'Servidores MCP',
      text: 'Construo servidores MCP (Model Context Protocol) que dão a agentes de IA acesso controlado a sistemas reais.',
      points: ['Navegador controlado pelo agente', 'Banco de dados só com leitura', 'Repositórios indexados para busca'],
      tags: ['MCP', 'Chrome', 'Agentes', 'Ferramentas'],
    },
    {
      number: '02',
      icon: 'agent',
      accent: 'cyan',
      title: 'Agentes de código',
      text: 'Monto agentes que trabalham no código com LLM local (llama.cpp) ou Claude, com regras do projeto.',
      points: ['Plugins de contexto enxuto', 'Controle de tarefas e anti-loop', 'Testes de tela no navegador'],
      tags: ['OpenCode', 'llama.cpp', 'Claude', 'Plugins'],
    },
    {
      number: '03',
      icon: 'erp',
      accent: 'amber',
      title: 'Integração com ERP',
      text: 'Levo dados entre a plataforma de vendas e o ERP do cliente, nos dois sentidos, seja qual for o ERP.',
      points: ['Pedido vira ordem de venda no ERP', 'Clientes, preço, estoque e títulos sincronizados', 'Ajustes em ABAP, Progress e APIs REST'],
      tags: ['SAP', 'SAP B1', 'TOTVS', 'Sankhya', 'Omie', 'Bling'],
    },
    {
      number: '04',
      icon: 'app',
      accent: 'matrix',
      title: 'App e API de vendas',
      text: 'Desenvolvo o app do vendedor e a API que sustenta ele, com regras isoladas por cliente.',
      points: ['Telas SAPUI5 na web, Android e iOS', 'API em Laravel com MySQL', 'Regras por cliente sem afetar os outros'],
      tags: ['SAPUI5', 'Cordova', 'Laravel', 'MySQL'],
    },
  ],
};

export const portfolio = {
  kicker: '04 · Portfólio',
  title: '<span>Projetos</span> & entrega',
  subtitle: 'Ferramentas que construí e uso no dia a dia. Nomes de clientes ficam de fora.',
  items: [
    {
      title: 'Trenha Automation',
      status: 'Em uso diário',
      visual: 'browser',
      desc: 'MCP que controla o Chrome numa aba só da sessão: snapshot com refs, fluxos gravados e repetidos sem gastar modelo, ações em lote e auditoria de página.',
      tags: ['MCP', 'Chrome', 'Playwright', 'Auditoria'],
      link: '#demos',
    },
    {
      title: 'Agente de código local',
      status: 'Em uso diário',
      visual: 'agent',
      desc: 'Agente no OpenCode rodando com llama.cpp na própria máquina. Plugins próprios enxugam o contexto, acompanham as tarefas e interrompem loops.',
      tags: ['LLM local', 'llama.cpp', 'OpenCode', 'Plugins'],
      link: '#',
    },
    {
      title: 'Pedido → ordem de venda',
      status: 'Em produção',
      visual: 'erp',
      desc: 'O pedido feito no app do vendedor passa pela API em Laravel e chega ao ERP do cliente, com as regras de cada um. Já são 12 ERPs integrados, do SAP ao Bling.',
      tags: ['SAPUI5', 'Laravel', '12 ERPs', 'Filas'],
      link: '#',
    },
    {
      title: 'CLIs para agentes',
      status: 'Em uso diário',
      visual: 'cli',
      desc: 'Comandos que deixam o agente trabalhar com segurança: banco só com SELECT, impacto de uma mudança no código, branches de cada demanda e checklist de testes.',
      tags: ['CLI', 'MySQL', 'Git', 'Segurança'],
      link: '#',
    },
    {
      title: 'Ambiente de cliente automatizado',
      status: 'Em uso',
      visual: 'deploy',
      desc: 'Um roteiro pergunta as variáveis do cliente novo e monta tudo: frontend, backend, Cloud Build e os arquivos de regra do cliente.',
      tags: ['Cloud Build', 'Automação', 'Laravel', 'SAPUI5'],
      link: '#',
    },
    {
      title: 'Teste no iPhone sem build',
      status: 'Em uso',
      visual: 'ios',
      desc: 'Servidor local que mostra a versão de produção e a corrigida lado a lado no Safari do iPhone, com os eventos de toque na tela, sem gerar o app.',
      tags: ['iOS', 'WebKit', 'Cordova', 'Testes'],
      link: '#',
    },
  ],
};

export const demos = {
  kicker: '03 · Demonstrações',
  title: 'O MCP em <span>ação</span>',
  subtitle: 'As ferramentas do Trenha Automation, sessão por sessão. Faça o scroll: o núcleo atravessa cada seção.',
  items: [
    {
      number: '01',
      tool: 'browser_navigate',
      title: 'Navegação & snapshot',
      text: 'Abre uma aba só da sessão (nunca a sua), navega até a url e devolve o snapshot com os refs para clicar e digitar — no nível minimal, summary ou full, limitado por maxChars.',
      example: 'browser_navigate({ url: "https://app.cliente.com", level: "summary", maxChars: 12000 })',
    },
    {
      number: '02',
      tool: 'browser_flow',
      title: 'Fluxos reutilizáveis',
      text: 'action: "start" grava as ações, "stop" troca textos variáveis por params, "run" repete sem gastar o modelo e "export" vira teste em Playwright ou Puppeteer.',
      example: 'browser_flow({ action: "run", name: "login-admin", params: { cliente: "Maria" } })',
    },
    {
      number: '03',
      tool: 'browser_batch',
      title: 'Lote em uma chamada',
      text: 'Executa vários steps numa chamada só, sem snapshot entre eles — click, type, drag, key e wait com settleMs entre passos; para no primeiro erro e, com screenshot: true, devolve a imagem no fim.',
      example: 'browser_batch({ steps: [{ tool: "click", ref: "e12" }, { tool: "type", ref: "e7", text: "Maria" }, { tool: "wait", ms: 200 }], settleMs: 80 })',
    },
    {
      number: '04',
      tool: 'browser_audit',
      title: 'Auditoria de página',
      text: 'Erros de console, requisições 4xx/5xx, imagens quebradas, campos sem rótulo, contraste WCAG AA, IDs duplicados, lang/title/h1 e LCP, CLS, FCP, TTFB e peso — um comando só.',
      example: 'browser_audit({})',
    },
    {
      number: '05',
      tool: 'play_music',
      title: 'Mídia sem sair do fluxo',
      text: 'Busca a query no YouTube e toca o primeiro resultado — ou o da posição index — sem sair da conversa.',
      example: 'play_music({ query: "música de foco", index: 1 })',
    },
  ],
};

export const cta = {
  kicker: '05 · Contato',
  title: 'Transforme uma tarefa complexa em <span>fluxo</span>',
  body: 'Tem uma tarefa repetitiva, uma integração com ERP ou um agente de IA para construir? Me chama e a gente transforma em fluxo.',
  primary: { label: 'Me chamar', href: 'mailto:ahnerttrenha@gmail.com' }, // EDITÁVEL: e-mail
  secondary: { label: 'GitHub', href: 'https://github.com/AhnertDeveloper' }, // EDITÁVEL: perfil
};

export const footer = {
  tagline: 'Automação inteligente com MCPs', // EDITÁVEL: tagline
  note: '© 2026 Trenha. Feito com Vite, Svelte e Three.js.', // EDITÁVEL
};

// <!-- EDITÁVEL: links de mídias sociais abaixo -->
export const socials = [
  { label: 'GitHub', href: 'https://github.com/AhnertDeveloper' },
  { label: 'E-mail', href: 'mailto:ahnerttrenha@gmail.com' },
];
