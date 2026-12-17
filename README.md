# Mini-CRM de Gestão Comercial e Previsão de Comissões

Aplicação web desenvolvida com **HTML5, CSS3 e JavaScript puro (Vanilla JS)** para gestão de leads em um **Funil de Vendas Kanban interativo**, com cálculo automático de comissões escalonadas e persistência local no navegador.

## Funcionalidades

- **Cadastro de Clientes (CRUD):** Adição e exclusão de leads com nome, telefone/WhatsApp, tipo de bem/plano, valor do negócio e etapa inicial do funil.
- **Funil Kanban Interativo:** Quatro colunas lado a lado (*Contatado*, *Qualificação*, *Em Negociação* e *Venda Concluída*).
- **Arrastar e Soltar (Drag and Drop):** Movimentação fluida dos cartões entre as etapas utilizando a API nativa do navegador (`dragstart`, `dragover` e `drop`).
- **Contadores e Subtotais por Coluna:** Atualização automática da quantidade de negócios e da soma financeira (R$) no topo de cada etapa.
- **Pesquisa em Tempo Real:** Filtro instantâneo de clientes por nome ou tipo de bem usando `.filter()` e `.includes()`.
- **Cálculo de Comissões Escalonadas:** Regra de negócio que contabiliza automaticamente **apenas** os negócios na etapa *Venda Concluída*, calculando **3,20%** de comissão total dividida em 5 parcelas:
  - 1º mês: **0,80%**
  - 2º mês: **0,65%**
  - 3º mês: **0,65%**
  - 8º mês: **0,60%**
  - 12º mês: **0,50%**
- **Persistência de Dados:** Salvamento automático no `localStorage` com serialização `JSON`, mantendo os dados mesmo após recarregar a página.

## Tecnologias Utilizadas

- HTML5
- CSS3 (Flexbox)
- JavaScript (ES6+ / Vanilla JS)
- `localStorage` & `JSON`
- HTML Drag and Drop API

## Como Executar

1. Clone ou baixe este repositório.
2. Abra o arquivo `index.html` diretamente no navegador (ou acesse via GitHub Pages).

## Estrutura do Projeto

- `index.html` — Estrutura do formulário, barra de pesquisa, quadro Kanban e painel de resumo comercial.
- `style.css` — Estilização responsiva em Flexbox para as colunas, cartões e painel financeiro.
- `script.js` — Lógica de estado, renderização dinâmica, Drag and Drop, cálculo de subtotais/comissões e persistência no `localStorage`.
