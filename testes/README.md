# Testes do AgroCoffee

Os testes seguem o plano do TCD (casos CT-01 a CT-20) e ficam todos nesta pasta.

| Pasta ou arquivo | Ferramenta | Casos | Como roda |
|---|---|---|---|
| `unit/` | PHPUnit | CT-01 a CT-04 (juros, parcelas, vencimentos, CPF e CNPJ) | `npm run unit` |
| `roteiros/` | Roteiros manuais em Markdown | CT-05 a CT-20 | à mão, preenchendo o resultado obtido |
| `selenium-ide/AgroCoffee.side` | Selenium IDE (extensão do navegador) | login, pedido, conclusão (CT-07) e encomenda (CT-12) | abrir o arquivo no Selenium IDE e clicar em Run all |
| `jmeter/ct18_catalogo.jmx` | Apache JMeter | CT-18, tempo do catálogo | abrir no JMeter e executar |
| `fluxo-completo.test.js` e `areas/` | Selenium WebDriver (Node.js) | fluxos de cada perfil | `npm test`, `npm run fluxo`, `npm run areas` |

A gestão dos casos (um card por caso, com tipo e prioridade, e uma issue para cada falha) fica no GitHub Issues e no GitHub Projects do repositório.

## Endereço do sistema

Os testes usam o endereço do manual de instalação: **http://localhost/AgroCoffee/**
(pasta C:\xampp\htdocs\AgroCoffee). Se o sistema estiver em outra pasta, troque o endereço:

1. Selenium WebDriver: antes de rodar, no PowerShell, `$env:BASE_URL="http://localhost/SiteEmHtmlOrCss/AgroCoffee-TCD/"` (com a barra no fim).
2. Selenium IDE: no campo de URL do projeto, no topo da janela.
3. JMeter: na variável BASE do plano de teste (por exemplo `/SiteEmHtmlOrCss/AgroCoffee-TCD`).

## Antes de rodar

1. XAMPP com **Apache e MySQL ligados**.
2. Banco importado de novo a partir do `banco/agrocoffee.sql` quando o roteiro pedir.
3. Na primeira vez, dentro desta pasta:

```powershell
cd C:\xampp\htdocs\SiteEmHtmlOrCss\AgroCoffee-TCD\testes
npm install
npm run unit:instalar
```

O `npm install` baixa o Selenium WebDriver, e o `npm run unit:instalar` baixa o `phpunit.phar` (PHPUnit 12). Os dois ficam fora do git.

## Comandos

```powershell
npm run unit       # testes unitários (PHPUnit), não precisam do banco
npm run areas      # testes de interface por área
npm run fluxo      # fluxo completo: cliente, vendedor e financeiro
npm test           # todos os testes de interface
```

Opções dos testes de interface: `$env:HEADLESS=1` roda sem abrir o Chrome e `$env:DEVAGAR=800` faz uma pausa entre os passos, para apresentar.

## O que grava no banco

1. Testes unitários: nada.
2. `areas/`:
    1. produtos (com as entradas e saídas de estoque), clientes e fornecedores criam um registro de teste e o excluem no fim;
    2. usuários e cadastro (Cadastre-se) criam um login de teste e o deixam **desativado** no fim, porque usuário não tem exclusão;
    3. pedidos registra um pedido de balcão e o **cancela** no fim (ele fica no banco como Cancelado, sem mexer no estoque);
    4. as outras áreas só leem e validam.
3. `fluxo-completo.test.js` e o Selenium IDE: gravam pedidos, a conclusão e as contas a receber. Para voltar aos dados de exemplo, importe de novo o `banco/agrocoffee.sql`.

O fluxo completo salva prints de cada passo em `testes/prints/`.
