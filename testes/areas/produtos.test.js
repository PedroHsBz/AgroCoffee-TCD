// Área: cadastro e estoque de produtos (vendedor). Cria um produto de teste, movimenta o estoque
// dele e o exclui no fim (a exclusão apaga junto as movimentações).
const path = require("node:path");
const { describe, it, before, after } = require("node:test");
const {
    By, assert, abrirNavegador, ir, entrar, preencher, semValidacaoDoNavegador, clicar, enviar,
    mensagem, erro, linkNaLinha,
} = require("../apoio");

const MODELO = "Selenium " + Date.now();
const FOTO = path.resolve(__dirname, "../../assets/img/card1.jpg");
const MOTIVO = "Inventário Selenium " + Date.now();

async function quantidadeAtual(d) {
    // textContent e não getText: o conteúdo entra com animação e o getText ignora o que ainda está invisível
    const texto = await d.findElement(By.xpath("//p[contains(., 'Quantidade atual')]")).getAttribute("textContent");
    const achou = texto.match(/Quantidade atual: (\d+)/);
    assert.ok(achou, "a tela de estoque não mostrou a quantidade atual");
    return Number(achou[1]);
}

async function abrirEstoque(d) {
    await ir(d, "produto.php?fun=gerenciar&busca=" + encodeURIComponent(MODELO));
    await clicar(d, linkNaLinha(MODELO, "Estoque"));
}

describe("Produtos", () => {
    let d;
    before(async () => { d = await abrirNavegador(); await entrar(d, "vendedor"); });
    after(async () => { await d.quit(); });

    it("não salva sem marca e modelo", async () => {
        await ir(d, "produto.php?fun=salvar");
        await semValidacaoDoNavegador(d);
        await enviar(d);
        assert.equal(await erro(d), "Informe a marca e o modelo.");
    });

    it("não salva com preço zero", async () => {
        await ir(d, "produto.php?fun=salvar");
        await semValidacaoDoNavegador(d);
        await preencher(d, { marca: "Teste", modelo: MODELO, preco: 0 });
        await enviar(d);
        assert.equal(await erro(d), "Informe um preço maior que zero.");
    });

    it("cadastra um produto com foto", async () => {
        await ir(d, "produto.php?fun=salvar");
        await preencher(d, { marca: "Teste", modelo: MODELO, preco: 1000, imagem: FOTO });
        await enviar(d);
        assert.match(await mensagem(d), new RegExp(MODELO + " cadastrado"));
    });

    it("altera o preço do produto", async () => {
        await ir(d, "produto.php?fun=gerenciar&busca=" + encodeURIComponent(MODELO));
        await clicar(d, linkNaLinha(MODELO, "Alterar"));
        await preencher(d, { preco: 1500 });
        await enviar(d);
        assert.match(await mensagem(d), /alterado/);
    });

    it("registra uma entrada manual e a quantidade sobe", async () => {
        await abrirEstoque(d);
        const antes = await quantidadeAtual(d);
        await preencher(d, { tipo: "Entrada", quantidade: 3, motivo: MOTIVO });
        await enviar(d);
        assert.equal(await mensagem(d), "Estoque atualizado.");
        assert.equal(await quantidadeAtual(d), antes + 3);
    });

    it("registra uma saída manual e a quantidade desce", async () => {
        await abrirEstoque(d);
        const antes = await quantidadeAtual(d);
        await preencher(d, { tipo: "Saída", quantidade: 1, motivo: MOTIVO });
        await enviar(d);
        assert.equal(await mensagem(d), "Estoque atualizado.");
        assert.equal(await quantidadeAtual(d), antes - 1);
    });

    it("não deixa sair mais do que tem no estoque", async () => {
        await abrirEstoque(d);
        const antes = await quantidadeAtual(d);
        await preencher(d, { tipo: "Saída", quantidade: antes + 1, motivo: MOTIVO });
        await enviar(d);
        assert.equal(await erro(d), "Estoque insuficiente para essa saída.");
        assert.equal(await quantidadeAtual(d), antes);
    });

    it("não registra movimentação sem motivo", async () => {
        await abrirEstoque(d);
        await semValidacaoDoNavegador(d);
        await preencher(d, { tipo: "Entrada", quantidade: 1, motivo: "" });
        await enviar(d);
        assert.equal(await erro(d), "Informe o motivo.");
    });

    it("histórico de estoque mostra as duas movimentações do produto", async () => {
        await ir(d, "produto.php?fun=historico");
        const linhas = await d.findElements(By.xpath("//tr[td[contains(., '" + MODELO + "')] and td[contains(., '" + MOTIVO + "')]]"));
        assert.equal(linhas.length, 2);
    });

    it("exclui o produto de teste (confirmando no botão)", async () => {
        await ir(d, "produto.php?fun=gerenciar&busca=" + encodeURIComponent(MODELO));
        await clicar(d, linkNaLinha(MODELO, "Excluir"));
        await clicar(d, By.css('button[name="confirmar"]'));
        assert.match(await mensagem(d), /excluído/);
    });
});
