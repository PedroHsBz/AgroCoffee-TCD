// Área: fornecedores (vendedor). Cria um fornecedor de teste e o exclui no fim.
const { describe, it, before, after } = require("node:test");
const {
    By, assert, abrirNavegador, ir, entrar, preencher, semValidacaoDoNavegador, clicar, enviar,
    mensagem, erro, linkNaLinha, textoDaPagina,
} = require("../apoio");

const NOME = "Fornecedor Selenium " + Date.now();

describe("Fornecedores", () => {
    let d;
    before(async () => { d = await abrirNavegador(); await entrar(d, "vendedor"); });
    after(async () => { await d.quit(); });

    it("lista os fornecedores", async () => {
        await ir(d, "fornecedor.php?fun=listar");
        const linhas = await d.findElements(By.css(".tabela tr"));
        assert.ok(linhas.length > 1, "a lista de fornecedores está vazia");
    });

    it("não salva sem nome e telefone", async () => {
        await ir(d, "fornecedor.php?fun=salvar");
        await semValidacaoDoNavegador(d);
        await enviar(d);
        assert.equal(await erro(d), "Informe o nome e o telefone.");
    });

    it("fornecedor que não existe mostra 'não encontrado'", async () => {
        await ir(d, "fornecedor.php?fun=salvar&id=999999");
        assert.match(await textoDaPagina(d), /não encontrado/);
    });

    it("recusa CNPJ com quantidade errada de números", async () => {
        await ir(d, "fornecedor.php?fun=salvar");
        await preencher(d, { nome: NOME, telefone: "(34) 99999-2222", cnpj: "1234567890123" });
        await enviar(d);
        assert.equal(await erro(d), "CNPJ inválido: o CNPJ precisa ter 14 números.");
    });

    it("cadastra um fornecedor (CNPJ digitado só com números sai formatado)", async () => {
        const cnpj = "99" + String(Date.now()).slice(-12);   // 14 números, diferente a cada execução
        await ir(d, "fornecedor.php?fun=salvar");
        await preencher(d, { nome: NOME, telefone: "(34) 99999-2222", cnpj: cnpj });
        await enviar(d);
        assert.equal(await mensagem(d), "Fornecedor " + NOME + " cadastrado.");
        await ir(d, "fornecedor.php?fun=listar&busca=" + encodeURIComponent(NOME));
        assert.match(await textoDaPagina(d), /\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/);
    });

    it("abrir 'excluir' por link não apaga nada (só com o botão)", async () => {
        await ir(d, "fornecedor.php?fun=listar&busca=" + encodeURIComponent(NOME));
        await clicar(d, linkNaLinha(NOME, "Excluir"));
        assert.match(await textoDaPagina(d), /Tem certeza que deseja excluir/);
        await ir(d, "fornecedor.php?fun=listar&busca=" + encodeURIComponent(NOME));
        assert.match(await textoDaPagina(d), new RegExp(NOME));
    });

    it("exclui o fornecedor de teste (confirmando no botão)", async () => {
        await ir(d, "fornecedor.php?fun=listar&busca=" + encodeURIComponent(NOME));
        await clicar(d, linkNaLinha(NOME, "Excluir"));
        await clicar(d, By.css('button[name="confirmar"]'));
        assert.equal(await mensagem(d), "Fornecedor " + NOME + " excluído.");
    });
});
