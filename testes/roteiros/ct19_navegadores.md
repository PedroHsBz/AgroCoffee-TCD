# CT-19: Navegadores

## Cabeçalho

**ID:** CT-19  
**Nome:** Navegadores  
**Tipo:** Sistema  
**Prioridade:** Baixa  
**Requisito verificado:** RNF01 e RNF11  
**Autor:** Pedro Henrique da Silva Bazilio  

## Pré-condições

1. Apache e MySQL ligados no XAMPP e o banco importado de novo a partir do banco/agrocoffee.sql, no dia do teste.
2. Chrome, Firefox e Edge atualizados.

## Passos

1. Em cada navegador, abrir a página inicial e o Catálogo.
2. Entrar como gerente, abrir e fechar o botão Menu, abrir Pedidos e Contas.
3. Ativar o modo celular (F12) e abrir Pedidos de novo.

## Resultado esperado

1. As telas aparecem iguais nos três navegadores.
2. O menu abre, fecha com Esc e com clique fora.
3. No celular, as tabelas viram cartões e não há rolagem para o lado na página.

## Resultado obtido

**Situação:** Passou no Chrome (falta Firefox e Edge)  
**Data:** 06/12/2026  
**Observação:** No Chrome: página inicial, Catálogo, Pedidos e Contas abriram sem erro; o menu abriu, fechou com Esc e com clique fora; no modo celular (375 px) a tabela de Pedidos virou cartões e a página ficou com 375 px de largura, sem rolagem para o lado.

Pendente: repetir no Firefox (não instalado) e no Edge.

Executado com o Selenium WebDriver seguindo os passos do roteiro, com o banco recém importado; as tabelas foram conferidas por consulta SQL (SELECT), como no phpMyAdmin.

**Também automatizado em:** Selenium IDE (testes/selenium-ide/AgroCoffee.side) e Selenium WebDriver no Chrome  
