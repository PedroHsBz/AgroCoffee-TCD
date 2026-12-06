# CT-10: Pagar conta de orçamento

## Cabeçalho

**ID:** CT-10  
**Nome:** Pagar conta de orçamento  
**Tipo:** Integração  
**Prioridade:** Alta  
**Requisito verificado:** RF14, RF15 e RNF05  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. CT-09 executado: conta a pagar do orçamento em aberto.
2. Case IH Magnum 340 com estoque 0.

## Passos

1. Entrar como financeiro e abrir Contas.
2. Na linha da conta do orçamento, deixar a data de hoje e clicar em Registrar pagamento.
3. No phpMyAdmin, conferir conta, orcamento, produto e estoque_movimento.

## Resultado esperado

1. Mensagem "Conta paga em [data de hoje]. Os produtos do orçamento entraram no estoque."
2. Conta com status Paga e a data do pagamento.
3. Case IH Magnum 340 com estoque 1.
4. Um registro de Entrada em estoque_movimento com o motivo "Reposição do orçamento" e o número dele.
5. Orçamento com status Concluído.
6. Tudo gravado junto (transação).

## Resultado obtido

**Situação:** (Passou ou Falhou)  
**Data:**
**Observação:**
