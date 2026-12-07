# CT-12: Encomenda sem estoque

## Cabeçalho

**ID:** CT-12  
**Nome:** Encomenda sem estoque  
**Tipo:** Sistema  
**Prioridade:** Média  
**Requisito verificado:** RF03  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. Case IH Magnum 340 com estoque 0.
3. Cliente logado (cliente@agrocoffee.test).

## Passos

1. Abrir o Catálogo e o Case IH Magnum 340.
2. Conferir que o botão é Encomendar e que aparece o aviso de sem estoque.
3. Deixar a quantidade 1 e clicar em Encomendar.
4. Abrir Meus pedidos.

## Resultado esperado

1. Mensagem "Encomenda registrada! O produto será reposto e um vendedor vai entrar em contato pelo telefone (34) 99999-0000."
2. Em Meus pedidos, o pedido aparece Pendente com a etiqueta Encomenda.
3. O estoque do Magnum 340 continua 0 (só baixa na conclusão).
4. Para o vendedor, o detalhe do pedido mostra o atalho Registrar orçamento de reposição.

## Resultado obtido

**Situação:** Passou  
**Data:** 06/12/2026  
**Observação:** A página do Case IH Magnum 340 mostrou "Sob encomenda", o aviso "Sem estoque no momento. Você pode encomendar..." e o botão Encomendar. Mensagem "Encomenda registrada! O produto será reposto e um vendedor vai entrar em contato pelo telefone (34) 99999-0000." Em Meus pedidos, o pedido #3 apareceu Pendente com a etiqueta Encomenda. O estoque continuou 0. O vendedor viu o atalho Registrar orçamento de reposição.

Executado com o Selenium WebDriver seguindo os passos do roteiro, com o banco recém importado; as tabelas foram conferidas por consulta SQL (SELECT), como no phpMyAdmin.
