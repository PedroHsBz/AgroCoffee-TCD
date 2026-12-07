# CT-05: Login por perfil

## Cabeçalho

**ID:** CT-05  
**Nome:** Login por perfil  
**Tipo:** Sistema  
**Prioridade:** Alta  
**Requisito verificado:** RF02 e RNF04  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.

## Passos

1. Clicar em Entrar e entrar com cliente@agrocoffee.test e a senha agro123.
2. Abrir o botão Menu e anotar os links.
3. Clicar em Sair.
4. Repetir os passos 1 a 3 com vendedor@agrocoffee.test, financeiro@agrocoffee.test e gerente@agrocoffee.test.
5. Tentar entrar com gerente@agrocoffee.test e uma senha errada.

## Resultado esperado

1. Cliente: Início e Meus pedidos.
2. Vendedor: Início, Pedidos, Clientes, Produtos, Histórico de estoque, Orçamentos e Fornecedores.
3. Financeiro: Início, Produtos, Histórico de estoque, Fornecedores, Contas e Relatório (sem Orçamentos).
4. Gerente: todos os links acima e mais Usuários.
5. Senha errada: a mensagem "E-mail ou senha incorretos." e o usuário continua fora do sistema.

## Resultado obtido

**Situação:** Passou  
**Data:** 06/12/2026  
**Observação:** Cliente viu Início e Meus pedidos. Vendedor viu Início, Pedidos, Clientes, Produtos, Histórico de estoque, Orçamentos e Fornecedores. Financeiro viu Início, Produtos, Histórico de estoque, Fornecedores, Contas e Relatório, sem Orçamentos. Gerente viu todos esses e mais Usuários. Com a senha errada apareceu "E-mail ou senha incorretos." e o usuário continuou fora do sistema.

Executado com o Selenium WebDriver seguindo os passos do roteiro, com o banco recém importado; as tabelas foram conferidas por consulta SQL (SELECT), como no phpMyAdmin.

**Também automatizado em:** testes/areas/acesso.test.js  
