# CT-14: Cadastro de cliente duplicado

## Cabeçalho

**ID:** CT-14  
**Nome:** Cadastro de cliente duplicado  
**Tipo:** Sistema  
**Prioridade:** Média  
**Requisito verificado:** RF01  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.

## Passos

1. Como vendedor, em Clientes, criar um cliente novo com o CPF 529.982.247-25 (o mesmo do Carlos Cliente), nome e telefone quaisquer.
2. Sem login, clicar em Entrar e em Cadastrar-se, e preencher com o e-mail cliente@agrocoffee.test e um CPF novo.
3. Como vendedor, tentar criar um cliente sem CPF ou CNPJ.

## Resultado esperado

1. Passo 1: mensagem "Já existe um cliente com este CPF/CNPJ."
2. Passo 2: mensagem "Este e-mail já está cadastrado."
3. Passo 3: mensagem "Informe o CPF ou o CNPJ."
4. Nenhum cliente novo gravado.

## Resultado obtido

**Situação:** Passou  
**Data:** 06/12/2026  
**Observação:** Passo 1: "Já existe um cliente com este CPF/CNPJ." Passo 2: "Este e-mail já está cadastrado." Passo 3: "Informe o CPF ou o CNPJ." O número de clientes continuou 3.

Executado com o Selenium WebDriver seguindo os passos do roteiro, com o banco recém importado; as tabelas foram conferidas por consulta SQL (SELECT), como no phpMyAdmin.

**Também automatizado em:** testes/areas/clientes.test.js (passo 3)  
