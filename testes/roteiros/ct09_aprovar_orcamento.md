# CT-09: Aprovar orçamento

## Cabeçalho

**ID:** CT-09  
**Nome:** Aprovar orçamento  
**Tipo:** Integração  
**Prioridade:** Alta  
**Requisito verificado:** RF11, RF12 e RF13  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. O vendedor registrou um orçamento (Orçamentos, Registrar orçamento): fornecedor Agro Máquinas Cerrado Ltda, produto Case IH Magnum 340, quantidade 1, valor unitário 1100000 e vencimento daqui a 30 dias. O orçamento ficou Pendente.

## Passos

1. Entrar como gerente, abrir Orçamentos e Detalhes do orçamento.
2. Clicar em Aprovar orçamento.
3. Abrir Contas e procurar a conta do orçamento.

## Resultado esperado

1. Mensagem "Orçamento aprovado. A conta a pagar foi enviada ao financeiro."
2. Orçamento com status Aprovado.
3. Uma conta a pagar de R$ 1.100.000,00 com o vencimento informado, ligada ao orçamento.
4. Orçamento e conta gravados juntos (transação).

## Resultado obtido

**Situação:** Passou  
**Data:** 06/12/2026  
**Observação:** Orçamento de 1 Case IH Magnum 340 a R$ 1.100.000,00 com a Agro Máquinas Cerrado Ltda, vencimento 05/01/2027. Ao aprovar: "Orçamento aprovado. A conta a pagar foi enviada ao financeiro." Orçamento Aprovado e conta a pagar "Orçamento #1 - Agro Máquinas Cerrado Ltda" de R$ 1.100.000,00, vencendo em 05/01/2027 e ligada ao orçamento (orcamento_id 1).

Executado com o Selenium WebDriver seguindo os passos do roteiro, com o banco recém importado; as tabelas foram conferidas por consulta SQL (SELECT), como no phpMyAdmin.
