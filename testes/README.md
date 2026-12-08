# Testes do AgroCoffee

Os testes seguem o plano do TCD (casos CT-01 a CT-20) e ficam todos nesta pasta.

| Pasta ou arquivo | Ferramenta | Casos | Como roda |
|---|---|---|---|
| `unit/` | PHPUnit | CT-01 a CT-04 (juros, parcelas, vencimentos, CPF e CNPJ) | `npm run unit` |
| `roteiros/` | Roteiros manuais em Markdown | CT-05 a CT-20 | à mão, preenchendo o resultado obtido |
| `selenium-ide/AgroCoffee.side` | Selenium IDE (extensão do navegador) | login, pedido, conclusão (CT-07) e encomenda (CT-12) | abrir o arquivo no Selenium IDE e clicar em Run all |
| `jmeter/ct18_catalogo.jmx` | Apache JMeter | CT-18, tempo do catálogo | abrir no JMeter e executar (passo a passo abaixo) |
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

## Teste de desempenho com JMeter (CT-18)

O plano `jmeter/ct18_catalogo.jmx` simula 10 usuários ao mesmo tempo, cada um abrindo 50 vezes o catálogo e o detalhe do produto (1000 acessos). Ele confere se cada resposta chega em até 2 segundos (RNF02) e se a página não mostra erro do PHP. O teste só lê páginas, então não grava nada no banco.

### Instalar e abrir o JMeter

1. Instale o Java (17 ou mais novo) e baixe o Apache JMeter 5.6.3 em https://jmeter.apache.org/download_jmeter.cgi (arquivo .zip). Descompacte em `C:\`, o que cria a pasta `C:\apache-jmeter-5.6.3`.
2. Para o JMeter achar o Java, crie o arquivo `C:\apache-jmeter-5.6.3\bin\setenv.bat` com uma linha só, apontando para a pasta do seu Java (troque pelo seu caminho):

```
set JAVA_HOME=C:\Users\pedro\.jdks\openjdk-25.0.2
```

3. Abra o JMeter com dois cliques em `C:\apache-jmeter-5.6.3\bin\jmeter.bat`. Abre uma janela preta de console e, alguns segundos depois, a janela do JMeter. Não feche a janela preta, senão o JMeter fecha junto.

Sem o `setenv.bat`, dá para abrir pelo PowerShell, informando o Java antes:

```powershell
$env:JAVA_HOME = "C:\Users\pedro\.jdks\openjdk-25.0.2"
$env:Path = "$env:JAVA_HOME\bin;$env:Path"
C:\apache-jmeter-5.6.3\bin\jmeter.bat
```

### Rodar o CT-18 pela janela do JMeter

1. Ligue o Apache e o MySQL no XAMPP e importe de novo o `banco/agrocoffee.sql`.
2. No JMeter, vá em **File > Open** e escolha `C:\xampp\htdocs\SiteEmHtmlOrCss\AgroCoffee-TCD\testes\jmeter\ct18_catalogo.jmx`.
3. Confira o endereço: clique em **CT-18 Tempo da consulta de estoque** e veja a variável **BASE**. O padrão é `/SiteEmHtmlOrCss/AgroCoffee-TCD`; se o sistema estiver em `C:\xampp\htdocs\AgroCoffee`, troque para `/AgroCoffee` (sem barra no fim).
4. Clique no botão verde **Start** (ou Ctrl+R) e espere terminar, uns 6 segundos. O ícone no canto superior direito para de girar quando acaba.
5. Clique em **Summary Report**, na árvore da esquerda, e confira:
    1. **# Samples**: 500 no Catálogo, 500 no Detalhe do produto e 1000 no total;
    2. **Average**: tempo médio em milissegundos, que precisa ficar abaixo de 2000;
    3. **Error %**: precisa ficar em 0,00%.
6. Para rodar de novo, limpe os resultados em **Run > Clear All** (Ctrl+E) e clique em Start.

### Rodar o CT-18 sem abrir a janela

Com os caminhos completos, o comando funciona de qualquer pasta. Primeiro apague o resultado anterior, porque o JMeter não grava por cima:

```powershell
Remove-Item -Recurse -Force C:\xampp\htdocs\SiteEmHtmlOrCss\AgroCoffee-TCD\testes\jmeter\relatorio, C:\xampp\htdocs\SiteEmHtmlOrCss\AgroCoffee-TCD\testes\jmeter\resultado.jtl -ErrorAction SilentlyContinue
C:\apache-jmeter-5.6.3\bin\jmeter.bat -n -t C:\xampp\htdocs\SiteEmHtmlOrCss\AgroCoffee-TCD\testes\jmeter\ct18_catalogo.jmx -l C:\xampp\htdocs\SiteEmHtmlOrCss\AgroCoffee-TCD\testes\jmeter\resultado.jtl -e -o C:\xampp\htdocs\SiteEmHtmlOrCss\AgroCoffee-TCD\testes\jmeter\relatorio
```

No fim aparece a linha `summary = 1000 ... Avg: ... Err: 0 (0.00%)`. O relatório completo, com gráficos, fica em `testes\jmeter\relatorio\index.html`. Os avisos `WARN StatusConsoleListener` são normais.

Resultado obtido em 06/12/2026 (JMeter 5.6.3): média de 12 ms e 0% de erro. Os detalhes estão no roteiro `roteiros/ct18_tempo_da_consulta_de_estoque.md`.

## O que grava no banco

1. Testes unitários: nada.
2. `areas/`:
    1. produtos (com as entradas e saídas de estoque), clientes e fornecedores criam um registro de teste e o excluem no fim;
    2. usuários e cadastro (Cadastre-se) criam um login de teste e o deixam **desativado** no fim, porque usuário não tem exclusão;
    3. pedidos registra um pedido de balcão e o **cancela** no fim (ele fica no banco como Cancelado, sem mexer no estoque);
    4. as outras áreas só leem e validam.
3. `fluxo-completo.test.js` e o Selenium IDE: gravam pedidos, a conclusão e as contas a receber. Para voltar aos dados de exemplo, importe de novo o `banco/agrocoffee.sql`.

O fluxo completo salva prints de cada passo em `testes/prints/`.
