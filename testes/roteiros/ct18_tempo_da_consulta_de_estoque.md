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

**Situação:** (Passou ou Falhou)  
**Data:**
**Observação:**

**Também automatizado em:** testes/jmeter/ct18_catalogo.jmx  
