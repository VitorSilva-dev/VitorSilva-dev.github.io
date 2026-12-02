# Design do portfólio

Notas de direção visual. Servem para manter a coerência em mudanças futuras.

## Assunto, público e função

- **Assunto:** Vitor Santos, desenvolvedor fullstack que conecta telas (UI5/React), serviços (Node.js/CAP)
  e integrações (CPI/BPA) em processos de negócio SAP.
- **Público:** recrutadores e líderes técnicos de consultorias e times SAP/JavaScript.
- **Função da página:** mostrar em poucos segundos *o que ele resolve* e levar ao projeto de evidência
  (Gestão de Pedidos) e ao contato.

## Elemento memorável (a única ousadia)

O **fluxo do pedido** no topo da página. As quatro camadas em que ele trabalha (Tela → Serviço →
Integração → Dados) aparecem ligadas por uma linha, e um "Pedido 11078" percorre o fluxo uma vez ao
carregar a página. Cada etapa é um botão: ao clicar, o pedido vai até ela e o painel mostra o que ele
faz ali e com quais tecnologias. O fluxo substitui a parede de "chips" de habilidades.

Todo o resto fica quieto: texto alinhado à esquerda, sem cartões repetidos, sem animações nas seções.

## Tokens

| Papel     | Claro     | Escuro    |
|-----------|-----------|-----------|
| papel     | `#F2F4F1` | `#0E1726` |
| superfície| `#FFFFFF` | `#142036` |
| tinta     | `#14213D` | `#E7ECF3` |
| apoio     | `#4E5A6B` | `#A3AEBD` |
| fio       | `#CDD4DB` | `#2A3850` |
| sinal     | `#2450B8` | `#8FB0FF` |
| pedido    | `#F0B429` | `#F2C14E` |

- **Tipografia:** uma família, **Archivo** (variável em peso e largura). O nome no topo usa a largura
  expandida (125%) e peso 800 como elemento gráfico; o texto corrido usa largura normal, 17px, entrelinha 1.6,
  linhas de no máximo ~68 caracteres.
- **Raios:** botões 8px, etapas do fluxo 12px, painel 16px. A hierarquia vem do tamanho, não de sombras.

## Regras de qualidade (checklist)

- Contraste de texto ≥ 4,5:1 nos dois temas; foco visível (anel de 3px na cor de sinal).
- Alvos de toque ≥ 44px; nenhum ícone como emoji; botões só de ícone com `aria-label`.
- `prefers-reduced-motion`: o pedido aparece direto na etapa final, sem trajeto.
- Responsivo em 375 / 768 / 1024 / 1440px; no celular o fluxo vira vertical.
- Seções sem numeração (não são sequência); só a experiência usa datas, porque é uma linha do tempo.
- Texto: voz ativa, frases curtas, botões dizem o que fazem ("Abrir a demo", "Enviar e-mail").

## O que foi evitado de propósito

Fundo quase preto com um destaque neon, palavra colorida no título, rótulos em CAIXA ALTA acima de
títulos, "01 / 02 / 03" sem sequência, setas "→" nos botões, grade de cartões idênticos com sombra,
animação de "surgir" em todas as seções.
