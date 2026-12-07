# CT-06: Acesso sem permissão

## Cabeçalho

**ID:** CT-06  
**Nome:** Acesso sem permissão  
**Tipo:** Sistema  
**Prioridade:** Alta  
**Requisito verificado:** RNF04  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.

## Passos

1. Entrar como cliente e abrir direto o endereço conta.php?fun=listar.
2. Sair, entrar como financeiro e abrir orcamento.php?fun=listar.
3. Sair e, sem login, abrir pedido.php?fun=listar.

## Resultado esperado

1. Nos três casos aparece a tela "Acesso negado".
2. Nenhum dado da tela pedida é mostrado.

## Resultado obtido

**Situação:** Passou  
**Data:** 06/12/2026  
**Observação:** Cliente em conta.php, financeiro em orcamento.php e visitante em pedido.php: nos três apareceu "Acesso negado" e nenhuma tabela de dados foi mostrada.

Executado com o Selenium WebDriver seguindo os passos do roteiro, com o banco recém importado; as tabelas foram conferidas por consulta SQL (SELECT), como no phpMyAdmin.

**Também automatizado em:** testes/areas/acesso.test.js  
