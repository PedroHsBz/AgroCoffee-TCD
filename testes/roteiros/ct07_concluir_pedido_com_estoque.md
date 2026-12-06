# CT-07: Concluir pedido com estoque

## Cabeçalho

**ID:** CT-07  
**Nome:** Concluir pedido com estoque  
**Tipo:** Integração  
**Prioridade:** Alta  
**Requisito verificado:** RF07 e RNF05  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. John Deere 5075E com estoque 3 e preço R$ 289.900,00 (dados de exemplo).
3. O cliente fez o pedido de 1 unidade do John Deere 5075E pelo site (pedido número 1, Pendente).

## Passos

1. Entrar como vendedor, abrir o Menu, Pedidos e Detalhes do pedido 1.
2. No formulário Concluir venda, informar 2 parcelas e deixar o vencimento com a data de hoje.
3. Clicar em Concluir pedido.
4. No phpMyAdmin, conferir as tabelas produto, estoque_movimento, pedido e conta.

## Resultado esperado

1. Mensagem "Pedido concluído. Estoque baixado e 2 contas a receber geradas, uma por parcela."
2. Estoque do John Deere 5075E igual a 2.
3. Um registro de Saída em estoque_movimento, com quantidade 1 e saldo 2.
4. Pedido 1 com status Concluído.
5. Duas contas a receber de R$ 144.950,00: a primeira vencendo hoje e a segunda no mesmo dia do mês seguinte, com parcela 1 de 2 e 2 de 2.
6. Tudo gravado junto (transação).

## Resultado obtido

**Situação:** (Passou ou Falhou)  
**Data:**
**Observação:**

**Também automatizado em:** testes/fluxo-completo.test.js (os passos de tela)  
