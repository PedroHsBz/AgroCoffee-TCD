# CT-16: Data de pagamento futura

## Cabeçalho

**ID:** CT-16  
**Nome:** Data de pagamento futura  
**Tipo:** Sistema  
**Prioridade:** Baixa  
**Requisito verificado:** RF16  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.

## Passos

1. Entrar como financeiro e abrir Contas.
2. Na conta "Aluguel do galpão", tentar escolher a data de amanhã.
3. Desligar a limitação do campo de data (F12, apagar o atributo max) e clicar em Registrar pagamento com a data de amanhã.

## Resultado esperado

1. O campo de data não deixa escolher depois de hoje.
2. Mesmo forçando, o sistema mostra "O dia do pagamento não pode ser no futuro."
3. A conta continua Aberta.

## Resultado obtido

**Situação:** (Passou ou Falhou)  
**Data:**
**Observação:**
