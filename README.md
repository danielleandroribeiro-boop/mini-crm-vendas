# 📊 Mini-CRM Comercial & Previsão de Comissões

Aplicação web desenvolvida para gestão de carteira de clientes, acompanhamento de negociações e simulação automática de recebimento de comissões escalonadas.

🔗 **Acesse o sistema online:** [Clique aqui para testar](https://danielleandroribeiro-boop.github.io/mini-crm-vendas/)

## 🚀 Funcionalidades
- **Cadastro de Clientes e Negócios:** Registro de nome, telefone/WhatsApp e valor da carta/negócio.
- **Cálculo Automático de Comissões (3,20%):** Cálculo individual por cliente e consolidado total da carteira.
- **Previsão de Fluxo de Recebimento:** Simulação escalonada em 5 parcelas (1º mês: 0,80% | 2º mês: 0,65% | 3º mês: 0,65% | 8º mês: 0,60% | 12º mês: 0,50%).
- **Persistência Local (`localStorage`):** Os dados permanecem salvos no navegador mesmo após fechar ou atualizar a página.
- **Gestão Completa (CRUD):** Exclusão de registros com recálculo financeiro instantâneo.

## 🛠️ Tecnologias Utilizadas
- **HTML5:** Estruturação semântica.
- **CSS3:** Estilização responsiva com Flexbox e painel de indicadores (Dashboard).
- **JavaScript (Vanilla JS):** Manipulação do DOM, eventos, arrays/objetos e serialização JSON no `localStorage`.
