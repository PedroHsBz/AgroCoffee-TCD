# CT-13: Cancelar pedido pendente

## Cabeçalho

**ID:** CT-13  
**Nome:** Cancelar pedido pendente  
**Tipo:** Sistema  
**Prioridade:** Média  
**Requisito verificado:** RF05 e RF06  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. Dois pedidos Pendentes do cliente e um pedido Concluído (ex.: o do CT-07).

## Passos

1. Como cliente, em Meus pedidos, clicar em Cancelar no primeiro pedido pendente e confirmar em Sim, cancelar.
2. Como vendedor, abrir o segundo pedido pendente, informar o motivo "Cliente desistiu" e clicar em Cancelar pedido.
3. Como cliente, abrir direto o endereço pedido.php?fun=cancelar&id= com o número do pedido Concluído.

## Resultado esperado

1. Passo 1: mensagem "Pedido #[número] cancelado." e status Cancelado, com o motivo "Cancelado pelo cliente".
2. Passo 2: mensagem "Pedido cancelado." e status Cancelado com o motivo informado.
3. Passo 3: mensagem "Este pedido não pode ser cancelado." e o pedido continua Concluído.

## Resultado obtido

**Situação:** Passou  
**Data:** 06/12/2026  
**Observação:** Passo 1: "Pedido #3 cancelado." com o motivo "Cancelado pelo cliente". Passo 2: "Pedido cancelado." com o motivo "Cliente desistiu" no pedido #2. Passo 3: "Este pedido não pode ser cancelado." e o pedido #1 continuou Concluído.

Executado com o Selenium WebDriver seguindo os passos do roteiro, com o banco recém importado; as tabelas foram conferidas por consulta SQL (SELECT), como no phpMyAdmin.
