# CT-15: Registrar recebimento com juros

## Cabeçalho

**ID:** CT-15  
**Nome:** Registrar recebimento com juros  
**Tipo:** Sistema  
**Prioridade:** Alta  
**Requisito verificado:** RF16 e RF21  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. Conta a receber "Revisão de trator" do José da Fazenda, de R$ 4.200,00, vencida há 45 dias (dados de exemplo).

## Passos

1. Entrar como financeiro e abrir Contas.
2. Conferir na linha da conta os juros até hoje.
3. Deixar a data de hoje e clicar em Registrar recebimento.
4. No phpMyAdmin, conferir a conta.

## Resultado esperado

1. Antes de receber, a lista mostra R$ 168,00 de juros (2 meses).
2. Mensagem "Recebimento registrado em [data de hoje]. Juros de 2 mês(es) de atraso: R$ 168,00. Total recebido: R$ 4.368,00."
3. Conta Paga, com pago_em igual a hoje e juros 168.00 gravados.

## Resultado obtido

**Situação:** (Passou ou Falhou)  
**Data:**
**Observação:**

**Também automatizado em:** testes/unit/ContaTest.php (o cálculo dos juros)  
