import { type Projeto } from '@/types/portfolio';

export const PROJETOS_DADOS: Projeto[] = [
  {
    id: 'api-1',
    title: 'Rede de Apoio para Pacientes Renais',
    type: 'academic',
    semestre: '1º Semestre',
    description: 'Projeto acadêmico desenvolvido com o objetivo de criar uma plataforma digital de apoio a pacientes com doença renal crônica, facilitando o acesso a informações e recursos para pacientes e acompanhantes. O desenvolvimento foi conduzido utilizando a metodologia ágil Scrum, com organização das atividades em sprints e entregas incrementais.',
    imgSrc: '/assets/projetos/api1.png', 
    repositorio: 'https://github.com/TeamHiveAPI/API-2023.2',
    tecnologias: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    contribuicao: {
  resumo: 'Atuei como desenvolvedor, participando também do planejamento e da organização das atividades da equipe.',

  atividades: [
    'Responsividade: desenvolvimento e adaptação das interfaces para diferentes dispositivos.',
    'Visualização de dados: criação de gráficos utilizando Chart.js.',
    'Refatoração de CSS: centralização de estilos duplicados.',
    'Planejamento ágil: participação na elaboração de tarefas e Sprint Backlogs.'
  ]
},
    hardskills: ["Desenvolvimento de interfaces responsivas",
    "Visualização de dados com Chart.js",
    "Refatoração e organização de CSS",
    "Desenvolvimento web com Python e Flask"],
    softskills: ["Colaboração e trabalho em equipe",
    "Comunicação interpessoal",
    "Planejamento e organização",
    "Resolução de problemas"],
  },
 {
  id: 'api-2',
  title: 'Sistema Service Desk',
  type: 'academic',
  semestre: '2º Semestre',

  description:
    'Projeto Integrador desenvolvido com o objetivo de construir uma solução para gestão de chamados de serviços, contemplando funcionalidades de cadastro, abertura e acompanhamento de solicitações, além do gerenciamento de SLA (Acordo de Nível de Serviço). A plataforma busca otimizar o planejamento, o controle e o acompanhamento dos atendimentos, considerando diferentes níveis de acesso e uma experiência de uso intuitiva.',

  imgSrc: '/assets/projetos/api2.png',

  repositorio:
    'https://github.com/Sync-FATEC/API-2024.1-2SEM',

  tecnologias: ['React', 'TypeScript', 'Node.js', 'MySQL'],

  contribuicao: {
    resumo:
      'Atuei exclusivamente no desenvolvimento Front-end, sendo responsável pela estruturação inicial das interfaces e pela padronização visual do sistema. Também participei da integração com o Back-end, conectando as interfaces aos serviços disponibilizados pela API.',

    atividades: [
      'Estruturação das páginas: criação dos templates e estruturas-base, estabelecendo um padrão para o desenvolvimento das interfaces.',

      'Componentização: desenvolvimento de componentes reutilizáveis para diferentes partes do sistema, reduzindo duplicações e facilitando a manutenção.',

      'Integração Front-end e Back-end: configuração e utilização das rotas da API, conectando as interfaces aos serviços do sistema e validando o funcionamento das funcionalidades integradas.',

      'Padronização das interfaces: organização dos elementos visuais para manter consistência entre as diferentes páginas da aplicação.'
    ]
  },

  hardskills: [
    'Arquitetura de componentes React',
    'Desenvolvimento com TypeScript',
    'Componentização e reutilização de código',
    'Integração com APIs REST'
  ],

  softskills: [
    'Trabalho em equipe',
    'Organização e planejamento',
    'Aprendizado de novas tecnologias',
    'Colaboração entre equipes'
  ]
},
  {
  id: 'api-3',
  title: 'Sistema de Transparência FAPG',
  type: 'academic',
  semestre: '3º Semestre',
  description: 'Projeto Integrador desenvolvido com o objetivo de criar um portal de transparência para a Fundação de Apoio à Pesquisa de Pós-Graduandos (FAPG). A plataforma permite a inserção e consulta de projetos, buscas avançadas por meio de filtros e visualização de estatísticas em gráficos interativos, promovendo o acesso transparente e facilitado às informações públicas.',
  imgSrc: '/assets/projetos/api3.png',
  repositorio: 'https://github.com/Sync-FATEC/API-2024.2-3SEM',
  tecnologias: ['React', 'TypeScript', 'TailwindCSS', 'Java'],

  contribuicao: {
    resumo: 'Atuei no desenvolvimento Full Stack, sendo responsável pela responsividade das interfaces e pela implementação dos filtros de busca no Back-end, além da integração entre os serviços desenvolvidos em Java e o Front-end da aplicação.',
    atividades: [
      'Responsividade: adaptação das interfaces para diferentes tamanhos de tela e dispositivos, proporcionando uma experiência de uso consistente.',
      'Desenvolvimento Back-end: implementação da lógica de filtros de busca utilizando Java, permitindo consultas mais específicas aos projetos cadastrados.',
      'Integração Front-end e Back-end: conexão das interfaces desenvolvidas em React com os serviços disponibilizados pelo Back-end, garantindo o funcionamento dos filtros de pesquisa.',
      'Desenvolvimento Front-end: implementação e ajustes das interfaces utilizando React, TypeScript e TailwindCSS.'
    ]
  },

  hardskills: [
    'Desenvolvimento de interfaces responsivas',
    'Implementação de filtros e consultas de dados',
    'Integração entre Front-end e Back-end',
    'Desenvolvimento de funcionalidades Full Stack'
  ],

  softskills: [
    'Trabalho em equipe',
    'Resolução de problemas',
    'Organização e planejamento',
    'Adaptabilidade e aprendizado contínuo'
  ],
},

{
  id: 'api-4',
  title: 'Monitoramento de Estações Meteorológicas',
  type: 'academic',
  semestre: '4º Semestre',

  description: 'Projeto Integrador desenvolvido com o objetivo de criar um sistema de monitoramento de estações meteorológicas utilizando dispositivos ESP32 e sensores para coleta de dados ambientais. A solução integra comunicação IoT por meio do protocolo MQTT e de um broker, permitindo o envio das informações coletadas para uma API e seu armazenamento em banco de dados. Os dados são disponibilizados em uma interface web para acompanhamento e visualização das informações.',

  imgSrc: '/assets/projetos/api4.png',
  repositorio: 'https://github.com/TeamHiveAPI/API-2025.01',

  tecnologias: [
    'ESP32',
    'C++',
    'MQTT',
    'Python',
    'FastAPI',
    'PostgreSQL',
    'React',
    'TypeScript'
  ],

  contribuicao: {
    resumo: 'Minha atuação no projeto aconteceu em duas etapas. Inicialmente, atuei como Scrum Master, participando da organização da equipe e do planejamento da arquitetura de comunicação entre o ESP32 e o Back-end. Posteriormente, ao integrar outra equipe como desenvolvedor, implementei a estrutura de comunicação planejada e atuei no desenvolvimento dos serviços Back-end responsáveis pelo recebimento e processamento dos dados enviados pelos dispositivos.',

    atividades: [
      'Planejamento da arquitetura IoT: estruturação do fluxo de comunicação entre os dispositivos ESP32 e o Back-end, definindo a utilização do protocolo MQTT e de um broker para transmissão dos dados.',
      'Organização ágil: atuação como Scrum Master na primeira equipe, apoiando o planejamento das atividades e a organização do desenvolvimento.',
      'Desenvolvimento Back-end: implementação dos serviços utilizando Python e FastAPI para receber e processar os dados enviados pelas estações meteorológicas.',
      'Integração MQTT: implementação da comunicação entre os dispositivos e os serviços Back-end, aplicando a arquitetura planejada inicialmente.',
      'Persistência de dados: integração com PostgreSQL para armazenamento das informações coletadas pelas estações.'
    ]
  },

  hardskills: [
    'Arquitetura de comunicação IoT',
    'Integração de dispositivos embarcados',
    'Implementação de comunicação MQTT',
    'Desenvolvimento de APIs REST',
    'Persistência e gerenciamento de dados',
    'Planejamento de arquitetura de software'
  ],

  softskills: [
    'Liderança e organização de equipe',
    'Visão sistêmica',
    'Planejamento e organização',
    'Colaboração entre equipes',
    'Resolução de problemas',
    'Adaptabilidade'
  ],
},

  {
  id: 'api-5',
  title: 'PrecedentIA — IA Jurídica',
  type: 'academic',
  semestre: '5º Semestre',
  description: 'Projeto Integrador desenvolvido em parceria com a Xertica.ai para solucionar desafios relacionados à sobrecarga dos fluxos de trabalho jurídicos. O PrecedentIA utiliza Inteligência Artificial Generativa para automatizar a triagem de documentos e auxiliar na busca e análise de precedentes jurídicos, sugerindo fundamentos relevantes para apoiar a atividade jurídica.',

  imgSrc: '/assets/projetos/precedentia.png',
  repositorio: 'https://github.com/FR0M-ZER0/PrecedentIA',

  tecnologias: [
    'Flutter',
    'Dart',
    'Python',
    'FastAPI',
    'OpenAI',
    'Qdrant',
    'Docker',
    'OCI'
  ],

  contribuicao: {
    resumo: 'Atuei na liderança técnica do desenvolvimento Front-end mobile, participando desde o levantamento de requisitos até a estruturação e implementação da aplicação. Fui responsável pela definição da arquitetura do Front-end, criação dos templates-base e desenvolvimento das interfaces em Flutter, além da integração com as APIs do Back-end.',

    atividades: [
      'Levantamento de requisitos: participação ativa na identificação das necessidades do projeto e compreensão das regras de negócio junto à equipe.',
      'Arquitetura mobile: definição e organização da estrutura do Front-end, estabelecendo uma base para o desenvolvimento e a manutenção da aplicação.',
      'Templates e interfaces: criação dos templates-base e desenvolvimento das interfaces mobile utilizando Flutter e Dart.',
      'Integração com APIs: implementação da comunicação entre a aplicação mobile e os serviços disponibilizados pelo Back-end.',
      'Alinhamento técnico: participação nas cerimônias ágeis e reuniões de alinhamento, colaborando com a equipe para manter a integração entre as diferentes partes da solução.'
    ]
  },

  hardskills: [
    'Arquitetura de aplicações mobile',
    'Desenvolvimento de interfaces mobile',
    'Componentização e organização de código',
    'Integração e consumo de APIs REST',
    'Levantamento e análise de requisitos'
  ],

  softskills: [
    'Liderança técnica',
    'Visão sistêmica',
    'Comunicação interpessoal',
    'Colaboração multidisciplinar',
    'Organização e planejamento',
    'Adaptabilidade'
  ],
},
{
  id: 'api-6',
  title: 'SideBrain — Coach Inteligente para Desenvolvimento de Habilidades',
  type: 'academic',
  semestre: '6º Semestre',

  description: 'Projeto Integrador desenvolvido com o objetivo de ajudar pessoas a desenvolver novas habilidades por meio de jornadas de aprendizagem personalizadas. A plataforma utiliza Processamento de Linguagem Natural e Inteligência Artificial para atuar como um mentor virtual, identificando o nível de conhecimento do usuário, auxiliando na definição de objetivos e propondo atividades adaptadas às suas necessidades. A solução também acompanha a evolução do aprendizado, oferecendo feedback e elementos de gamificação para tornar a experiência mais engajadora.',

  imgSrc: '/assets/projetos/sidebrain.png',
  repositorio: 'https://github.com/FR0M-ZER0/Sidebrain',

  tecnologias: [
    'React',
    'TypeScript',
    'Python',
    'FastAPI',
    'PostgreSQL',
    'OpenAI API'
  ],

  contribuicao: {
    resumo: 'Atuei como Product Owner, sendo responsável por compreender as necessidades do cliente, conduzir o levantamento e a organização dos requisitos e traduzir as demandas em funcionalidades para o produto. Também fui responsável por manter a comunicação entre cliente e equipe de desenvolvimento, alinhando expectativas, esclarecendo o escopo e contribuindo para que todos tivessem uma visão compartilhada dos objetivos da solução.',

    atividades: [
      'Levantamento de requisitos: identificação e organização das necessidades do cliente, transformando demandas em requisitos e funcionalidades do sistema.',
      'Definição do produto: participação na construção e no alinhamento do escopo, contribuindo para estabelecer os objetivos e as prioridades da solução.',
      'Gestão do Product Backlog: organização e detalhamento das histórias de usuário, mantendo as funcionalidades alinhadas às necessidades do produto.',
      'Comunicação com o cliente: atuação como ponto de contato entre cliente e equipe, esclarecendo dúvidas, alinhando expectativas e compartilhando decisões.',
      'Alinhamento da equipe: comunicação dos requisitos e regras de negócio aos desenvolvedores, buscando garantir uma compreensão comum das funcionalidades e entregas esperadas.'
    ]
  },

  hardskills: [
    'Engenharia de requisitos',
    'Modelagem de regras de negócio',
    'Gestão de Product Backlog',
    'Escrita e detalhamento de histórias de usuário',
    'Priorização de funcionalidades',
    'Documentação de requisitos'
  ],

  softskills: [
    'Comunicação interpessoal',
    'Liderança e colaboração',
    'Visão de produto',
    'Organização e planejamento',
    'Negociação e alinhamento de expectativas',
    'Pensamento analítico'
  ],
},
{
  id: 'personal-2',
  title: 'SmartPanel — Gerenciador de Formulários Dinâmicos',
  type: 'personal',
  description: 'Aplicação desenvolvida inicialmente como projeto acadêmico, com o objetivo de facilitar a criação, organização e gerenciamento de formulários dinâmicos para coleta de dados em projetos públicos ou privados. A solução foi projetada para utilização em atividades de campo, considerando cenários com conectividade instável. Atualmente, o projeto está em evolução, com perspectiva de comercialização e lançamento futuro.',

  imgSrc: '/assets/projetos/smartpanel.png',
  repositorio: 'https://github.com/ClaudioJaymeDiniz/app-mobile.git',

  tecnologias: [
    'Python',
    'FastAPI',
    'PostgreSQL',
    'React Native',
    'TypeScript',
    'SQLite'
  ],

  contribuicao: {
    resumo: 'Atuei no desenvolvimento da solução, com foco na arquitetura Offline-first e na comunicação entre a aplicação mobile e o Back-end. Fui responsável pela implementação da persistência local utilizando SQLite e da lógica de sincronização dos dados com o PostgreSQL por meio de uma API desenvolvida com FastAPI, permitindo a continuidade das operações mesmo em ambientes sem conexão com a internet.',

    atividades: [
      'Arquitetura Offline-first: estruturação da aplicação para permitir a utilização dos formulários e o armazenamento de informações localmente, mesmo sem conexão com a internet.',
      'Persistência local: implementação do armazenamento de dados utilizando SQLite na aplicação mobile.',
      'Sincronização de dados: desenvolvimento da lógica de sincronização entre o banco local SQLite e o PostgreSQL, utilizando os serviços disponibilizados pela API.',
      'Desenvolvimento Back-end: implementação de serviços e endpoints com FastAPI para comunicação e persistência dos dados.',
      'Integração mobile e Back-end: implementação da comunicação entre a aplicação React Native e a API, contemplando o fluxo de envio e atualização das informações.'
    ]
  },

  hardskills: [
    'Arquitetura de aplicações Offline-first',
    'Persistência e sincronização de dados',
    'Modelagem e gerenciamento de bancos de dados',
    'Desenvolvimento de APIs REST',
    'Desenvolvimento de aplicações mobile',
    'Integração entre sistemas'
  ],

  softskills: [
    'Visão de produto',
    'Autonomia e proatividade',
    'Organização e planejamento',
    'Negociação e relacionamento com clientes',
    'Resolução de problemas',
    'Empreendedorismo'
  ],
},

{
  id: 'personal-1',
  title: 'Website Institucional — Escola de Capoeira Benaias',
  type: 'personal',
  description: 'Website institucional desenvolvido para a Escola de Capoeira Benaias, com o objetivo de modernizar sua presença digital, fortalecer a divulgação do trabalho desenvolvido pela instituição e facilitar o acesso de novos alunos a informações sobre modalidades, treinos, eventos, projetos e a história da escola. O projeto está em evolução contínua, recebendo melhorias de interface, conteúdo e funcionalidades.',

  imgSrc: '/assets/projetos/benaias.png',
  repositorio: 'https://ceecbenaias.com.br/',

  tecnologias: [
    'Next.js',
    'React',
    'TypeScript',
    'TailwindCSS',
    
  ],

  contribuicao: {
    resumo: 'Responsável por todo o ciclo de desenvolvimento do projeto, desde o levantamento inicial das necessidades junto ao mestre de capoeira até a implementação, publicação e evolução contínua do website. Atuo na definição da estrutura, desenvolvimento das interfaces, organização dos conteúdos e otimização da presença digital da instituição.',

    atividades: [
      'Levantamento de requisitos: realização de reuniões de briefing com o responsável pela escola para compreender suas necessidades, objetivos e identidade cultural.',
      'UI Design: planejamento e desenvolvimento da identidade visual e das interfaces, buscando transmitir a essência da capoeira e da instituição.',
      'Desenvolvimento Front-end: implementação das páginas e componentes utilizando Next.js, React, TypeScript e TailwindCSS.',
      'Responsividade: adaptação das interfaces para diferentes dispositivos, proporcionando uma experiência consistente em celulares, tablets e computadores.',
      'Publicação e infraestrutura: configuração do ambiente de hospedagem, publicação da aplicação e configuração de domínio.',
      'SEO e desempenho: implementação de práticas de otimização para mecanismos de busca e melhoria da experiência de navegação.',
      'Evolução contínua: manutenção, ajustes e implementação gradual de melhorias visuais e funcionais conforme as necessidades do projeto.'
    ]
  },

  hardskills: [
    'Desenvolvimento de aplicações web',
    'Arquitetura de interfaces e componentes',
    'Desenvolvimento de interfaces responsivas',
    'Otimização para mecanismos de busca (SEO)',
    'Deploy e configuração de domínio',
    'Otimização de desempenho'
  ],

  softskills: [
    'Gestão e relacionamento com clientes',
    'Comunicação interpessoal',
    'Autonomia e proatividade',
    'Organização e planejamento',
    'Criatividade e resolução de problemas',
    'Aprendizado contínuo'
  ],
},
];