# CT-17: Relatório financeiro

## Cabeçalho

**ID:** CT-17  
**Nome:** Relatório financeiro  
**Tipo:** Sistema  
**Prioridade:** Média  
**Requisito verificado:** RF22  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. CT-07 executado (as 2 parcelas de R$ 144.950,00 em aberto).

## Passos

1. Entrar como financeiro e abrir Relatório.
2. Conferir o período padrão.
3. Informar De = dia 1 do mês retrasado e Até = último dia do mês seguinte e clicar em Gerar relatório.
4. Comparar os totais com as contas no phpMyAdmin.
5. Clicar em Imprimir / salvar PDF.

## Resultado esperado

1. O período padrão é o mês atual.
2. A receber em aberto: R$ 294.268,00, com R$ 168,00 de juros até hoje.
3. A pagar em aberto: R$ 10.390,40.
4. 2 contas vencidas.
5. Recebido e pago no período: R$ 0,00.
6. O navegador abre a impressão, sem o menu e os botões.

## Resultado obtido

**Situação:** Passou  
**Data:** 06/12/2026  
**Observação:** Período padrão de 01/12/2026 a 31/12/2026. Com o período de 01/10/2026 a 31/01/2027: A receber em aberto R$ 294.268,00 com R$ 168,00 de juros, A pagar em aberto R$ 10.390,40, 2 contas vencidas, Recebido e Pago no período R$ 0,00. Os totais bateram com as contas abertas no banco. Na visualização de impressão, o topo, o menu, o painel de período e os botões ficaram escondidos.

Executado com o Selenium WebDriver seguindo os passos do roteiro, com o banco recém importado; as tabelas foram conferidas por consulta SQL (SELECT), como no phpMyAdmin.

**Também automatizado em:** testes/areas/contas.test.js (abre o relatório e aguenta datas inválidas)  
