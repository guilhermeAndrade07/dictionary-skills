# Dictionary Skills

![Dictionary Skills](imgs/og-image.png)

Uma biblioteca em português de **skills** e **servidores MCP** para agentes de IA, como Claude Code, Cursor e Codex. Cada item do catálogo explica o que a ferramenta faz, quando usar e traz o comando de instalação pronto para copiar.

Acesse: **https://dictionaryskills.vercel.app**

## Antes de começar

Para instalar as skills do catálogo, você precisa de duas coisas no seu computador:

1. **Node.js 22.20 ou mais recente.** Os comandos usam o `npx`, que já vem com o Node. Baixe a versão LTS em https://nodejs.org e confira a instalação no terminal:

   ```sh
   node --version
   npx --version
   ```

2. **Um agente de IA compatível com skills**, como Claude Code, Cursor, Codex, GitHub Copilot, Gemini CLI ou OpenCode. A ferramenta de instalação (`skills`, da Vercel) reconhece dezenas de agentes.

Os servidores MCP do catálogo usam comandos do Claude Code (`claude mcp add ...`). Para usá-los, instale o Claude Code seguindo o guia oficial: https://code.claude.com/docs/pt/setup

### Instalando sua primeira skill

1. Escolha uma skill no site e copie o comando dela. Por exemplo:

   ```sh
   npx skills add https://github.com/anthropics/skills --skill frontend-design
   ```

2. Abra o terminal **na pasta do seu projeto** e cole o comando. Na primeira vez, o `npx` pergunta se pode baixar o pacote `skills`: responda `y`.
3. O instalador pergunta para quais agentes você quer instalar. Selecione o seu e confirme.
4. Pronto. Abra o agente nesse projeto e peça a tarefa normalmente: ele usa a skill sozinho quando ela for útil.

Dicas:

- Adicione `-g` ao comando para instalar a skill para o seu usuário, valendo em todos os projetos.
- `npx skills list` mostra as skills instaladas, `npx skills update` atualiza e `npx skills remove` remove.

### Instalando um servidor MCP

Copie o comando do MCP no site e rode no terminal. Exemplo:

```sh
claude mcp add context7 -- npx -y @upstash/context7-mcp
```

Alguns servidores, como GitHub e Figma, pedem login ou token na primeira vez que são usados. Siga as instruções de cada serviço.

## O que são skills

Uma **skill** é um pacote de instruções que ensina um agente de IA a fazer um tipo de tarefa do jeito certo: revisar código, criar um design, escrever uma apresentação, depurar um erro. No mínimo, é uma pasta com um arquivo `SKILL.md`, que traz um nome, uma descrição de quando usar e o passo a passo. Algumas skills trazem também scripts, modelos e exemplos.

Como funciona:

- O agente lê só o nome e a descrição de cada skill instalada. Quando o seu pedido combina com uma delas, ele carrega as instruções completas. Assim, ter várias skills não pesa no contexto.
- Skills não são programas que rodam sozinhos. Elas orientam o agente, que continua usando as ferramentas e as permissões que você já deu a ele.
- O formato é aberto ([agentskills.io](https://agentskills.io)), então a mesma skill funciona em vários agentes.

**E um servidor MCP?** O MCP (Model Context Protocol) conecta o agente a serviços externos, como GitHub, Figma ou um navegador. Uma skill ensina o agente a fazer algo; um MCP dá a ele acesso a algo. Os dois se complementam.

### Sobre o catálogo

- O catálogo tem 61 skills em 8 categorias (Pesquisa, Design, Código, Automação, Planejamento, Mídia & IA, Marketing e Infra & Segurança) e 5 servidores MCP.
- Cada skill aponta para o repositório de origem e para a definição consultada. A marcação de verificada significa que a definição foi encontrada na fonte durante a conferência. Não é uma auditoria de segurança.
- Skills são instruções que o seu agente vai seguir. Antes de instalar, leia o `SKILL.md` no repositório de origem, principalmente se a skill roda scripts ou acessa serviços externos.

## Participe

O Dictionary Skills é um projeto aberto à colaboração. Se você quer sugerir uma skill, corrigir uma descrição, traduzir ou ajudar no código, mande um e-mail para **[gui.andrade.corp@gmail.com](mailto:gui.andrade.corp@gmail.com)**.

## Para desenvolvedores

O site é estático: HTML, CSS e JavaScript puros, sem framework, build ou dependências npm.

```text
index.html          marcação da página, metadados (SEO e Open Graph) e carregamento dos scripts
style/style.css     todo o CSS
scripts/data.js     dados do catálogo: arrays categories, skills, mcps e harnesses
scripts/app.js      lógica da interface (busca, filtros, abas, modal, cópia, fundo animado)
scripts/guard.js    desativa o cache persistente do Iconify antes de ele inicializar
imgs/               logo, favicon, apple-touch-icon e og-image.png
vercel.json         hospedagem estática e cabeçalhos de segurança
```

### Rodar localmente

Na pasta do projeto, com Python instalado:

```sh
python -m http.server 8000
```

Acesse `http://localhost:8000` e encerre com `Ctrl+C`. No macOS ou Linux, o comando pode ser `python3`. Também dá para abrir o `index.html` direto no navegador, mas a cópia de comandos funciona melhor com o servidor local.

### Cadastrar uma skill

Adicione um objeto ao array `skills` em `scripts/data.js`:

```js
{
  id: 'frontend-design',
  cat: 'design',                // um id do array categories
  name: 'frontend-design',
  tagline: 'Explicação breve em português.',
  summary: 'Resumo do objetivo e dos limites.',
  highlights: ['Primeiro ponto', 'Segundo ponto', 'Terceiro ponto'],
  tags: ['frontend', 'design'],
  install: [{
    label: 'Adicionar a skill',
    cmd: 'npx skills add https://github.com/anthropics/skills --skill frontend-design'
  }],
  repo: 'https://github.com/anthropics/skills',
  source: 'URL do SKILL.md em um commit fixo',
  verified: true
}
```

- `verified: true` só quando o `SKILL.md` foi conferido na origem.
- `note` (opcional) informa requisitos ou divergências.
- `installs` (opcional) só com número comprovado no skills.sh, junto da fonte e da data.

Contadores e filtros são calculados a partir dos arrays. Ao mudar o tamanho do catálogo, atualize também o texto fixo: os números e o selo do hero e as tags `description` e `og:description` em `index.html`, além da arte `imgs/og-image.png`, que traz a contagem escrita.

### Privacidade e acessibilidade

O site não coleta dados pessoais, não usa analytics, cookies nem `localStorage`. Os únicos recursos externos são Google Fonts e os ícones do Iconify. Há navegação completa por teclado (busca com `/`, abas com setas, modal com Escape), controle para pausar animações e suporte a `prefers-reduced-motion`.
