// ============================================================
//  ENGLISH VERSION — same structure as data.js
//  Edit the text here; links and emails stay in sync by hand.
// ============================================================

const PORTFOLIO_EN = {
  nome: "Vitor Santos",
  cargo: "Front-end developer",
  resumo:
    "I build fast, accessible and easy-to-use web interfaces with React, TypeScript and SAP UI5. I also understand what happens behind the screen, which makes integrating with APIs and systems easier.",
  localizacao: "Brazil, remote work",
  disponivel: true,

  fluxo: {
    pacote: "Order 11078",
    legenda: "My focus is the screen. I know the path the data takes after it. Choose a step.",
    visaoGeral: {
      titulo: "The screen is where I work the most",
      texto:
        "An order starts on a screen, goes through a service and integrations, and comes back to the screen with the response. I build that screen and know the rest of the path, which makes back-end integration simpler.",
    },
    camadas: [
      {
        id: "tela",
        foco: true,
        nome: "Screen",
        resumo: "React, TypeScript and SAP UI5",
        titulo: "Interfaces people use all day long",
        texto:
          "Web applications with React and TypeScript and Fiori apps with SAP UI5: lists, dashboards, validated forms and data entry flows. I take care of accessibility, performance and the loading, error and empty states.",
        tecnologias: ["React", "TypeScript", "JavaScript", "SAP UI5", "Fiori", "HTML and CSS", "Styled Components", "Accessibility", "UI testing"],
      },
      {
        id: "servico",
        nome: "Service",
        resumo: "Node.js and SAP CAP",
        titulo: "I know the APIs that feed the screen",
        texto:
          "I create and adjust REST and OData services with Node.js, Express and SAP CAP when the screen needs new data or a new rule.",
        tecnologias: ["Node.js", "Express", "SAP CAP", "REST", "OData"],
      },
      {
        id: "integracao",
        nome: "Integration",
        resumo: "SAP CPI and BPA",
        titulo: "Integrations and automations between systems",
        texto:
          "I have worked on SAP Cloud Integration (CPI) flows and SAP Build Process Automation workflows, which helps me understand where the screen's data comes from and where it goes.",
        tecnologias: ["SAP CPI", "SAP Build Process Automation", "SAP BTP"],
      },
      {
        id: "dados",
        nome: "Data",
        resumo: "SQL and MongoDB",
        titulo: "The data behind the screens",
        texto: "Queries and modeling in relational and document databases, enough to investigate an issue end to end.",
        tecnologias: ["SQL", "MySQL", "SQL Server", "MongoDB"],
      },
    ],
    base: ["Git and GitHub", "CI/CD", "Docker", "AWS", "Jenkins", "Agile methods"],
  },

  sobre: [
    "I have been working in front-end development since 2021. Most of my experience is with SAP UI5 in SAP BTP projects, and I also build with React and TypeScript.",
    "I like turning complex processes into simple screens, and delivering in short cycles, close to the team and to the people who use the system.",
  ],

  apoioIA: {
    titulo: "How these projects were made",
    texto:
      "These projects were developed with the support of Claude, Anthropic's AI assistant. Every one of them went through my review and approval before being published.",
    rodape: "Site built with HTML, CSS and JavaScript, with the support of Claude. Reviewed and approved by me.",
  },

  projetos: [
    {
      titulo: "Caderneta",
      subtitulo: "Personal finance in modern React",
      status: "pronto",
      texto:
        "Shows at a glance where the month's income went, with a bar split by category and a chart of the last 6 months. It has transactions with filters kept in the URL and delete with Undo, plus savings goals that calculate how much to save each month. It accepts transactions in US dollars at today's (editable) exchange rate, and in English it shows everything converted to dollars. It runs without a back-end: a mocked REST API built with MSW answers in the browser and in the tests.",
      ficha: [
        ["Stack", "React 19, TypeScript (strict), Vite, React Router"],
        ["Data", "TanStack Query with an API mocked by MSW"],
        ["Forms", "React Hook Form and Zod"],
        ["Currencies", "Reais and US dollars, rate from AwesomeAPI with an offline fallback"],
        ["Quality", "55 tests with Vitest and Testing Library, accessibility, layout down to 375px"],
      ],
      repo: "https://github.com/VitorSilva-dev/react-financas",
      demo: "https://vitorsilva-dev.github.io/react-financas/?lang=en",
    },
    {
      titulo: "Order Management",
      subtitulo: "SAP UI5 app to browse and create sales orders",
      status: "pronto",
      texto:
        "List with forgiving search and a status filter, order details in an ObjectPage, and an order form with line items, a live total and validation. It writes through OData V2 and runs entirely in the browser with a MockServer, so it has a live demo.",
      ficha: [
        ["Stack", "OpenUI5 1.148, OData V2, FlexibleColumnLayout, ObjectPage"],
        ["Order form", "Field and item validation, live total, POST of header and items with rollback"],
        ["Quality", "QUnit tests, business rules kept out of the controller"],
        ["Decision", "MockServer with real Northwind data, because the public service does not allow CORS"],
      ],
      repo: "https://github.com/VitorSilva-dev/ui5-gestao-pedidos",
      demo: "https://vitorsilva-dev.github.io/ui5-gestao-pedidos/?sap-ui-language=en",
    },
    {
      titulo: "Field Team Planning",
      subtitulo: "Technician schedule in SAP UI5 with TypeScript",
      status: "pronto",
      texto:
        "Each technician is a row in the PlanningCalendar, and jobs can be created, dragged between technicians and time slots, and resized. The app blocks technicians without the required skill, warns about schedule conflicts and calculates the week's occupancy.",
      ficha: [
        ["Stack", "OpenUI5 1.148, TypeScript, UI5 Tooling 4"],
        ["Highlights", "PlanningCalendar, drag and drop, conflict detection"],
        ["Quality", "25 tests with QUnit and OPA5"],
        ["Deploy", "GitHub Actions publishing to GitHub Pages"],
      ],
      repo: "https://github.com/VitorSilva-dev/ui5-planejamento-equipe",
      demo: "https://vitorsilva-dev.github.io/ui5-planejamento-equipe/?sap-ui-language=en",
    },
    {
      titulo: "Help Desk",
      subtitulo: "IT ticketing in SAP CAP with Fiori Elements",
      status: "pronto",
      texto:
        "OData V4 API in SAP CAP for opening and handling IT tickets. The SLA deadline comes from the priority, the status only changes through actions validated on the server, and each role (requester or agent) only sees what it is allowed to. The Fiori Elements UI is generated from annotations. It runs locally with one command; the README has screenshots.",
      ficha: [
        ["Back-end", "SAP CAP (Node.js), CDS, OData V4"],
        ["UI", "Fiori Elements: List Report and Object Page"],
        ["Security", "Roles with access restrictions and validated actions"],
        ["Quality", "29 tests with Jest and cds.test"],
      ],
      repo: "https://github.com/VitorSilva-dev/cap-help-desk",
      demo: "",
    },
  ],

  experiencia: [
    {
      cargo: "SAP BTP and full-stack developer",
      empresa: "HCMX",
      periodo: "Sep 2024 to present",
      itens: [
        "Interfaces with React and SAP UI5, focused on usability and performance.",
        "APIs and services with Node.js and SAP CAP integrating enterprise systems.",
        "Automations and integrations with SAP CPI and other SAP BTP services.",
      ],
    },
    {
      cargo: "Front-end developer",
      empresa: "Lab2Dev",
      periodo: "Nov 2021 to Sep 2024",
      itens: [
        "Development and maintenance of interfaces with SAP UI5, React and JavaScript.",
        "Troubleshooting technical issues and improving usability with the team.",
        "Automation workflows in SAP Process Automation.",
      ],
    },
  ],

  formacao: [
    { curso: "Associate degree (Technologist) in Systems Analysis and Development", instituicao: "Centro Universitário Facens" },
    { curso: "Technical diploma in Systems Analysis and Development", instituicao: "Etec Fernando Prestes" },
  ],

  contato: {
    texto: "Looking for someone to build or improve web interfaces? Write to me.",
    email: "vvsspp423@gmail.com",
    github: "https://github.com/VitorSilva-dev",
    linkedin: "https://www.linkedin.com/in/vitors-santos/",
    curriculo: "",
  },
};
