# Dictionary Skills

Biblioteca em português de skills e servidores MCP para agentes de IA.

A aplicação inteira está em `index.html`: HTML, CSS, JavaScript e os arrays `categories`, `skills`, `mcps` e `harnesses`. Não há framework, etapa de build, backend ou dependências npm. `vercel.json` contém apenas a configuração de hospedagem; este README explica como trabalhar no projeto.

## Abrir no notebook

Você pode abrir `index.html` diretamente no navegador. Fontes e ícones precisam de internet. Para testar a cópia de comandos e o comportamento mais próximo da hospedagem HTTPS, prefira um servidor local.

Com Python instalado, na pasta do projeto:

```sh
python -m http.server 8000
```

No macOS ou Linux, o executável pode se chamar `python3`. Acesse `http://localhost:8000`. Encerre o servidor com `Ctrl+C`.

## Pegar o código do GitHub

Este repositório foi criado como privado. Você precisa estar autenticado na conta com acesso a ele.

### Com GitHub CLI

Instale o Git e o GitHub CLI no notebook. Depois execute:

```sh
gh auth login
gh repo clone guilhermeAndrade07/dicionary-skills
cd dicionary-skills
```

O `gh auth login` deve ser concluído no seu próprio navegador. Não coloque senhas nem tokens nos arquivos do projeto.

### Com Git

Se você já tem autenticação HTTPS ou SSH configurada:

```sh
git clone https://github.com/guilhermeAndrade07/dicionary-skills.git
cd dicionary-skills
```

Outra opção é abrir o repositório no GitHub, estando logado, e usar `Code > Download ZIP`. O ZIP permite editar os arquivos, mas não mantém o histórico Git nem recebe atualizações com `git pull`.

Para buscar atualizações em uma cópia clonada:

```sh
git pull --ff-only
```

Se houver alterações locais, faça commit ou preserve-as antes de atualizar. Para enviar suas próprias mudanças:

```sh
git add index.html
git commit -m "Atualiza o catálogo"
git push origin main
```

## Publicar na Vercel

1. Na Vercel, selecione `Add New > Project` e conecte sua conta GitHub.
2. Autorize o acesso ao repositório privado `dicionary-skills` e importe-o.
3. Use a branch `main` e a pasta raiz como `Root Directory`.
4. Confirme `Framework Preset: Other`, `Build Command` vazio e `Output Directory: .`.
5. Não são necessárias variáveis de ambiente. Publique em `Deploy`.

O `vercel.json` já define hospedagem estática sem instalação e sem build. Também inclui CSP, proteção contra enquadramento e restrições de câmera, microfone e localização. Não há rewrites de SPA, pois os links de detalhes usam fragmentos como `#skill=frontend-design` e não exigem rotas no servidor.

Depois do primeiro deploy, confira a URL gerada e teste a cópia de comandos por HTTPS. Novos pushes em `main` podem gerar deploys conforme a integração configurada na sua conta.

Importante: repositório privado não significa site privado. Confira a proteção de acesso dos deployments na Vercel antes de compartilhar o endereço. Nenhum deploy Vercel foi realizado durante a criação do repositório.

Referência de configuração estática: https://vercel.com/docs/builds/configure-a-build

## Editar o catálogo

Procure os arrays no script principal de `index.html`. Cada skill tem:

```js
{
  id: 'frontend-design',
  cat: 'design',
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
  source: 'URL da definição consultada em uma revisão fixa',
  verified: true
}
```

`verified` significa apenas que a definição foi encontrada na árvore atual durante a conferência. Não representa auditoria de segurança nem instalação testada. O campo opcional `note` informa requisitos ou divergências; `installs` só deve ser adicionado se houver um número comprovado no skills.sh, junto de sua fonte e data. Nenhuma contagem de instalação foi inventada para esta versão.

Django usa `repo: null` e `install: []`. As entradas históricas mantêm os comandos solicitados, mas estão marcadas como indisponibilidade atual não confirmada. Os contadores da biblioteca e os filtros são derivados dos arrays. Os números e o selo do hero são conteúdo editorial: ajuste-os se alterar o tamanho ou a estrutura do catálogo.

## Conferência das fontes

Conferência realizada em 14 de novembro de 2026. Foram mantidas as 62 entradas solicitadas: 55 definições atuais, seis registros históricos e uma origem de skill a confirmar (Django). A página informa essa diferença no catálogo e nos cards relevantes, em vez de prometer que as 62 estão prontas para instalar.

Entradas históricas:

- `obsidian-vault`: retirada do repositório em 5 de agosto de 2026.
- `resolving-merge-conflicts`: retirada em 24 de setembro de 2026.
- `hyperframes-animation`, `faceless-explainer` e `embedded-captions`: retiradas como skills independentes em 21 de outubro de 2026.
- `azure-cost-optimization`: arquivo com esse slug retirado em 2 de abril de 2026.

As URLs imutáveis de evidência estão no campo `source` de cada entrada. Os endereços e slugs fornecidos foram preservados, inclusive quando o GitHub redireciona um repositório. A skill Python Executor consultada usa execução remota na inference.sh, e não exige um interpretador local apenas para executar esse fluxo. Outros serviços, como RunComfy e Sleek, exigem autenticação própria.

Os comandos MCP são os cadastros para Claude Code pedidos no catálogo, não um fluxo de autenticação completo. Em especial, confira o guia atual do GitHub MCP para requisitos de token e diferenças entre versões. Não foram instaladas nem executadas as 62 skills ou os cinco servidores.

## Privacidade e acessibilidade

A aplicação não coleta dados pessoais, não usa analytics, não cria cookies e não salva dados em `localStorage` ou `sessionStorage`. O cache persistente do Iconify 2.1.0 é desativado antes que seja inicializado, sem ler ou apagar dados existentes. Os únicos recursos externos da página são Google Fonts e Iconify, incluindo a API de ícones Lucide. Esses serviços recebem as requisições necessárias para entregar fontes e ícones; a página não é totalmente offline.

Há foco visível, abas com navegação por setas, cards operáveis com Enter e Espaço, modal nativo com Escape e retorno de foco, busca com `/`, controle para pausar animações e suporte a `prefers-reduced-motion`. A preferência do usuário por movimento reduzido desliga o canvas e os efeitos decorativos.

A cópia tenta a Clipboard API em contexto seguro e usa um fallback de seleção quando necessário. Se ambas falharem, a interface informa o erro e permite selecionar o comando manualmente.
