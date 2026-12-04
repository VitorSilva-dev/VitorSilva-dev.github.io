# Portfólio · Vitor Santos

🇺🇸 [Read in English](README.en.md)

Site pessoal de **Vitor Santos, desenvolvedor front-end** (React, TypeScript e SAP UI5), publicado em
**https://vitorsilva-dev.github.io/** — em inglês: **https://vitorsilva-dev.github.io/?lang=en**.

Feito em HTML, CSS e JavaScript puro: sem build, sem dependências, só arquivos estáticos no GitHub Pages.

## O que tem

- **Fluxo interativo no topo**: as etapas Tela → Serviço → Integração → Dados, com a tela em destaque (o foco do
  trabalho). Um "pedido" percorre o fluxo ao carregar, e cada etapa abre um painel com o que faço nela
- **Trabalho**: os projetos publicados, cada um com ficha técnica, demo e código
- **Experiência, formação e contato**
- **Português e inglês**, com botão PT/EN no topo
- Tema claro/escuro, responsivo até 375px, foco visível, link "Pular para o conteúdo" e animação que respeita
  `prefers-reduced-motion`

## Estrutura

| Arquivo      | Para quê                                                                 |
|--------------|--------------------------------------------------------------------------|
| `data.js`    | Todo o conteúdo em **português** (nome, fluxo, projetos, experiência, contatos) |
| `data.en.js` | O mesmo conteúdo em **inglês**, com a mesma estrutura                     |
| `index.html` | Estrutura das seções; detecta o idioma antes de pintar a página           |
| `script.js`  | Renderiza o conteúdo, o fluxo interativo, o tema e os textos fixos nos dois idiomas |
| `style.css`  | Visual (tokens, tema claro/escuro, responsivo)                            |
| `DESIGN.md`  | Direção visual: cores, tipografia e regras de acessibilidade              |

## Idiomas

O idioma vem de `?lang=pt` ou `?lang=en` no endereço; sem isso, da última escolha salva no navegador e, por fim, do
idioma do navegador (português para quem usa português, inglês para os demais). Os links de demo da versão em
inglês já abrem cada app em inglês.

Para mudar um texto, edite o mesmo campo em `data.js` e em `data.en.js`.

### Campos principais

- `fluxo.camadas`: as quatro etapas do topo; `foco: true` marca a etapa principal
- `projetos`: lista de projetos. `status: "pronto"` mostra os links; `"em construção"` mostra o aviso e esconde os links.
  Deixe `demo` vazio quando o projeto não tiver demo ao vivo
- `apoioIA`: o aviso de que os projetos foram feitos com apoio do Claude e revisados por mim

## Rodar localmente

```bash
python -m http.server 5500
```

Depois abra http://localhost:5500 (ou use a extensão *Live Server* do VS Code).

## Publicar

O repositório se chama `VitorSilva-dev.github.io`, então o GitHub Pages publica na raiz do domínio a partir da
branch `main`. Para atualizar:

```bash
git add -A
git commit -m "Atualiza portfólio"
git push
```

O site se atualiza um ou dois minutos depois.

## Como foi feito

Desenvolvido com apoio do Claude (assistente de IA da Anthropic), com revisão e aprovação minhas.
