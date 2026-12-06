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

**Situação:** (Passou ou Falhou)  
**Data:**
**Observação:**
