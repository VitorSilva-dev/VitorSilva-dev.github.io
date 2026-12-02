// ============================================================
//  EDITE AQUI — todo o conteúdo do portfólio vem deste arquivo
// ============================================================

const PORTFOLIO = {
  nome: "Vitor Santos",
  cargo: "Desenvolvedor front-end",
  resumo:
    "Construo interfaces web rápidas, acessíveis e fáceis de usar com React, TypeScript e SAP UI5. Também entendo o que acontece depois da tela, o que facilita integrar com APIs e sistemas.",
  localizacao: "Brasil, trabalho remoto",
  disponivel: true, // mostra "Disponível para novas oportunidades"

  // O fluxo do topo da página: a tela é o foco; as demais etapas são conhecimento de apoio.
  // "foco: true" marca a etapa principal (fica em destaque e aberta por padrão).
  fluxo: {
    pacote: "Pedido 11078",
    legenda: "Meu foco é a tela. Conheço o caminho que os dados fazem depois dela. Escolha uma etapa.",
    visaoGeral: {
      titulo: "A tela é onde eu mais trabalho",
      texto:
        "Um pedido nasce numa tela, passa por um serviço e por integrações e volta para a tela com a resposta. Construo essa tela e conheço o resto do caminho, o que torna a integração com o back-end mais simples.",
    },
    camadas: [
      {
        id: "tela",
        foco: true,
        nome: "Tela",
        resumo: "React, TypeScript e SAP UI5",
        titulo: "Interfaces que as pessoas usam o dia inteiro",
        texto:
          "Aplicações web com React e TypeScript e apps Fiori com SAP UI5: listas, painéis, formulários com validação e fluxos de cadastro. Cuido de acessibilidade, desempenho e dos estados de carregamento, erro e vazio.",
        tecnologias: ["React", "TypeScript", "JavaScript", "SAP UI5", "Fiori", "HTML e CSS", "Styled Components", "Acessibilidade", "Testes de interface"],
      },
      {
        id: "servico",
        nome: "Serviço",
        resumo: "Node.js e SAP CAP",
        titulo: "Conheço as APIs que alimentam a tela",
        texto:
          "Crio e ajusto serviços REST e OData com Node.js, Express e SAP CAP quando a tela precisa de um dado ou de uma regra nova.",
        tecnologias: ["Node.js", "Express", "SAP CAP", "REST", "OData"],
      },
      {
        id: "integracao",
        nome: "Integração",
        resumo: "SAP CPI e BPA",
        titulo: "Integrações e automações entre sistemas",
        texto:
          "Já atuei em fluxos no SAP Cloud Integration (CPI) e em automações no SAP Build Process Automation, o que me ajuda a entender de onde vêm e para onde vão os dados da tela.",
        tecnologias: ["SAP CPI", "SAP Build Process Automation", "SAP BTP"],
      },
      {
        id: "dados",
        nome: "Dados",
        resumo: "SQL e MongoDB",
        titulo: "Dados por trás das telas",
        texto: "Consultas e modelagem em bancos relacionais e de documentos, o suficiente para investigar um problema de ponta a ponta.",
        tecnologias: ["SQL", "MySQL", "SQL Server", "MongoDB"],
      },
    ],
    // O que sustenta todas as camadas
    base: ["Git e GitHub", "CI/CD", "Docker", "AWS", "Jenkins", "Metodologias ágeis"],
  },

  sobre: [
    "Trabalho com desenvolvimento front-end desde 2021. Minha maior experiência é com SAP UI5 em projetos SAP BTP, e também desenvolvo com React e TypeScript.",
    "Gosto de transformar processos complexos em telas simples, e de entregar em ciclos curtos, perto do time e de quem usa o sistema.",
  ],

  // Projetos exibidos em "Trabalho", na ordem da lista.
  // status: "pronto" mostra os links; "em construção" mostra o aviso e esconde os links.
  projetos: [
    {
      titulo: "Gestão de Pedidos",
      subtitulo: "App SAP UI5 para consultar e cadastrar pedidos",
      status: "pronto",
      texto:
        "Lista com busca e filtro por status, detalhe do pedido em ObjectPage e um cadastro com itens, total em tempo real e validação. Grava via OData V2 e roda inteiro no navegador com MockServer, por isso tem demo ao vivo.",
      ficha: [
        ["Stack", "OpenUI5 1.148, OData V2, FlexibleColumnLayout, ObjectPage"],
        ["Cadastro", "Validação de campos e itens, total em tempo real, POST de cabeçalho e itens"],
        ["Qualidade", "Testes QUnit, regras de negócio isoladas do controller"],
        ["Decisão", "MockServer com dados reais do Northwind, porque o serviço público não aceita CORS"],
      ],
      repo: "https://github.com/VitorSilva-dev/ui5-gestao-pedidos",
      demo: "https://vitorsilva-dev.github.io/ui5-gestao-pedidos/",
    },
    {
      titulo: "Projeto React",
      subtitulo: "Aplicação web moderna com React e TypeScript",
      status: "em construção",
      texto:
        "Um app com cara de produto real: rotas, dados de servidor com cache, formulários validados, tema claro e escuro e demo publicada sem depender de back-end.",
      ficha: [
        ["Stack", "React 19, TypeScript, Vite, TanStack Query, React Hook Form e Zod"],
        ["Dados", "API simulada com MSW, para a demo funcionar no GitHub Pages"],
        ["Qualidade", "Vitest e Testing Library, acessibilidade e layout até 375px"],
      ],
      repo: "",
      demo: "",
    },
    {
      titulo: "Projeto SAP CAP",
      subtitulo: "Serviço OData V4 com app Fiori Elements",
      status: "em construção",
      texto:
        "Um back-end em SAP CAP com regras de negócio, ações e permissões por papel, e um app Fiori Elements gerado a partir de anotações.",
      ficha: [
        ["Stack", "SAP CAP (Node.js), CDS, OData V4, SQLite"],
        ["Tela", "Fiori Elements: List Report e Object Page"],
        ["Qualidade", "Testes com cds.test cobrindo regras e permissões"],
      ],
      repo: "",
      demo: "",
    },
    {
      titulo: "Projeto SAP UI5 com TypeScript",
      subtitulo: "Segundo app UI5, com foco no que o primeiro não mostra",
      status: "em construção",
      texto:
        "Um app UI5 escrito em TypeScript com UI5 Tooling, com recursos como gráficos, filtros avançados e exportação, testado com QUnit e OPA5.",
      ficha: [
        ["Stack", "SAP UI5, TypeScript, UI5 Tooling"],
        ["Qualidade", "QUnit e OPA5, publicação automática no GitHub Pages"],
      ],
      repo: "",
      demo: "",
    },
  ],

  experiencia: [
    {
      cargo: "Desenvolvedor SAP BTP e fullstack",
      empresa: "HCMX",
      periodo: "Set 2024 até hoje",
      itens: [
        "Interfaces com React e SAP UI5, com foco em usabilidade e desempenho.",
        "APIs e serviços com Node.js e SAP CAP integrando sistemas corporativos.",
        "Automações e integrações com SAP CPI e outras soluções do SAP BTP.",
      ],
    },
    {
      cargo: "Desenvolvedor front-end",
      empresa: "Lab2Dev",
      periodo: "Nov 2021 a Set 2024",
      itens: [
        "Desenvolvimento e manutenção de interfaces com SAP UI5, React e JavaScript.",
        "Diagnóstico de problemas técnicos e melhorias de usabilidade com a equipe.",
        "Fluxos de automação no SAP Process Automation.",
      ],
    },
  ],

  formacao: [
    { curso: "Tecnólogo em Análise e Desenvolvimento de Sistemas", instituicao: "Centro Universitário Facens" },
    { curso: "Técnico em Análise e Desenvolvimento de Sistemas", instituicao: "Etec Fernando Prestes" },
  ],

  contato: {
    texto: "Procurando alguém para construir ou evoluir interfaces web? Escreva para mim.",
    email: "vvsspp423@gmail.com",
    github: "https://github.com/VitorSilva-dev",
    linkedin: "https://www.linkedin.com/in/vitors-santos/",
    curriculo: "", // ex.: "curriculo.pdf" (coloque o arquivo na mesma pasta)
  },
};
