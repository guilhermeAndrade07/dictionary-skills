'use strict';
// Os dados do catálogo ficam neste arquivo, sem requisições ou armazenamento.
// Campos opcionais: repo, source, verified, note e installs (somente com fonte).
const categories = [
  {id:'pesquisa',name:'Pesquisa',icon:'search'},
  {id:'design',name:'Design',icon:'palette'},
  {id:'codigo',name:'Código',icon:'code'},
  {id:'automacao',name:'Automação',icon:'settings-2'},
  {id:'planejamento',name:'Planejamento',icon:'compass'},
  {id:'midia',name:'Mídia & IA',icon:'clapperboard'},
  {id:'marketing',name:'Marketing',icon:'trending-up'},
  {id:'infra',name:'Infra & Segurança',icon:'shield-check'}
];
const skills = [
  {
    "id": "web-search",
    "cat": "pesquisa",
    "name": "web-search",
    "tagline": "Pesquise com Tavily e Exa e extraia conteúdo de páginas pela CLI inference.sh.",
    "summary": "Orienta buscas web e extração de conteúdo com aplicativos Tavily e Exa pela CLI inference.sh. Inclui exemplos de respostas com fontes e de combinação dos resultados com modelos de linguagem.",
    "highlights": [
      "Busca com Tavily e Exa",
      "Extração de texto a partir de URLs",
      "Exemplos de pesquisa seguida de síntese"
    ],
    "tags": [
      "busca web",
      "extração",
      "inference.sh"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/skillssh/skills --skill web-search"
      }
    ],
    "repo": "https://github.com/skillssh/skills",
    "source": "https://github.com/skillssh/skills/blob/0cbf91c26ada28702c79962406286f0c14292150/tools/llm/web-search/SKILL.md",
    "verified": true,
    "note": "O endereço skillssh/skills redireciona para inference-sh/skills; repo e comando do catálogo foram preservados. O uso documentado depende da CLI belt e de autenticação no serviço inference.sh."
  },
  {
    "id": "find-skills",
    "cat": "pesquisa",
    "name": "find-skills",
    "tagline": "Encontre skills instaláveis para uma necessidade e confira suas fontes.",
    "summary": "Ajuda a identificar capacidades disponíveis como skills no ecossistema aberto. Orienta a pesquisa pela CLI Skills, a avaliação das fontes e a apresentação de opções de instalação.",
    "highlights": [
      "Busca por palavras-chave na CLI Skills",
      "Verificação da origem antes de recomendar",
      "Apresentação de comandos de instalação"
    ],
    "tags": [
      "descoberta",
      "skills"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/vercel-labs/skills --skill find-skills"
      }
    ],
    "repo": "https://github.com/vercel-labs/skills",
    "source": "https://github.com/vercel-labs/skills/blob/b716f9dc2ba36b6aa8f0080615e5a3a6caeac63b/skills/find-skills/SKILL.md",
    "verified": true
  },
  {
    "id": "agent-browser",
    "cat": "pesquisa",
    "name": "agent-browser",
    "tagline": "Automatize navegação, formulários, capturas e extração de dados no navegador.",
    "summary": "Apresenta a CLI agent-browser para interação com páginas por Chrome ou Chromium via CDP. O arquivo atual funciona como entrada para guias versionados de navegação, testes exploratórios e outras tarefas especializadas.",
    "highlights": [
      "Snapshots de acessibilidade com referências de elementos",
      "Preenchimento de formulários e capturas de tela",
      "Guias especializados para testes e aplicativos Electron"
    ],
    "tags": [
      "navegador",
      "automação",
      "testes"
    ],
    "install": [
      {
        "label": "Instalar a CLI",
        "cmd": "npm install -g agent-browser"
      },
      {
        "label": "Instalar o navegador",
        "cmd": "agent-browser install"
      },
      {
        "label": "Adicionar as skills do repositório",
        "cmd": "npx skills add https://github.com/vercel-labs/agent-browser"
      }
    ],
    "repo": "https://github.com/vercel-labs/agent-browser",
    "source": "https://github.com/vercel-labs/agent-browser/blob/f18b8bb5275ea2be22fca5e6856886827468f41e/skills/agent-browser/SKILL.md",
    "verified": true,
    "note": "O SKILL atual é uma entrada de descoberta; os guias de uso são fornecidos pela própria CLI. Os três comandos foram apenas registrados, não executados."
  },
  {
    "id": "grill-with-docs",
    "cat": "pesquisa",
    "name": "grill-with-docs",
    "tagline": "Refine planos por entrevista e registre glossário e decisões arquiteturais.",
    "summary": "Combina uma entrevista de aprofundamento com a construção do modelo de domínio do projeto. Delega às skills grilling e domain-modeling para esclarecer decisões e manter glossário e registros arquiteturais.",
    "highlights": [
      "Entrevista para refinar planos e decisões",
      "Registro de terminologia no glossário",
      "Documentação de decisões em ADRs"
    ],
    "tags": [
      "entrevista",
      "documentação",
      "domínio"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill grill-with-docs"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/grill-with-docs/SKILL.md",
    "verified": true
  },
  {
    "id": "research",
    "cat": "pesquisa",
    "name": "research",
    "tagline": "Delegue pesquisa documental e receba um registro Markdown com fontes por afirmação.",
    "summary": "Investiga perguntas em documentação oficial, código-fonte, especificações e APIs de primeira parte. Orienta um agente em segundo plano a registrar os resultados em um arquivo Markdown com fontes para cada afirmação.",
    "highlights": [
      "Pesquisa em fontes primárias",
      "Delegação com contexto novo",
      "Resultados em Markdown dentro do repositório"
    ],
    "tags": [
      "pesquisa",
      "fontes primárias",
      "documentação"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill research"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/research/SKILL.md",
    "verified": true
  },
  {
    "id": "teach",
    "cat": "pesquisa",
    "name": "teach",
    "tagline": "Estruture aprendizado contínuo com missão, aulas e registros de aprendizagem.",
    "summary": "Organiza o diretório atual como um espaço de ensino acompanhado ao longo de várias sessões. Mantém missão, recursos, aulas HTML e registros de aprendizagem para orientar a progressão do aluno.",
    "highlights": [
      "Aulas HTML sobre tópicos delimitados",
      "Missão e recursos de estudo documentados",
      "Prática de recuperação, espaçamento e intercalação"
    ],
    "tags": [
      "ensino",
      "aprendizagem",
      "HTML"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill teach"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/productivity/teach/SKILL.md",
    "verified": true
  },
  {
    "id": "ask-matt",
    "cat": "pesquisa",
    "name": "ask-matt",
    "tagline": "Escolha a skill ou o fluxo do repositório adequado à situação.",
    "summary": "Funciona como um roteador para as skills e os fluxos do repositório de Matt Pocock. Orienta a passagem da ideia à entrega e exige consultar a definição real antes de explicar ou recomendar uma skill.",
    "highlights": [
      "Roteamento entre skills do repositório",
      "Orientação do fluxo de ideia até entrega",
      "Consulta do SKILL antes de recomendar etapas"
    ],
    "tags": [
      "orientação",
      "fluxos",
      "skills"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill ask-matt"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/ask-matt/SKILL.md",
    "verified": true
  },
  {
    "id": "extract-design-system",
    "cat": "design",
    "name": "extract-design-system",
    "tagline": "Extraia cores, fontes e escalas de um site público para arquivos iniciais de tokens.",
    "summary": "Orienta a extração de primitivas visuais de um site público para iniciar tokens locais de um projeto. Os resultados são pontos de partida revisáveis, não uma biblioteca completa nem uma reprodução pixel a pixel.",
    "highlights": [
      "Extração de cores, fontes, espaços e raios",
      "Arquivos iniciais de tokens em JSON e CSS",
      "Revisão antes de alterar estilos existentes"
    ],
    "tags": [
      "tokens",
      "design system",
      "extração"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/arvindrk/extract-design-system --skill extract-design-system"
      }
    ],
    "repo": "https://github.com/arvindrk/extract-design-system",
    "source": "https://github.com/arvindrk/extract-design-system/blob/1873741ba8dea755e35e6e15134f7918cd58e036/skills/extract-design-system/SKILL.md",
    "verified": true,
    "note": "A própria fonte limita o resultado a tokens e arquivos iniciais; não promete extrair uma biblioteca de componentes completa nem reproduzir todo o produto."
  },
  {
    "id": "frontend-design",
    "cat": "design",
    "name": "frontend-design",
    "tagline": "Defina uma direção visual específica para o projeto, sem depender de padrões genéricos.",
    "summary": "Orienta a criação ou reformulação de interfaces com escolhas deliberadas de tipografia, paleta e composição. Propõe fundamentar a identidade no assunto e no público, planejar a execução e revisar o resultado contra o briefing.",
    "highlights": [
      "Direção visual ligada ao assunto e ao público",
      "Escolhas intencionais de tipografia e composição",
      "Crítica do resultado em relação ao briefing"
    ],
    "tags": [
      "frontend",
      "identidade visual",
      "tipografia"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/anthropics/skills --skill frontend-design"
      }
    ],
    "repo": "https://github.com/anthropics/skills",
    "source": "https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/frontend-design/SKILL.md",
    "verified": true
  },
  {
    "id": "landing-page-design",
    "cat": "design",
    "name": "landing-page-design",
    "tagline": "Organize hero, chamadas para ação e prova social com foco em conversão.",
    "summary": "Reúne orientações de layout e redação visual para páginas de produto e aquisição. Aborda hero, chamadas para ação, prova social, formulários e adaptação mobile, com exemplos usando a CLI inference.sh.",
    "highlights": [
      "Estrutura do conteúdo acima da dobra",
      "Orientações de texto e desenho de CTAs",
      "Prova social, formulários e layout mobile"
    ],
    "tags": [
      "landing page",
      "conversão",
      "UX"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/skillssh/skills --skill landing-page-design"
      }
    ],
    "repo": "https://github.com/skillssh/skills",
    "source": "https://github.com/skillssh/skills/blob/0cbf91c26ada28702c79962406286f0c14292150/guides/design/landing-page-design/SKILL.md",
    "verified": true,
    "note": "O endereço skillssh/skills redireciona para inference-sh/skills; repo e comando do catálogo foram preservados. Os exemplos de geração visual dependem da CLI belt e do serviço inference.sh."
  },
  {
    "id": "web-design-guidelines",
    "cat": "design",
    "name": "web-design-guidelines",
    "tagline": "Revise arquivos de interface conforme as Web Interface Guidelines da Vercel.",
    "summary": "Orienta a revisão de código de interface com as diretrizes web publicadas pela Vercel. Busca as regras atualizadas, aplica-as aos arquivos indicados e relata ocorrências no formato arquivo e linha.",
    "highlights": [
      "Consulta das diretrizes antes da revisão",
      "Análise de arquivos ou padrões fornecidos",
      "Achados com localização por arquivo e linha"
    ],
    "tags": [
      "revisão UI",
      "acessibilidade",
      "Vercel"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines"
      }
    ],
    "repo": "https://github.com/vercel-labs/agent-skills",
    "source": "https://github.com/vercel-labs/agent-skills/blob/1a2c79d4e6c4a2283dc2c614b6538cbe1ed5ca62/skills/web-design-guidelines/SKILL.md",
    "verified": true
  },
  {
    "id": "ui-ux-pro-max",
    "cat": "design",
    "name": "ui-ux-pro-max",
    "tagline": "Consulte orientações locais de UI/UX para cores, fontes, layouts e implementação.",
    "summary": "Reúne dados pesquisáveis e orientações de UI/UX para interfaces web, mobile e desktop. Organiza a seleção de estilos, paletas, tipografia e recomendações por stack, priorizando acessibilidade e interação.",
    "highlights": [
      "Busca local de estilos, paletas e fontes",
      "Geração e persistência de design systems",
      "Regras de acessibilidade, interação e responsividade"
    ],
    "tags": [
      "UI/UX",
      "design system",
      "acessibilidade"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max"
      }
    ],
    "repo": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
    "source": "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/6ae86f61f520d6ca229d2f40e070410638c908c5/.claude/skills/ui-ux-pro-max/SKILL.md",
    "verified": true
  },
  {
    "id": "design-taste-frontend",
    "cat": "design",
    "name": "design-taste-frontend",
    "tagline": "Construa sites com identidade própria, imagens reais e revisão no navegador.",
    "summary": "Orienta sites institucionais e de produto com um sistema visual coerente e conteúdo específico para o cliente. Define regras de composição, imagens e movimento, além de verificações e um critério de conclusão no navegador real.",
    "highlights": [
      "Composição e bordas consistentes entre seções",
      "Fotografia e interface real do produto",
      "Revisão de layout em diferentes larguras"
    ],
    "tags": [
      "frontend",
      "direção visual",
      "qualidade"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/leonxlnx/taste-skill --skill design-taste-frontend"
      }
    ],
    "repo": "https://github.com/leonxlnx/taste-skill",
    "source": "https://github.com/leonxlnx/taste-skill/blob/f6b76575f949707b4e3c37cd86cb44b0b98643e8/skills/taste-skill/SKILL.md",
    "verified": true,
    "note": "O diretório chama-se taste-skill, mas o campo name do SKILL declara exatamente design-taste-frontend. A fonte documenta dependências de Node e navegador real para suas verificações."
  },
  {
    "id": "design-mobile-apps",
    "cat": "design",
    "name": "design-mobile-apps",
    "tagline": "Crie telas no Sleek e leve os projetos para React Native ou HTML.",
    "summary": "Orienta a criação e edição de projetos e telas mobile por meio da API do Sleek. Também documenta a obtenção de HTML e imagens e o encaminhamento da implementação para React Native ou HTML.",
    "highlights": [
      "Criação e edição de telas a partir de briefing",
      "Consulta de HTML e renders dos projetos",
      "Orientações de implementação em React Native ou HTML"
    ],
    "tags": [
      "mobile",
      "Sleek",
      "React Native"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/designed-by-ai/skills --skill design-mobile-apps"
      }
    ],
    "repo": "https://github.com/designed-by-ai/skills",
    "source": "https://github.com/designed-by-ai/skills/blob/03c20aec6dcedb5fabfb03dc37982eb52ef19ed6/skills/design-mobile-apps/SKILL.md",
    "verified": true,
    "note": "Depende do serviço Sleek e de autenticação com SLEEK_API_KEY; instalar a skill não fornece credenciais nem acesso ao serviço."
  },
  {
    "id": "review-animations",
    "cat": "design",
    "name": "review-animations",
    "tagline": "Avalie código de movimento por timing, física, desempenho e acessibilidade.",
    "summary": "Revisa especificamente código de animação segundo os critérios de design de movimento de Emil Kowalski. Relata problemas de duração, easing, origem, interrupção e acessibilidade em uma tabela acompanhada de parecer.",
    "highlights": [
      "Verificação de easing, duração e origem",
      "Análise de interrupção e propriedades animadas",
      "Tabela de achados e parecer final"
    ],
    "tags": [
      "animação",
      "revisão",
      "acessibilidade"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/emilkowalski/skills --skill review-animations"
      }
    ],
    "repo": "https://github.com/emilkowalski/skills",
    "source": "https://github.com/emilkowalski/skills/blob/0f2e23b32bb1265e84cff8d3e75785fec953fb1b/skills/review-animations/SKILL.md",
    "verified": true
  },
  {
    "id": "apple-design",
    "cat": "design",
    "name": "apple-design",
    "tagline": "Aplique gestos, molas e continuidade física inspirados no design da Apple.",
    "summary": "Traduz princípios de interfaces fluidas apresentados pela Apple para tecnologias web. Aborda manipulação direta, velocidade, molas, transições interrompíveis, materiais, tipografia e movimento reduzido.",
    "highlights": [
      "Gestos com acompanhamento contínuo do ponteiro",
      "Molas e transições que preservam velocidade",
      "Materiais, profundidade e movimento reduzido"
    ],
    "tags": [
      "interação",
      "Apple",
      "animação"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/emilkowalski/skills --skill apple-design"
      }
    ],
    "repo": "https://github.com/emilkowalski/skills",
    "source": "https://github.com/emilkowalski/skills/blob/0f2e23b32bb1265e84cff8d3e75785fec953fb1b/skills/apple-design/SKILL.md",
    "verified": true
  },
  {
    "id": "pick-ui-library",
    "cat": "design",
    "name": "pick-ui-library",
    "tagline": "Associe uma tarefa frontend a uma biblioteca de uma lista curada.",
    "summary": "Recomenda bibliotecas para necessidades concretas como notificações, drawers, gráficos e arrastar e soltar. Verifica as dependências existentes e evita trocar bibliotecas sem pedido quando o projeto já utiliza outra opção.",
    "highlights": [
      "Consulta das dependências do projeto",
      "Escolhas para componentes, gráficos e movimento",
      "Recomendação focada na tarefa apresentada"
    ],
    "tags": [
      "bibliotecas",
      "frontend",
      "componentes"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/emilkowalski/skills --skill pick-ui-library"
      }
    ],
    "repo": "https://github.com/emilkowalski/skills",
    "source": "https://github.com/emilkowalski/skills/blob/0f2e23b32bb1265e84cff8d3e75785fec953fb1b/skills/pick-ui-library/SKILL.md",
    "verified": true
  },
  {
    "id": "impeccable",
    "cat": "design",
    "name": "impeccable",
    "tagline": "Projete, critique e lapide interfaces com um olhar de diretor de arte.",
    "summary": "Orienta o agente a criar, redesenhar, auditar e animar frontends, de landing pages e dashboards a telas nativas e sistemas de design. Escolhe um modo pela superfície (persuadir, operar, ler ou experimentar) e traz comandos como audit, critique, polish e animate, conferindo o resultado renderizado.",
    "highlights": [
      "Comandos para auditar, criticar, lapidar e animar",
      "Modos de trabalho conforme o tipo de tela",
      "Confere o resultado renderizado antes de entregar"
    ],
    "tags": [
      "frontend",
      "design de interface",
      "auditoria visual"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/pbakaus/impeccable --skill impeccable"
      },
      {
        "label": "Instalar a CLI",
        "cmd": "npx impeccable install"
      }
    ],
    "repo": "https://github.com/pbakaus/impeccable",
    "source": "https://github.com/pbakaus/impeccable/blob/f62fb69834780a3794a15656a1121ed51e915c05/plugin/skills/impeccable/SKILL.md",
    "verified": true,
    "note": "A skill usa scripts e referências que vêm na própria pasta; o instalador oficial também configura um hook de checagem de design."
  },
  {
    "id": "django",
    "cat": "codigo",
    "name": "django",
    "tagline": "Framework web Python; a skill específica não foi identificada no briefing.",
    "summary": "Django é um framework web para Python, conforme sua página oficial. O briefing não informa o repositório de uma skill específica, portanto esta entrada não atribui capacidades de agente nem um comando de instalação.",
    "highlights": [
      "Framework web para Python",
      "Repositório da skill não informado",
      "Nenhum comando de instalação atribuído"
    ],
    "tags": [
      "Django",
      "Python"
    ],
    "install": [],
    "repo": null,
    "source": "https://www.djangoproject.com/",
    "verified": false,
    "note": "Não foi confirmada uma fonte de skill específica. A página oficial consultada descreve o framework Django, não uma skill; repo é null e install permanece vazio, conforme o briefing."
  },
  {
    "id": "python-executor",
    "cat": "codigo",
    "name": "python-executor",
    "tagline": "Execute Python no ambiente remoto documentado pela inference.sh.",
    "summary": "Orienta a execução de código Python em um ambiente isolado acessado pela CLI inference.sh. Mostra exemplos de processamento de dados, extração web, imagens e arquivos com bibliotecas pré-instaladas.",
    "highlights": [
      "Execução remota pelo aplicativo Python Executor",
      "Exemplos com dados, imagens e requisições HTTP",
      "Captura de saída e arquivos produzidos"
    ],
    "tags": [
      "Python",
      "sandbox",
      "inference.sh"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/skillssh/skills --skill python-executor"
      }
    ],
    "repo": "https://github.com/skillssh/skills",
    "source": "https://github.com/skillssh/skills/blob/0cbf91c26ada28702c79962406286f0c14292150/tools/utilities/python-executor/SKILL.md",
    "verified": true,
    "note": "O endereço skillssh/skills redireciona para inference-sh/skills; repo e comando do catálogo foram preservados. A execução documentada é remota, pelo serviço inference.sh, e não instala um executor Python local."
  },
  {
    "id": "superpowers",
    "cat": "codigo",
    "name": "superpowers",
    "tagline": "Metodologia e conjunto de skills para planejar, implementar, testar e revisar software.",
    "summary": "É um conjunto de skills e instruções que estrutura o trabalho de agentes de programação. Articula descoberta de requisitos, planos, desenvolvimento orientado a testes, execução e revisão, em vez de representar uma única skill chamada superpowers.",
    "highlights": [
      "Descoberta e validação do design antes do código",
      "Planejamento com tarefas verificáveis",
      "Execução com TDD e revisão do trabalho"
    ],
    "tags": [
      "engenharia",
      "fluxos",
      "agentes"
    ],
    "install": [
      {
        "label": "Adicionar o conjunto de skills",
        "cmd": "npx skills add https://github.com/obra/superpowers"
      }
    ],
    "repo": "https://github.com/obra/superpowers",
    "source": "https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/using-superpowers/SKILL.md",
    "verified": true,
    "note": "Superpowers é o nome do conjunto e da metodologia, não de um SKILL com esse name. A descrição usa o README do projeto e o SKILL using-superpowers; o comando sem --skill foi mantido conforme o briefing."
  },
  {
    "id": "tdd",
    "cat": "codigo",
    "name": "tdd",
    "tagline": "Use ciclos vermelho e verde com testes de comportamento em interfaces públicas.",
    "summary": "Define uma disciplina de desenvolvimento test-first baseada em comportamento observável, não em detalhes internos. Orienta a escolha das interfaces de teste, o uso de mocks e o ciclo vermelho, verde e refatoração.",
    "highlights": [
      "Testes de comportamento por interfaces públicas",
      "Escolha de pontos de teste estáveis",
      "Regras do ciclo vermelho, verde e refatoração"
    ],
    "tags": [
      "TDD",
      "testes",
      "refatoração"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill tdd"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/tdd/SKILL.md",
    "verified": true
  },
  {
    "id": "codebase-design",
    "cat": "codigo",
    "name": "codebase-design",
    "tagline": "Desenhe módulos profundos com interfaces pequenas e pontos de teste claros.",
    "summary": "Estabelece vocabulário e princípios para projetar módulos que concentram comportamento atrás de interfaces reduzidas. Relaciona profundidade, pontos de separação, adaptadores e testabilidade para orientar o desenho da base de código.",
    "highlights": [
      "Vocabulário de módulo, interface e profundidade",
      "Princípios para localizar responsabilidades",
      "Desenho de interfaces que também sejam superfícies de teste"
    ],
    "tags": [
      "arquitetura",
      "módulos",
      "testabilidade"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill codebase-design"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/codebase-design/SKILL.md",
    "verified": true
  },
  {
    "id": "improve-codebase-architecture",
    "cat": "codigo",
    "name": "improve-codebase-architecture",
    "tagline": "Encontre oportunidades arquiteturais e compare alternativas em um relatório HTML.",
    "summary": "Investiga atritos da base de código e identifica oportunidades de tornar módulos mais profundos e testáveis. Apresenta candidatos em um relatório HTML visual e aprofunda a alternativa escolhida por entrevista.",
    "highlights": [
      "Relatório HTML com candidatos de refatoração",
      "Diagramas de antes e depois por candidato",
      "Discussão da opção escolhida e respeito aos ADRs"
    ],
    "tags": [
      "arquitetura",
      "refatoração",
      "HTML"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill improve-codebase-architecture"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/improve-codebase-architecture/SKILL.md",
    "verified": true
  },
  {
    "id": "domain-modeling",
    "cat": "codigo",
    "name": "domain-modeling",
    "tagline": "Refine termos do projeto e registre glossário e decisões de domínio.",
    "summary": "Orienta a construção ativa de um modelo de domínio durante discussões de design. Questiona termos ambíguos, explora cenários e atualiza glossários e decisões arquiteturais quando o entendimento se consolida.",
    "highlights": [
      "Questionamento de termos e cenários limítrofes",
      "Atualização do glossário durante a conversa",
      "Registro criterioso de decisões em ADRs"
    ],
    "tags": [
      "domínio",
      "glossário",
      "ADRs"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill domain-modeling"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/domain-modeling/SKILL.md",
    "verified": true
  },
  {
    "id": "diagnosing-bugs",
    "cat": "codigo",
    "name": "diagnosing-bugs",
    "tagline": "Crie um sinal reproduzível e investigue causas antes de corrigir bugs difíceis.",
    "summary": "Estrutura o diagnóstico de falhas e regressões de desempenho a partir de um ciclo de feedback confiável. Orienta reprodução, minimização, hipóteses, instrumentação e correção com teste de regressão, protegendo informações sensíveis.",
    "highlights": [
      "Construção de um sinal de falha verificável",
      "Reprodução mínima e teste de hipóteses",
      "Correção com teste de regressão e limpeza"
    ],
    "tags": [
      "debugging",
      "regressão",
      "diagnóstico"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill diagnosing-bugs"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/diagnosing-bugs/SKILL.md",
    "verified": true
  },
  {
    "id": "code-review",
    "cat": "codigo",
    "name": "code-review",
    "tagline": "Compare mudanças com os padrões do projeto e com a especificação original.",
    "summary": "Revisa o diff desde uma referência Git fixa por dois eixos independentes: padrões e especificação. Executa as análises em subagentes paralelos e reúne os achados lado a lado.",
    "highlights": [
      "Comparação desde commit, branch, tag ou merge-base",
      "Análises paralelas de padrões e especificação",
      "Relato agregado dos dois eixos de revisão"
    ],
    "tags": [
      "code review",
      "especificação",
      "Git"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill code-review"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/code-review/SKILL.md",
    "verified": true
  },
  {
    "id": "setup-pre-commit",
    "cat": "codigo",
    "name": "setup-pre-commit",
    "tagline": "Prepare Husky, lint-staged e verificações de formatação, tipos e testes.",
    "summary": "Orienta a configuração de hooks pre-commit com Husky e lint-staged para executar Prettier nos arquivos preparados. Acrescenta verificações de tipos e testes quando os scripts existem e adapta os comandos ao gerenciador de pacotes do projeto.",
    "highlights": [
      "Hook pre-commit com Husky",
      "Prettier nos arquivos staged via lint-staged",
      "Verificação de tipos e testes conforme os scripts existentes"
    ],
    "tags": [
      "pre-commit",
      "Husky",
      "qualidade"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill setup-pre-commit"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/misc/setup-pre-commit/SKILL.md",
    "verified": true
  },
  {
    "id": "vercel-react-best-practices",
    "cat": "codigo",
    "name": "vercel-react-best-practices",
    "tagline": "Revise React e Next.js com foco em carregamento, bundles e renderização.",
    "summary": "Reúne orientações da Vercel para escrever, revisar e refatorar aplicações React e Next.js com foco em desempenho. Prioriza eliminar carregamentos em cascata, reduzir bundles e melhorar busca de dados e renderização.",
    "highlights": [
      "Eliminação de carregamentos em cascata",
      "Otimização de tamanho de bundle",
      "Padrões de busca de dados e redução de re-renderizações"
    ],
    "tags": [
      "React",
      "Next.js",
      "desempenho"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/vercel-labs/agent-skills --skill vercel-react-best-practices"
      }
    ],
    "repo": "https://github.com/vercel-labs/agent-skills",
    "source": "https://github.com/vercel-labs/agent-skills/blob/1a2c79d4e6c4a2283dc2c614b6538cbe1ed5ca62/skills/react-best-practices/SKILL.md",
    "verified": true,
    "note": "O diretório é react-best-practices; o campo name no SKILL declara exatamente vercel-react-best-practices, preservado no catálogo e no seletor."
  },
  {
    "id": "supabase-postgres-best-practices",
    "cat": "codigo",
    "name": "supabase-postgres-best-practices",
    "tagline": "Oriente SQL, schemas, migrações, RLS e desempenho de PostgreSQL.",
    "summary": "Reúne regras mantidas pela Supabase para PostgreSQL, inclusive quando executado fora da plataforma. Abrange escrita de SQL, schemas, migrações, segurança por linha, índices, conexões e diagnóstico de desempenho.",
    "highlights": [
      "Revisão de consultas, índices e planos de execução",
      "Orientações de schema, migrações e políticas RLS",
      "Gestão de conexões, concorrência e bloqueios"
    ],
    "tags": [
      "PostgreSQL",
      "Supabase",
      "SQL"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/supabase/agent-skills --skill supabase-postgres-best-practices"
      }
    ],
    "repo": "https://github.com/supabase/agent-skills",
    "source": "https://github.com/supabase/agent-skills/blob/c9be0e931b7930f7d02126d04774d904c381e7d7/skills/supabase-postgres-best-practices/SKILL.md",
    "verified": true
  },
  {
    "id": "shadcn",
    "cat": "codigo",
    "name": "shadcn",
    "tagline": "Gerencie componentes, registros e projetos shadcn/ui a partir do contexto real.",
    "summary": "Orienta a busca, adição, composição, estilização e diagnóstico de componentes shadcn/ui. Usa a configuração do projeto e a documentação dos componentes para trabalhar com registros, presets e sistemas de design.",
    "highlights": [
      "Consulta do contexto e dos componentes instalados",
      "Busca e adição de componentes em registros",
      "Composição de UI e aplicação de presets"
    ],
    "tags": [
      "shadcn/ui",
      "componentes",
      "frontend"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/shadcn/ui --skill shadcn"
      }
    ],
    "repo": "https://github.com/shadcn/ui",
    "source": "https://github.com/shadcn/ui/blob/e62c9435fff729a175f38983dee73b2cb4f6a069/skills/shadcn/SKILL.md",
    "verified": true,
    "note": "O endereço shadcn/ui redireciona para shadcn-ui/ui. O repo e o comando fornecidos no briefing foram preservados, sem troca silenciosa."
  },
  {
    "id": "verification-before-completion",
    "cat": "codigo",
    "name": "verification-before-completion",
    "tagline": "Exija saída recente dos checks antes de afirmar que o trabalho está pronto.",
    "summary": "Define uma etapa de comprovação antes de declarar que uma alteração está concluída, corrigida ou passando nos testes. Exige identificar o comando adequado, executá-lo por completo e conferir sua saída antes de anunciar sucesso.",
    "highlights": [
      "Identificação do comando que prova a afirmação",
      "Execução completa e recente da verificação",
      "Conferência de saída, falhas e código de retorno"
    ],
    "tags": [
      "verificação",
      "testes",
      "evidências"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/obra/superpowers --skill verification-before-completion"
      }
    ],
    "repo": "https://github.com/obra/superpowers",
    "source": "https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/verification-before-completion/SKILL.md",
    "verified": true
  },
  {
    "id": "webapp-testing",
    "cat": "codigo",
    "name": "webapp-testing",
    "tagline": "Teste aplicações locais com Playwright, capturas e logs do navegador.",
    "summary": "Orienta a interação e os testes de aplicações web locais com scripts Python Playwright. Oferece um auxiliar para o ciclo de vida dos servidores e um fluxo de reconhecimento antes de verificar comportamentos da interface.",
    "highlights": [
      "Scripts Python Playwright para aplicações locais",
      "Auxiliar para iniciar e encerrar servidores",
      "Capturas de tela e consulta de logs do navegador"
    ],
    "tags": [
      "Playwright",
      "testes web",
      "QA"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/anthropics/skills --skill webapp-testing"
      }
    ],
    "repo": "https://github.com/anthropics/skills",
    "source": "https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/webapp-testing/SKILL.md",
    "verified": true
  },
  {
    "id": "systematic-debugging",
    "cat": "codigo",
    "name": "systematic-debugging",
    "tagline": "Encontre a causa raiz de um bug antes de propor qualquer correção.",
    "summary": "Impõe um processo de depuração em fases: investigar a causa raiz, comparar com padrões que funcionam, testar hipóteses e só então corrigir. Vale para testes quebrando, bugs em produção, falhas de build e problemas de desempenho.",
    "highlights": [
      "Nenhuma correção sem investigar a causa raiz",
      "Hipóteses testadas uma de cada vez",
      "Serve para bugs, testes, builds e desempenho"
    ],
    "tags": [
      "debugging",
      "causa raiz",
      "testes"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/obra/superpowers --skill systematic-debugging"
      }
    ],
    "repo": "https://github.com/obra/superpowers",
    "source": "https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md",
    "verified": true
  },
  {
    "id": "mcp-builder",
    "cat": "codigo",
    "name": "mcp-builder",
    "tagline": "Crie servidores MCP de qualidade em Python ou TypeScript.",
    "summary": "Guia a construção de servidores MCP que conectam modelos a APIs e serviços externos, com FastMCP em Python ou o SDK oficial em TypeScript. Cobre pesquisa e planejamento, nomes e descrições de ferramentas, implementação, testes e avaliações.",
    "highlights": [
      "Fluxo em quatro fases, do plano às avaliações",
      "Boas práticas de nomes e descrições de ferramentas",
      "Python (FastMCP) ou TypeScript (MCP SDK)"
    ],
    "tags": [
      "mcp",
      "integrações",
      "api"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/anthropics/skills --skill mcp-builder"
      }
    ],
    "repo": "https://github.com/anthropics/skills",
    "source": "https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/mcp-builder/SKILL.md",
    "verified": true
  },
  {
    "id": "caveman",
    "cat": "automacao",
    "name": "caveman",
    "tagline": "Adote respostas concisas com prioridade para a resposta e preservação dos fatos técnicos.",
    "summary": "Define um estilo de resposta enxuto que elimina cerimônia e mantém o conteúdo técnico. O modo persiste até ser desativado e exige preservar literalmente comandos, identificadores e valores importantes.",
    "highlights": [
      "Resposta principal antes da explicação",
      "Preservação de fatos e identificadores técnicos",
      "Modo persistente com desativação explícita"
    ],
    "tags": [
      "concisão",
      "comunicação",
      "estilo"
    ],
    "install": [
      {
        "label": "Adicionar o conjunto de skills",
        "cmd": "npx skills add https://github.com/juliusbrussee/caveman"
      }
    ],
    "repo": "https://github.com/juliusbrussee/caveman",
    "source": "https://github.com/juliusbrussee/caveman/blob/b4ee71d557d96e3cbc14f88fa6e953a1362865f5/skills/caveman/SKILL.md",
    "verified": true,
    "note": "O comando sem --skill segue a seleção do catálogo e aponta para um repositório com várias skills. Seu conteúdo foi tratado apenas como dado e não foi ativado na redação deste catálogo."
  },
  {
    "id": "skill-creator",
    "cat": "automacao",
    "name": "skill-creator",
    "tagline": "Crie, refine e avalie skills com prompts de teste e comparação de resultados.",
    "summary": "Orienta a criação e melhoria iterativa de skills a partir de intenção, exemplos e avaliações. Inclui testes com e sem a skill, comparação de desempenho, revisão humana dos resultados e ajuste da descrição para melhorar o acionamento.",
    "highlights": [
      "Captura da intenção e redação do SKILL",
      "Avaliações comparadas com e sem a skill",
      "Iteração com métricas e revisão humana"
    ],
    "tags": [
      "skills",
      "avaliação",
      "automação"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/anthropics/skills --skill skill-creator"
      }
    ],
    "repo": "https://github.com/anthropics/skills",
    "source": "https://github.com/anthropics/skills/blob/2c5958ecac7cee2b583967a2c4981d0f4a75c579/skills/skill-creator/SKILL.md",
    "verified": true
  },
  {
    "id": "pdf",
    "cat": "automacao",
    "name": "pdf",
    "tagline": "Leia, junte, divida, preencha e crie PDFs.",
    "summary": "Guia o trabalho com arquivos PDF usando bibliotecas Python e ferramentas de linha de comando: extrair texto e tabelas, juntar e dividir documentos, girar páginas, aplicar marca d'água, preencher formulários e criar PDFs novos.",
    "highlights": [
      "Extração de texto e tabelas",
      "Juntar, dividir e girar páginas",
      "Preenchimento de formulários PDF"
    ],
    "tags": [
      "pdf",
      "documentos",
      "python"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/anthropics/skills --skill pdf"
      }
    ],
    "repo": "https://github.com/anthropics/skills",
    "source": "https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pdf/SKILL.md",
    "verified": true
  },
  {
    "id": "grill-me",
    "cat": "planejamento",
    "name": "grill-me",
    "tagline": "Questione um plano ou uma ideia até esclarecer decisões e dependências.",
    "summary": "Aciona a skill grilling para entrevistar o usuário e refinar um plano ou uma decisão. O fluxo organiza perguntas em rodadas de decisões que já podem ser tratadas, com respostas recomendadas e confirmação de entendimento.",
    "highlights": [
      "Entrevista organizada como árvore de decisões",
      "Perguntas agrupadas conforme dependências resolvidas",
      "Recomendações explícitas para cada rodada"
    ],
    "tags": [
      "planejamento",
      "entrevista",
      "decisões"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill grill-me"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/productivity/grill-me/SKILL.md",
    "verified": true
  },
  {
    "id": "to-spec",
    "cat": "planejamento",
    "name": "to-spec",
    "tagline": "Sintetize o que já foi discutido em uma especificação no rastreador do projeto.",
    "summary": "Transforma a conversa e o entendimento da base de código em uma especificação, sem iniciar outra entrevista de descoberta. Documenta problema, solução, histórias, decisões de implementação e testes antes de publicar no rastreador configurado.",
    "highlights": [
      "Síntese do contexto já discutido",
      "Definição de histórias e decisões de teste",
      "Publicação da especificação no rastreador configurado"
    ],
    "tags": [
      "especificação",
      "requisitos",
      "planejamento"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill to-spec"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/to-spec/SKILL.md",
    "verified": true
  },
  {
    "id": "to-tickets",
    "cat": "planejamento",
    "name": "to-tickets",
    "tagline": "Divida planos em entregas verticais com critérios e dependências explícitas.",
    "summary": "Converte planos, especificações ou conversas em tickets que atravessam as camadas necessárias para uma entrega verificável. Declara bloqueios entre tickets e os publica no rastreador configurado ou em arquivos locais.",
    "highlights": [
      "Divisão em fatias verticais verificáveis",
      "Critérios de aceitação e bloqueios por ticket",
      "Publicação local ou em rastreador com vínculos de bloqueio"
    ],
    "tags": [
      "tickets",
      "dependências",
      "planejamento"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill to-tickets"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/to-tickets/SKILL.md",
    "verified": true
  },
  {
    "id": "triage",
    "cat": "planejamento",
    "name": "triage",
    "tagline": "Classifique demandas, valide informações e prepare briefs prontos para agentes.",
    "summary": "Organiza issues e, quando configurado, PRs externos por papéis de categoria e estado. Orienta verificação, pedidos de informação e redação de briefs que permitam encaminhar o trabalho a agentes ou pessoas.",
    "highlights": [
      "Categorias de bug e melhoria",
      "Estados de triagem e necessidade de informação",
      "Briefs duráveis para a próxima etapa de execução"
    ],
    "tags": [
      "triagem",
      "issues",
      "PRs"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill triage"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/engineering/triage/SKILL.md",
    "verified": true
  },
  {
    "id": "handoff",
    "cat": "planejamento",
    "name": "handoff",
    "tagline": "Prepare um documento para outro agente continuar sem repetir artefatos existentes.",
    "summary": "Condensa a conversa em um documento de transferência adaptado ao foco da próxima sessão. Inclui skills sugeridas, referencia artefatos existentes e remove informações sensíveis antes de salvar no diretório temporário do sistema.",
    "highlights": [
      "Resumo focado na próxima sessão",
      "Referências a planos, issues e outros artefatos",
      "Sugestão de skills e remoção de dados sensíveis"
    ],
    "tags": [
      "handoff",
      "contexto",
      "agentes"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill handoff"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/5863806dd4e15c63174bee4e7515a4256792ecfa/skills/productivity/handoff/SKILL.md",
    "verified": true
  },
  {
    "id": "brainstorming",
    "cat": "planejamento",
    "name": "brainstorming",
    "tagline": "Esclareça objetivos e alternativas antes de aprovar um design e planejar a implementação.",
    "summary": "Orienta a investigação do que o usuário quer e por quê antes de iniciar trabalho criativo. Explora contexto e alternativas, registra um design proporcional ao escopo e busca aprovação antes de encaminhar o plano.",
    "highlights": [
      "Investigação do contexto antes das perguntas",
      "Comparação de alternativas de solução",
      "Documento de design e aprovação antes da implementação"
    ],
    "tags": [
      "descoberta",
      "design",
      "planejamento"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/obra/superpowers --skill brainstorming"
      }
    ],
    "repo": "https://github.com/obra/superpowers",
    "source": "https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/brainstorming/SKILL.md",
    "verified": true
  },
  {
    "id": "writing-plans",
    "cat": "planejamento",
    "name": "writing-plans",
    "tagline": "Transforme requisitos em tarefas pequenas com arquivos, testes e comandos explícitos.",
    "summary": "Orienta planos de implementação para alguém que ainda não conhece o código nem as decisões do projeto. Especifica estrutura de arquivos, interfaces, valores e testes em tarefas pequenas, com atenção a TDD e escopo necessário.",
    "highlights": [
      "Mapa de arquivos e responsabilidades",
      "Tarefas pequenas com mudanças explícitas",
      "Comandos e resultados esperados para os testes"
    ],
    "tags": [
      "planos",
      "implementação",
      "TDD"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/obra/superpowers --skill writing-plans"
      }
    ],
    "repo": "https://github.com/obra/superpowers",
    "source": "https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/writing-plans/SKILL.md",
    "verified": true
  },
  {
    "id": "executing-plans",
    "cat": "planejamento",
    "name": "executing-plans",
    "tagline": "Execute o plano na sessão atual com testes por tarefa e revisão final da branch.",
    "summary": "Orienta executar pessoalmente um plano de implementação na sessão atual, sem delegar cada tarefa a um implementador. Mantém registro das decisões, exige evidência de testes por etapa e prevê uma revisão independente da branch ao final.",
    "highlights": [
      "Execução direta de cada tarefa do plano",
      "Registro de decisões e comprovação por testes",
      "Revisão final com contexto novo"
    ],
    "tags": [
      "execução",
      "planos",
      "verificação"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/obra/superpowers --skill executing-plans"
      }
    ],
    "repo": "https://github.com/obra/superpowers",
    "source": "https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/executing-plans/SKILL.md",
    "verified": true
  },
  {
    "id": "subagent-driven-development",
    "cat": "planejamento",
    "name": "subagent-driven-development",
    "tagline": "Delegue tarefas a subagentes novos e revise especificação e qualidade a cada entrega.",
    "summary": "Organiza a execução de planos com um novo subagente implementador para cada tarefa. Requer revisão de aderência à especificação e qualidade por tarefa, seguida de uma revisão ampla da branch.",
    "highlights": [
      "Contexto isolado para cada implementador",
      "Revisão de especificação e qualidade por tarefa",
      "Revisão abrangente da branch ao final"
    ],
    "tags": [
      "subagentes",
      "execução",
      "revisão"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/obra/superpowers --skill subagent-driven-development"
      }
    ],
    "repo": "https://github.com/obra/superpowers",
    "source": "https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/subagent-driven-development/SKILL.md",
    "verified": true
  },
  {
    "id": "wayfinder",
    "cat": "planejamento",
    "name": "wayfinder",
    "tagline": "Transforme uma ideia grande demais para uma sessão em um mapa de decisões no issue tracker.",
    "summary": "Planeja trabalhos que não cabem em uma única sessão do agente. Cria um mapa no issue tracker do repositório, com tickets de decisão resolvidos um de cada vez até o caminho até o destino ficar claro. É planejamento: a execução fica para depois.",
    "highlights": [
      "Mapa único com as decisões já tomadas",
      "Tickets de decisão resolvidos um por vez",
      "Feito para esforços de várias sessões"
    ],
    "tags": [
      "planejamento",
      "issues",
      "decisões"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill wayfinder"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/wayfinder/SKILL.md",
    "verified": true,
    "note": "Depende do issue tracker configurado pela skill setup-matt-pocock-skills."
  },
  {
    "id": "setup-matt-pocock-skills",
    "cat": "planejamento",
    "name": "setup-matt-pocock-skills",
    "tagline": "Prepare o repositório para as skills de engenharia do Matt Pocock.",
    "summary": "Configura uma vez por repositório o que as outras skills do pacote esperam: onde ficam as issues (GitHub ou Markdown local), os rótulos de triagem e a pasta de glossário e ADRs. Explora o repositório, apresenta o que encontrou, confirma com você e só então escreve.",
    "highlights": [
      "Define o issue tracker do repositório",
      "Padroniza os rótulos de triagem",
      "Organiza glossário e ADRs"
    ],
    "tags": [
      "configuração",
      "issues",
      "documentação"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/mattpocock/skills --skill setup-matt-pocock-skills"
      }
    ],
    "repo": "https://github.com/mattpocock/skills",
    "source": "https://github.com/mattpocock/skills/blob/dc4eb4d7e5e8c7a6720fb10d7823984ad11b49bf/skills/engineering/setup-matt-pocock-skills/SKILL.md",
    "verified": true
  },
  {
    "id": "hyperframes",
    "cat": "midia",
    "name": "hyperframes",
    "tagline": "Prepare, confira, edite, visualize e renderize projetos com a CLI HyperFrames.",
    "summary": "Documenta operações da CLI HyperFrames para iniciar projetos, consultar composições e editar a timeline. Inclui verificações de frames e layout, prévia, renderização, compartilhamento, histórico do projeto e recuperação de falhas.",
    "highlights": [
      "Inicialização e inspeção de composições",
      "Edição de timeline e verificações do projeto",
      "Prévia, renderização e histórico de alterações"
    ],
    "tags": [
      "HyperFrames",
      "vídeo",
      "CLI"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/heygen-com/hyperframes --skill hyperframes-cli"
      }
    ],
    "repo": "https://github.com/heygen-com/hyperframes",
    "source": "https://github.com/heygen-com/hyperframes/blob/92816ed56bde07affff0f6e0a5bce3dd96a96808/skills/hyperframes-cli/SKILL.md",
    "verified": true,
    "note": "O id editorial hyperframes foi preservado, mas a fonte e o seletor de instalação são hyperframes-cli, conforme a exceção explícita do catálogo. O repositório também contém uma skill distinta chamada hyperframes; não foram confundidas as duas definições."
  },
  {
    "id": "ai-image-generation",
    "cat": "midia",
    "name": "ai-image-generation",
    "tagline": "Escolha modelos e gere ou edite imagens pela CLI RunComfy.",
    "summary": "Orienta gerar e editar imagens na RunComfy, selecionando modelos conforme a intenção do pedido. Reúne padrões documentados de prompt e exemplos de invocação para geração por texto ou transformação de imagens existentes.",
    "highlights": [
      "Seleção de modelo conforme o objetivo visual",
      "Rotas de texto para imagem e edição de imagem",
      "Exemplos de prompts e comandos RunComfy"
    ],
    "tags": [
      "IA generativa",
      "imagens",
      "RunComfy"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/prime-skills/runcomfy-agent-skills --skill ai-image-generation"
      }
    ],
    "repo": "https://github.com/prime-skills/runcomfy-agent-skills",
    "source": "https://github.com/prime-skills/runcomfy-agent-skills/blob/fca19ae084c2ae4667f5c8affbb99da5103d5832/ai-image-generation/SKILL.md",
    "verified": true,
    "note": "Repo e comando preservam prime-skills/runcomfy-agent-skills. O texto interno de instalação menciona agentspace-so/runcomfy-agent-skills; essa divergência documental não foi aplicada silenciosamente. O uso depende de autenticação na RunComfy."
  },
  {
    "id": "ai-video-generation",
    "cat": "midia",
    "name": "ai-video-generation",
    "tagline": "Selecione modelos RunComfy para gerar vídeos de texto, imagens ou extensão de clipes.",
    "summary": "Orienta gerar vídeos pela CLI RunComfy com seleção de modelo de acordo com o resultado desejado. Documenta rotas de texto para vídeo, imagem para vídeo e extensão de clipes nos modelos que oferecem esse recurso.",
    "highlights": [
      "Seleção de modelos por tipo de resultado",
      "Rotas de texto e imagem para vídeo",
      "Exemplos documentados para extensão de clipes"
    ],
    "tags": [
      "IA generativa",
      "vídeo",
      "RunComfy"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/prime-skills/runcomfy-agent-skills --skill ai-video-generation"
      }
    ],
    "repo": "https://github.com/prime-skills/runcomfy-agent-skills",
    "source": "https://github.com/prime-skills/runcomfy-agent-skills/blob/fca19ae084c2ae4667f5c8affbb99da5103d5832/ai-video-generation/SKILL.md",
    "verified": true,
    "note": "Repo e comando preservam prime-skills/runcomfy-agent-skills. O texto interno de instalação menciona agentspace-so/runcomfy-agent-skills; essa divergência documental não foi aplicada silenciosamente. O uso depende de autenticação na RunComfy."
  },
  {
    "id": "remotion-best-practices",
    "cat": "midia",
    "name": "remotion-best-practices",
    "tagline": "Encontre o guia Remotion adequado para criação, markup, mídia, legendas e renderização.",
    "summary": "A versão atual funciona como roteador para as skills especializadas de Remotion. Encaminha criação de vídeos, markup React, mídia, interatividade, mapas, legendas, renderização e consulta de documentação para os guias correspondentes.",
    "highlights": [
      "Encaminhamento para criação de projetos e composições",
      "Guias de markup, mídia e interatividade",
      "Rotas para legendas, renderização e documentação"
    ],
    "tags": [
      "Remotion",
      "React",
      "vídeo"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/remotion-dev/skills --skill remotion-best-practices"
      }
    ],
    "repo": "https://github.com/remotion-dev/skills",
    "source": "https://github.com/remotion-dev/skills/blob/7e541aa4d7361dfaca0780a565a47307eb7bdfbb/skills/remotion-best-practices/SKILL.md",
    "verified": true,
    "note": "O SKILL atual se define como roteador para outras skills Remotion; a descrição reflete essa versão, em vez de atribuir uma lista antiga de regras a este arquivo."
  },
  {
    "id": "seo-audit",
    "cat": "marketing",
    "name": "seo-audit",
    "tagline": "Diagnostique rastreamento, indexação, conteúdo e problemas técnicos de SEO.",
    "summary": "Orienta auditorias e diagnósticos de SEO conforme o site, seus objetivos e sintomas. Abrange rastreamento, indexação, desempenho, elementos on-page e internacionalização, com recomendações priorizadas e limites explícitos para detectar schema.",
    "highlights": [
      "Auditoria de rastreamento e indexação",
      "Revisão de títulos, conteúdo e links internos",
      "Análise técnica e de Core Web Vitals"
    ],
    "tags": [
      "SEO",
      "auditoria",
      "busca orgânica"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/coreyhaines31/marketingskills --skill seo-audit"
      }
    ],
    "repo": "https://github.com/coreyhaines31/marketingskills",
    "source": "https://github.com/coreyhaines31/marketingskills/blob/1f837447b20bb6f0e72d87b80ece1c221c362c7d/skills/seo-audit/SKILL.md",
    "verified": true
  },
  {
    "id": "copywriting",
    "cat": "marketing",
    "name": "copywriting",
    "tagline": "Escreva ou revise páginas com mensagem clara, prova verificável e chamada para ação.",
    "summary": "Orienta a redação ou revisão de páginas de marketing a partir do público, da oferta e do contexto disponível. Distingue briefing inicial de edição pontual e exige suporte para promessas, preservando escolhas válidas de voz e mensagem.",
    "highlights": [
      "Diagnóstico do tipo de pedido antes de reescrever",
      "Estrutura de página, títulos e chamadas para ação",
      "Promessas apoiadas em evidências disponíveis"
    ],
    "tags": [
      "copywriting",
      "conversão",
      "mensagem"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/coreyhaines31/marketingskills --skill copywriting"
      }
    ],
    "repo": "https://github.com/coreyhaines31/marketingskills",
    "source": "https://github.com/coreyhaines31/marketingskills/blob/1f837447b20bb6f0e72d87b80ece1c221c362c7d/skills/copywriting/SKILL.md",
    "verified": true
  },
  {
    "id": "content-strategy",
    "cat": "marketing",
    "name": "content-strategy",
    "tagline": "Priorize temas, clusters e calendário editorial ligados a clientes e objetivos de negócio.",
    "summary": "Orienta planejar conteúdo a partir de clientes, contexto de negócio, recursos e oportunidades de busca. Define pilares, clusters e prioridades para organizar peças e calendários que tenham relação com os objetivos comerciais.",
    "highlights": [
      "Pilares e clusters de assuntos",
      "Pesquisa por etapa da jornada de compra",
      "Priorização de ideias e calendário editorial"
    ],
    "tags": [
      "conteúdo",
      "estratégia",
      "planejamento editorial"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/coreyhaines31/marketingskills --skill content-strategy"
      }
    ],
    "repo": "https://github.com/coreyhaines31/marketingskills",
    "source": "https://github.com/coreyhaines31/marketingskills/blob/1f837447b20bb6f0e72d87b80ece1c221c362c7d/skills/content-strategy/SKILL.md",
    "verified": true
  },
  {
    "id": "marketing-psychology",
    "cat": "marketing",
    "name": "marketing-psychology",
    "tagline": "Use modelos mentais para entender decisões de compra e avaliar persuasão ética.",
    "summary": "Aplica princípios psicológicos e modelos mentais à compreensão do comportamento de compradores. Explica mecanismos como ancoragem, prova social e aversão à perda, relacionando cada aplicação ao produto e ao uso ético.",
    "highlights": [
      "Explicação de vieses e modelos mentais",
      "Aplicações contextualizadas ao produto e ao público",
      "Avaliação ética de técnicas de persuasão"
    ],
    "tags": [
      "psicologia",
      "marketing",
      "persuasão ética"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/coreyhaines31/marketingskills --skill marketing-psychology"
      }
    ],
    "repo": "https://github.com/coreyhaines31/marketingskills",
    "source": "https://github.com/coreyhaines31/marketingskills/blob/1f837447b20bb6f0e72d87b80ece1c221c362c7d/skills/marketing-psychology/SKILL.md",
    "verified": true
  },
  {
    "id": "ai-seo",
    "cat": "marketing",
    "name": "ai-seo",
    "tagline": "Faça seu conteúdo ser citado e recomendado por buscas com IA.",
    "summary": "Ajuda a tornar páginas fáceis de encontrar, extrair e citar por ChatGPT, Perplexity, Google AI Overviews, Claude e outros. Começa pelo contexto de marketing do produto e traz referências sobre formatos de conteúdo, acesso de robôs, medição de visitas vindas de IA e correção de informações erradas.",
    "highlights": [
      "Foco em citações de buscas com IA (AEO e GEO)",
      "Referências por motor de busca e tipo de conteúdo",
      "Medição de tráfego e recomendações vindas de IA"
    ],
    "tags": [
      "seo",
      "busca com ia",
      "conteúdo"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/coreyhaines31/marketingskills --skill ai-seo"
      }
    ],
    "repo": "https://github.com/coreyhaines31/marketingskills",
    "source": "https://github.com/coreyhaines31/marketingskills/blob/90606af73c0848bc7d86e011a2e305c83961e0b3/skills/ai-seo/SKILL.md",
    "verified": true
  },
  {
    "id": "azure-diagnostics",
    "cat": "infra",
    "name": "azure-diagnostics",
    "tagline": "Investigue falhas de produção com evidências, logs, métricas e saúde dos recursos.",
    "summary": "Orienta triagem e diagnóstico de problemas de produção em serviços Azure. Usa evidências fornecidas ou ferramentas como AppLens e Azure Monitor para encaminhar a investigação por serviço, inclusive sem acesso ao ambiente ao vivo.",
    "highlights": [
      "Roteamento de diagnóstico por serviço Azure",
      "Análise de logs, métricas e integridade de recursos",
      "Triagem baseada só em evidências quando necessário"
    ],
    "tags": [
      "Azure",
      "diagnóstico",
      "observabilidade"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/microsoft/azure-skills --skill azure-diagnostics"
      }
    ],
    "repo": "https://github.com/microsoft/azure-skills",
    "source": "https://github.com/microsoft/azure-skills/blob/968f7bfaa01672e782dae2c6bab4fb9505ae047a/skills/azure-diagnostics/SKILL.md",
    "verified": true
  },
  {
    "id": "azure-compute",
    "cat": "infra",
    "name": "azure-compute",
    "tagline": "Escolha e provisione VMs e VMSS pelo fluxo adequado à necessidade.",
    "summary": "Roteia pedidos de máquinas virtuais e conjuntos de escala do Azure para fluxos especializados. Distingue recomendação e preço, criação de infraestrutura, reserva de capacidade e gerenciamento de máquinas.",
    "highlights": [
      "Recomendação e comparação de VMs e VMSS",
      "Fluxo de criação de infraestrutura de máquinas",
      "Reservas de capacidade e gerenciamento de máquinas"
    ],
    "tags": [
      "Azure",
      "VMs",
      "computação"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/microsoft/azure-skills --skill azure-compute"
      }
    ],
    "repo": "https://github.com/microsoft/azure-skills",
    "source": "https://github.com/microsoft/azure-skills/blob/968f7bfaa01672e782dae2c6bab4fb9505ae047a/skills/azure-compute/SKILL.md",
    "verified": true
  },
  {
    "id": "cloudflare",
    "cat": "infra",
    "name": "cloudflare",
    "tagline": "Escolha produtos Cloudflare e encaminhe arquitetura, implementação e erros HTTP.",
    "summary": "Ajuda a identificar produtos Cloudflare adequados para aplicações, APIs, agentes, armazenamento, rede e segurança. Encaminha para documentação ou skills específicas e orienta a distinguir falhas de configuração Cloudflare de problemas na origem.",
    "highlights": [
      "Seleção de produtos a partir da necessidade",
      "Roteamento para skills e documentação específicas",
      "Triagem de páginas de erro e respostas HTTP Cloudflare"
    ],
    "tags": [
      "Cloudflare",
      "arquitetura",
      "diagnóstico"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/cloudflare/skills --skill cloudflare"
      }
    ],
    "repo": "https://github.com/cloudflare/skills",
    "source": "https://github.com/cloudflare/skills/blob/cbf893b954222276bf1af57e5f23379231e0efb9/skills/cloudflare/SKILL.md",
    "verified": true
  },
  {
    "id": "security-and-hardening",
    "cat": "infra",
    "name": "security-and-hardening",
    "tagline": "Modele ameaças e endureça entradas, sessões, integrações e dependências.",
    "summary": "Orienta práticas de segurança para código que lida com dados não confiáveis, autenticação e integrações externas. Parte de um modelo de ameaças e aborda injeção, controle de acesso, segredos, uploads, SSRF, dependências e privacidade.",
    "highlights": [
      "Mapeamento de fronteiras de confiança e ameaças",
      "Controles de entrada, autenticação e autorização",
      "Revisão de segredos, dependências e integrações"
    ],
    "tags": [
      "segurança",
      "hardening",
      "ameaças"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/addyosmani/agent-skills --skill security-and-hardening"
      }
    ],
    "repo": "https://github.com/addyosmani/agent-skills",
    "source": "https://github.com/addyosmani/agent-skills/blob/301b02b12bff98e4688e6984af6556802322bbde/skills/security-and-hardening/SKILL.md",
    "verified": true
  },
  {
    "id": "firebase-security-rules-auditor",
    "cat": "infra",
    "name": "firebase-security-rules-auditor",
    "tagline": "Procure bypass de autorização e validação em regras Firestore e Cloud Storage.",
    "summary": "Audita regras de segurança Firebase para identificar vulnerabilidades e inconsistências de autorização. Verifica diferenças entre criação e atualização, origem da autoridade, propriedade, tipos e limites contra abuso de recursos.",
    "highlights": [
      "Comparação das regras de criação e atualização",
      "Verificação de autoridade, papéis e propriedade",
      "Validação de tipos e limites de tamanho"
    ],
    "tags": [
      "Firebase",
      "regras de segurança",
      "auditoria"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/firebase/agent-skills --skill firebase-security-rules-auditor"
      }
    ],
    "repo": "https://github.com/firebase/agent-skills",
    "source": "https://github.com/firebase/agent-skills/blob/99954a30898bb5ddc8152ee10e124dc3b4106bf7/skills/firebase-security-rules-auditor/SKILL.md",
    "verified": true
  },
  {
    "id": "deploy-to-vercel",
    "cat": "infra",
    "name": "deploy-to-vercel",
    "tagline": "Publique apps e sites na Vercel e receba o link da prévia.",
    "summary": "Orienta o deploy de qualquer projeto na Vercel, sempre como prévia, salvo quando você pede produção. Antes de agir, confere se há remoto git, projeto vinculado, CLI autenticada e times disponíveis, e escolhe o caminho que leva ao fluxo de deploy por push no git.",
    "highlights": [
      "Deploy de prévia por padrão",
      "Confere git, vínculo e login da CLI antes de publicar",
      "Leva o projeto ao deploy automático por push"
    ],
    "tags": [
      "deploy",
      "vercel",
      "hospedagem"
    ],
    "install": [
      {
        "label": "Adicionar a skill",
        "cmd": "npx skills add https://github.com/vercel-labs/agent-skills --skill deploy-to-vercel"
      }
    ],
    "repo": "https://github.com/vercel-labs/agent-skills",
    "source": "https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/deploy-to-vercel/SKILL.md",
    "verified": true,
    "note": "Usa a CLI da Vercel; o login na conta fica com você."
  }
];
const mcps = [
  {id:'github',name:'GitHub',owner:'GitHub · oficial',tagline:'Repositórios, issues e pull requests no contexto do seu agente.',summary:'O servidor oficial do GitHub expõe ferramentas para trabalhar com repositórios e colaborar em código. O acesso depende da autenticação e das permissões da conta.',highlights:['Consultar arquivos, commits e informações de repositórios.','Pesquisar e gerenciar issues e pull requests.','Acessar ferramentas conforme os escopos autorizados.'],tags:['repositórios','colaboração','código'],install:[{label:'Adicionar ao Claude Code',cmd:'claude mcp add --transport http github https://api.githubcopilot.com/mcp/'}],link:'https://github.com/github/github-mcp-server',note:'Este é o comando de cadastro solicitado. A documentação atual descreve autenticação por token e diferenças entre versões do Claude Code. O cadastro sem autenticação não garante acesso: siga o guia oficial para concluir a conexão.'},
  {id:'context7',name:'Context7',owner:'Upstash',tagline:'Documentação de bibliotecas para apoiar respostas sobre código.',summary:'O Context7 fornece documentação e exemplos de bibliotecas ao agente por meio de ferramentas MCP. A disponibilidade de versões e os limites de uso dependem do serviço.',highlights:['Identificar a biblioteca relevante para uma consulta.','Buscar trechos da documentação e exemplos de uso.','Consultar contexto de versões quando disponível.'],tags:['documentação','bibliotecas','pesquisa'],install:[{label:'Adicionar ao Claude Code',cmd:'claude mcp add context7 -- npx -y @upstash/context7-mcp'}],link:'https://github.com/upstash/context7',note:'Uma chave de API pode ser necessária para ampliar limites ou acessar recursos específicos. Confira os requisitos de Node.js e autenticação na documentação.'},
  {id:'playwright',name:'Playwright',owner:'Microsoft',tagline:'Navegue e interaja com páginas usando ferramentas do Playwright.',summary:'O Playwright MCP permite que o agente controle um navegador e inspecione páginas por sua estrutura de acessibilidade. É útil para explorar interfaces e automatizar interações em aplicações web.',highlights:['Abrir páginas e consultar sua estrutura acessível.','Clicar, preencher campos e navegar entre telas.','Capturar evidências e apoiar verificações de interfaces.'],tags:['navegador','automação','testes'],install:[{label:'Adicionar ao Claude Code',cmd:'claude mcp add playwright -- npx @playwright/mcp@latest'}],link:'https://github.com/microsoft/playwright-mcp',note:'Confira os requisitos de Node.js e do navegador. A automação pode alterar páginas e serviços: revise ações com efeitos externos.'},
  {id:'chrome-devtools',name:'Chrome DevTools',owner:'Google',tagline:'Inspecione o Chrome para investigar falhas e desempenho.',summary:'O Chrome DevTools MCP conecta o agente a um navegador Chrome para depuração, inspeção e análise de desempenho. As ferramentas disponíveis dependem da versão do servidor e do navegador.',highlights:['Inspecionar páginas, mensagens de console e requisições.','Investigar carregamento e desempenho com ferramentas do DevTools.','Automatizar interações e capturar o estado da página.'],tags:['depuração','performance','Chrome'],install:[{label:'Adicionar ao Claude Code',cmd:'claude mcp add chrome-devtools -- npx chrome-devtools-mcp@latest'}],link:'https://github.com/ChromeDevTools/chrome-devtools-mcp',note:'Requer uma versão compatível do Chrome e Node.js LTS. O servidor pode coletar métricas de uso; confira a política e as opções de desativação na documentação antes de instalar.'},
  {id:'figma',name:'Figma',owner:'Figma · oficial',tagline:'Traga o contexto dos arquivos de design para a implementação.',summary:'O servidor remoto do Figma disponibiliza contexto de design para clientes MCP compatíveis. O acesso a arquivos e ferramentas depende da sua conta, do plano e das permissões concedidas.',highlights:['Consultar contexto de componentes e elementos de design.','Obter referências visuais para orientar a implementação.','Conectar o agente aos arquivos permitidos na sua conta.'],tags:['design','componentes','interface'],install:[{label:'Adicionar ao Claude Code',cmd:'claude mcp add --transport http figma https://mcp.figma.com/mcp'}],link:'https://www.figma.com/developers/mcp',note:'Depois de adicionar o servidor, abra /mcp no Claude Code e autentique a conta Figma. Confira a compatibilidade do cliente e os limites do seu plano.'}
];
// Exemplos de harnesses; não representam compatibilidade universal.
const harnesses = ['Claude Code','Cursor','Codex','GitHub Copilot','Gemini CLI','OpenCode','Windsurf','Cline'];
