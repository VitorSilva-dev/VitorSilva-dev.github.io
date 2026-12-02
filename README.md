# Portfólio — JavaScript & SAP UI5

Site estático em HTML, CSS e JavaScript puro (sem build, sem dependências).

## Estrutura

| Arquivo      | Para quê                                                        |
|--------------|-----------------------------------------------------------------|
| `data.js`    | **Todo o conteúdo** (nome, projetos, experiência, contatos). Edite só aqui. |
| `index.html` | Estrutura das seções                                            |
| `style.css`  | Visual (tema escuro/claro, responsivo)                          |
| `script.js`  | Renderiza o conteúdo, o fluxo interativo do topo e o tema       |
| `DESIGN.md`  | Direção visual: cores, tipografia, regras de acessibilidade      |

### Campos principais de `data.js`

- `fluxo.camadas`: as quatro etapas do fluxo do topo (Tela, Serviço, Integração, Dados), com texto e tecnologias de cada uma.
- `destaque`: o projeto principal e sua ficha técnica.
- `projetos`: próximos projetos. Use `status: "planejado"` até publicar; depois `"pronto"` com `repo`/`demo`.

## Rodar localmente

```powershell
python -m http.server 5500
```

Depois abra http://localhost:5500 (ou use a extensão *Live Server* do VS Code).

## Publicar grátis no GitHub Pages

1. Crie um repositório chamado `seu-usuario.github.io`.
2. Envie estes arquivos para a raiz do repositório.
3. Em **Settings → Pages**, escolha a branch `main` / pasta `/ (root)`.
4. Em ~1 minuto o site estará em `https://seu-usuario.github.io`.

## Checklist antes de divulgar

- [ ] Trocar nome, cargo, resumo e textos em `data.js`
- [ ] Colocar links reais de GitHub, LinkedIn e e-mail
- [ ] Substituir os projetos de exemplo pelos seus (ou construí-los — veja abaixo)
- [ ] Adicionar `curriculo.pdf` e preencher `contato.curriculo`
- [ ] Cada repositório de projeto com README, prints/GIF e instruções para rodar

## Ideias de projetos para mostrar SAP UI5 publicamente

Código de cliente normalmente não pode ser publicado, então vale criar projetos próprios:

1. **App Fiori Freestyle com OData público** — use o serviço Northwind
   (`https://services.odata.org/V2/Northwind/Northwind.svc/`) com padrão master-detail,
   roteamento, formatadores, i18n e busca. Mostra o essencial de UI5.
2. **Fiori Elements (List Report + Object Page)** com CAP/Node.js e dados mockados —
   mostra que você entende anotações e CDS.
3. **Controle customizado** reutilizável publicado no npm, com testes QUnit/OPA5.
4. **Demo ao vivo**: apps OpenUI5 podem ser hospedados no GitHub Pages carregando o UI5 via CDN
   (`https://sdk.openui5.org/resources/sap-ui-core.js`) — coloque o link no campo `demo`.
5. **Projeto JS puro** (sem framework) para provar domínio de JavaScript fora do UI5.
