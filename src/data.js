// ============================================================
//  DADOS EDITÁVEIS — todo o texto do site fica aqui.
// ============================================================

export const site = {
  name: 'Trenha',                    // EDITÁVEL: marca
  tagline: 'Demandas com prova, agentes com limite',   // EDITÁVEL: tagline
  subtagline:
    'O Trenha organiza cada demanda de desenvolvimento — mapeamento, provas, dúvidas, testes e entregas — e dá aos agentes de IA ferramentas MCP para trabalhar nela com segurança.', // EDITÁVEL: sub-tagline do hero
  description:
    'Trenha: plataforma de demandas de desenvolvimento com servidor MCP para agentes de IA, navegador controlado pelo agente e IA local ou na nuvem.', // EDITÁVEL: meta description
  email: 'ahnerttrenha@gmail.com', // EDITÁVEL: e-mail de contato
  founded: '2024',                    // EDITÁVEL: ano de fundação
};

export const nav = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Recursos', href: '#servicos' },
  { label: 'Demos', href: '#demos' },
  { label: 'Ferramentas', href: '#portfolio' },
  { label: 'Contato', href: '#contato' },
];

export const hero = {
  badge: 'Trenha — Demandas e agentes de IA',
  primaryCta: { label: 'Ver ferramentas', href: '#portfolio' },
  secondaryCta: { label: 'Falar comigo', href: '#contato' },
};

export const about = {
  kicker: '01 · Sobre',
  title: 'O que é o <span>Trenha</span>',
  body: [
    'O Trenha é onde a demanda de desenvolvimento vive do começo ao fim: o mapeamento com cada afirmação ligada à sua prova, os ajustes por arquivo e linha, as dúvidas que travam a implementação, o checklist de testes e por onde a entrega já passou. Cada empresa é um workspace isolado.',
    'Os agentes de IA usam o mesmo Trenha que o time: leem a demanda, registram notas, marcam testes com print e abrem dúvidas pelo servidor MCP, pela API ou pelo comando trenha. E o Trenha Automation dá a eles um navegador próprio para testar as telas.',
  ],
  focus: ['MCP', 'Laravel', 'Livewire', 'Chrome', 'LLM local', 'Agentes'],
  stats: [
    { value: '18', label: 'Ferramentas MCP do Trenha' },
    { value: '30+', label: 'Ações no navegador do agente' },
    { value: '10', label: 'Provedores de IA na conversa' },
    { value: 'R$ 0', label: 'Por token com modelo local' },
  ],
  values: [
    { icon: 'PV', title: 'Afirmação com prova', text: 'Cada causa ou comportamento do mapeamento aponta o trecho que prova. O que não tem prova fica marcado como hipótese.' },
    { icon: 'RO', title: 'Agente com limite', text: 'A chave do agente define se ele só lê, cria ou edita. Nada é apagado, e cada ação fica registrada com o nome da chave.' },
    { icon: 'IA', title: 'IA local + nuvem', text: 'Modelo local para o dia a dia, nuvem quando a tarefa pede mais — na mesma conversa.' },
  ],
};

export const services = {
  kicker: '02 · Recursos',
  title: 'O que o <span>Trenha</span> faz',
  subtitle: 'Da demanda mapeada até a entrega testada, com o time e os agentes de IA trabalhando no mesmo lugar.',
  items: [
    {
      number: '01',
      icon: 'board',
      accent: 'matrix',
      title: 'Demandas com prova',
      text: 'Cada demanda guarda o mapeamento inteiro e passa por etapas e sprints num quadro que o time acompanha ao vivo.',
      points: ['Afirmações ligadas ao trecho que prova', 'Dúvidas que travam a demanda até alguém responder', 'Checklist de testes com print de prova'],
      tags: ['Mapeamento', 'Quadro', 'Sprints', 'Testes'],
    },
    {
      number: '02',
      icon: 'mcp',
      accent: 'cyan',
      title: 'Servidor MCP para agentes',
      text: 'Uma chave trh_ libera o Trenha para qualquer agente: MCP, API REST ou o comando trenha, com as mesmas permissões.',
      points: ['Ler, buscar e listar demandas', 'Registrar nota, entrega e teste', 'Abrir dúvida e mudar etapa'],
      tags: ['MCP', 'API REST', 'CLI', 'Chaves'],
    },
    {
      number: '03',
      icon: 'agent',
      accent: 'amber',
      title: 'Navegador do agente',
      text: 'O Trenha Automation é um MCP que controla o Chrome numa aba só da sessão, para o agente testar telas sozinho.',
      points: ['Snapshot com refs para clicar e digitar', 'Fluxos gravados que rodam sem gastar modelo', 'Auditoria de página em um comando'],
      tags: ['MCP', 'Chrome', 'Fluxos', 'Auditoria'],
    },
    {
      number: '04',
      icon: 'sync',
      accent: 'matrix',
      title: 'Conexões e IA',
      text: 'O Trenha conversa com as ferramentas do time e com o modelo que você escolher.',
      points: ['Jira, Git e webhooks para Teams, Slack e Discord', 'Busca por significado com embeddings', 'Conversa com IA local ou na nuvem'],
      tags: ['Jira', 'Git', 'Webhooks', 'LLM'],
    },
  ],
};

export const portfolio = {
  kicker: '04 · Ferramentas',
  title: 'As peças do <span>Trenha</span>',
  subtitle: 'Cada parte do Trenha, do quadro de demandas ao navegador do agente.',
  items: [
    {
      title: 'Trenha',
      status: 'Em uso diário',
      visual: 'board',
      desc: 'Quadro de demandas multiempresa: mapeamento com provas, dúvidas, checklist de testes e entregas por ambiente, com avisos ao vivo pelo sino e por websocket.',
      tags: ['Laravel', 'Livewire', 'Reverb', 'MySQL'],
      link: '#',
    },
    {
      title: 'Trenha Automation',
      status: 'Em uso diário',
      visual: 'browser',
      desc: 'MCP que controla o Chrome numa aba só da sessão: snapshot com refs, fluxos gravados e repetidos sem gastar modelo, ações em lote e auditoria de página.',
      tags: ['MCP', 'Chrome', 'Playwright', 'Auditoria'],
      link: '#demos',
    },
    {
      title: 'MCP do Trenha',
      status: 'Em uso diário',
      visual: 'agent',
      desc: 'O agente lê a demanda, segue o mapeamento, marca cada teste com a prova e deixa a nota do que fez — tudo registrado com o nome da chave que ele usou.',
      tags: ['MCP', 'Agentes', 'Permissões', 'Histórico'],
      link: '#',
    },
    {
      title: 'Comando trenha',
      status: 'Em uso diário',
      visual: 'cli',
      desc: 'O mesmo acesso do MCP direto no terminal do agente, mais o envio de anexos e a leitura do git local para registrar entregas.',
      tags: ['CLI', 'Git', 'Anexos', 'Entregas'],
      link: '#',
    },
    {
      title: 'IA do Trenha',
      status: 'Em uso',
      visual: 'ia',
      desc: 'Conversa com Anthropic, OpenAI, Gemini, OpenRouter, Ollama ou um servidor local. A resposta chega ao vivo, com raciocínio, ferramentas usadas e tokens por segundo.',
      tags: ['LLM local', 'Nuvem', 'Ferramentas', 'Websocket'],
      link: '#',
    },
    {
      title: 'Conexões',
      status: 'Em uso',
      visual: 'sync',
      desc: 'Puxa status e comentários do Jira, vira cada push em entrega, avisa demanda parada e manda os eventos para o chat do time, com assinatura HMAC.',
      tags: ['Jira', 'GitHub', 'Webhooks', 'Agenda'],
      link: '#',
    },
  ],
};

export const demos = {
  kicker: '03 · Demonstrações',
  title: 'O MCP em <span>ação</span>',
  subtitle: 'O navegador do agente no Trenha Automation, ferramenta por ferramenta. Faça o scroll: o núcleo atravessa cada seção.',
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
  ],
};

export const cta = {
  kicker: '05 · Contato',
  title: 'Coloque suas demandas no <span>Trenha</span>',
  body: 'Quer levar o Trenha para o seu time ou ligar seus agentes de IA a ele? Me chama e a gente conversa.',
  primary: { label: 'Me chamar', href: 'mailto:ahnerttrenha@gmail.com' }, // EDITÁVEL: e-mail
  secondary: { label: 'GitHub', href: 'https://github.com/AhnertDeveloper' }, // EDITÁVEL: perfil
};

export const footer = {
  tagline: 'Demandas com prova, agentes com limite', // EDITÁVEL: tagline
  note: '© 2026 Trenha. Feito com Vite, Svelte e Three.js.', // EDITÁVEL
};

// <!-- EDITÁVEL: links de mídias sociais abaixo -->
export const socials = [
  { label: 'GitHub', href: 'https://github.com/AhnertDeveloper' },
  { label: 'E-mail', href: 'mailto:ahnerttrenha@gmail.com' },
];
