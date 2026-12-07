# CT-18: Tempo da consulta de estoque

## Cabeçalho

**ID:** CT-18  
**Nome:** Tempo da consulta de estoque  
**Tipo:** Desempenho  
**Prioridade:** Média  
**Requisito verificado:** RNF02  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. Apache JMeter instalado.
3. Plano de teste testes/jmeter/ct18_catalogo.jmx.

## Passos

1. Abrir o plano no JMeter (10 usuários simultâneos, 50 repetições cada).
2. Executar e abrir o Summary Report.

## Resultado esperado

1. Tempo médio de resposta abaixo de 2 segundos no catálogo e no detalhe do produto.
2. Nenhuma resposta com erro (a asserção de 2 segundos não falha).

## Resultado obtido

**Situação:** Passou  
**Data:** 06/12/2026  
**Observação:** Apache JMeter 5.6.3, com 10 usuários simultâneos e 50 repetições cada, num total de 1000 requisições e 0% de erro.

| Página | Requisições | Média | Mínimo | Máximo | Erros |
|---|---|---|---|---|---|
| Catálogo | 500 | 13 ms | 4 ms | 123 ms | 0 |
| Detalhe do produto | 500 | 12 ms | 4 ms | 32 ms | 0 |
| Total | 1000 | 12 ms | 4 ms | 123 ms | 0 |

O tempo médio ficou muito abaixo do limite de 2 s do RNF02, e nenhuma resposta passou de 2 s nem mostrou erro do PHP. O teste rodou no computador de desenvolvimento, com o servidor e o JMeter na mesma máquina, então os tempos não incluem a rede.

**Também automatizado em:** testes/jmeter/ct18_catalogo.jmx  
