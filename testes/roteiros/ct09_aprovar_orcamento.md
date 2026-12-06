# CT-09: Aprovar orçamento

## Cabeçalho

**ID:** CT-09  
**Nome:** Aprovar orçamento  
**Tipo:** Integração  
**Prioridade:** Alta  
**Requisito verificado:** RF11, RF12 e RF13  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. O vendedor registrou um orçamento (Orçamentos, Registrar orçamento): fornecedor Agro Máquinas Cerrado Ltda, produto Case IH Magnum 340, quantidade 1, valor unitário 1100000 e vencimento daqui a 30 dias. O orçamento ficou Pendente.

## Passos

1. Entrar como gerente, abrir Orçamentos e Detalhes do orçamento.
2. Clicar em Aprovar orçamento.
3. Abrir Contas e procurar a conta do orçamento.

## Resultado esperado

1. Mensagem "Orçamento aprovado. A conta a pagar foi enviada ao financeiro."
2. Orçamento com status Aprovado.
3. Uma conta a pagar de R$ 1.100.000,00 com o vencimento informado, ligada ao orçamento.
4. Orçamento e conta gravados juntos (transação).

## Resultado obtido

**Situação:** (Passou ou Falhou)  
**Data:**
**Observação:**
