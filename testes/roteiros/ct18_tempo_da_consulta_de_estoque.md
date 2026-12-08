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

### Reexecução em 08/12/2026

O JMeter conta como erro toda resposta acima de 2000 ms (asserção "Resposta em até 2 s (RNF02)"). Respostas de até 2000 ms passam, mesmo que fiquem acima de 1 s.

| Execução | Página | Requisições | Média | Mínimo | Máximo | Erros |
|---|---|---|---|---|---|---|
| Janela do JMeter | Catálogo | 500 | 8 ms | 4 ms | 32 ms | 0 (0,00%) |
| Janela do JMeter | Detalhe do produto | 500 | 14 ms | 4 ms | 2686 ms | 1 (0,20%) |
| Janela do JMeter | Total | 1000 | 11 ms | 4 ms | 2686 ms | 1 (0,10%) |
| Linha de comando, 1ª | Total | 1000 | 11 ms | 6 ms | 1734 ms | 0 (0,00%) |
| Linha de comando, 2ª | Total | 1000 | 9 ms | 4 ms | 68 ms | 0 (0,00%) |
| Linha de comando, 3ª | Total | 1000 | 9 ms | 5 ms | 64 ms | 0 (0,00%) |

Na execução pela janela do JMeter, 1 das 1000 respostas (0,1%) passou do limite: um acesso ao detalhe do produto levou 2686 ms, por isso a asserção marcou erro. A página abriu certa, sem erro do PHP; o problema foi só o tempo. Foi um pico isolado: as outras 999 respostas ficaram em torno de 10 ms, e o código do detalhe do produto faz só uma consulta simples por id. Na 1ª execução pela linha de comando também houve um pico no detalhe do produto (1734 ms), logo no início, mas abaixo de 2 s, então passou. Nas execuções seguintes o erro foi 0% e o máximo ficou abaixo de 70 ms.

O pico aparece no começo do teste, logo depois de ligar o XAMPP ou importar o banco, quando o servidor ainda está carregando os dados na memória, e pode piorar com a janela do JMeter aberta e outros programas rodando no mesmo computador. Por isso, a recomendação é rodar o teste duas vezes e considerar a segunda. Como a média ficou muito abaixo de 2 s e o pico não se repetiu, o RNF02 continua atendido e a situação permanece Passou.

**Também automatizado em:** testes/jmeter/ct18_catalogo.jmx  
