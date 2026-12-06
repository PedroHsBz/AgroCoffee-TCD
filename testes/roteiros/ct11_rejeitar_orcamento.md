# CT-11: Rejeitar orçamento

## Cabeçalho

**ID:** CT-11  
**Nome:** Rejeitar orçamento  
**Tipo:** Sistema  
**Prioridade:** Média  
**Requisito verificado:** RF12  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. O vendedor registrou um orçamento Pendente (qualquer fornecedor e produto).

## Passos

1. Entrar como gerente e abrir o orçamento.
2. Clicar em Rejeitar orçamento com o motivo em branco.
3. Informar o motivo "Preço acima do mercado" e clicar em Rejeitar orçamento.
4. Abrir Contas.

## Resultado esperado

1. Sem motivo, o navegador não deixa enviar (campo obrigatório).
2. Com motivo: mensagem "Orçamento rejeitado." e status Rejeitado com o motivo gravado.
3. Nenhuma conta a pagar é gerada para esse orçamento.

## Resultado obtido

**Situação:** (Passou ou Falhou)  
**Data:**
**Observação:**
