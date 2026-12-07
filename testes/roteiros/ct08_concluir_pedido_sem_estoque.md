# CT-08: Concluir pedido sem estoque

## Cabeçalho

**ID:** CT-08  
**Nome:** Concluir pedido sem estoque  
**Tipo:** Integração  
**Prioridade:** Alta  
**Requisito verificado:** RF04 e RNF05  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. O cliente fez um pedido de 3 unidades do John Deere 5075E (estoque 3, então não é encomenda).
3. O vendedor registrou no balcão (Registrar pedido) outro pedido de 1 unidade do John Deere 5075E para o José da Fazenda e concluiu esse pedido. O estoque caiu para 2.

## Passos

1. Como vendedor, abrir o pedido de 3 unidades do cliente.
2. Informar 1 parcela e clicar em Concluir pedido.
3. No phpMyAdmin, conferir produto, estoque_movimento, pedido e conta.

## Resultado esperado

1. A tela avisa "Estoque insuficiente para concluir o pedido."
2. O pedido continua Pendente.
3. O estoque continua 2.
4. Nenhum movimento de estoque e nenhuma conta a receber novos para esse pedido (nada é gravado).

## Resultado obtido

**Situação:** Passou  
**Data:** 06/12/2026  
**Observação:** Mensagem "Estoque insuficiente para concluir o pedido." O pedido de 3 unidades continuou Pendente, o estoque continuou 2 e não surgiram movimentos de estoque nem contas novas (7 movimentos e 5 contas antes e depois).

Diferença em relação às precondições: o estoque caiu de 3 para 2 pela conclusão do pedido do CT-07, e não por um pedido de balcão do José da Fazenda. O efeito sobre o estoque é o mesmo.

Executado com o Selenium WebDriver seguindo os passos do roteiro, com o banco recém importado; as tabelas foram conferidas por consulta SQL (SELECT), como no phpMyAdmin.
