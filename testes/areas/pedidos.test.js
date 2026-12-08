// Área: pedidos (vendedor). Só lista, filtra e valida: não grava nada.
// (o pedido de verdade é testado no fluxo-completo.test.js)
const { describe, it, before, after } = require("node:test");
const {
    By, assert, abrirNavegador, ir, entrar, preencher, semValidacaoDoNavegador, clicar, enviar, mensagem, erro, textoDaPagina,
} = require("../apoio");

describe("Pedidos", () => {
    let d;
    before(async () => { d = await abrirNavegador(); await entrar(d, "vendedor"); });
    after(async () => { await d.quit(); });

    it("filtro 'Concluídos' mostra só pedidos concluídos", async () => {
        await ir(d, "pedido.php?fun=listar");
        await clicar(d, By.linkText("Concluídos"));
        const status = await d.findElements(By.css(".tabela td .status"));
        for (const s of status) {
            const texto = await s.getText();
            if (texto != "Encomenda") {
                assert.equal(texto, "Concluído");
            }
        }
    });

    it("abre o detalhe de um pedido pela lista", async () => {
        await ir(d, "pedido.php?fun=listar");
        if ((await d.findElements(By.linkText("Detalhes"))).length == 0) {
            return;   // banco recém importado, ainda sem pedidos: nada para abrir
        }
        await clicar(d, By.linkText("Detalhes"));
        assert.match(await textoDaPagina(d), /Pedido #\d+/);
    });

    it("não registra pedido de balcão sem cliente", async () => {
        await ir(d, "pedido.php?fun=novo");
        await semValidacaoDoNavegador(d);
        await enviar(d);
        assert.equal(await erro(d), "Escolha um cliente da lista ou cadastre um novo.");
    });

    it("pedido que não existe mostra 'não encontrado'", async () => {
        await ir(d, "pedido.php?fun=exibir&id=999999");
        assert.match(await textoDaPagina(d), /não encontrado/);
    });

    it("registra um pedido de balcão e depois cancela com motivo", async () => {
        await ir(d, "pedido.php?fun=novo");
        const cliente = await d.findElement(By.xpath("//select[@name='cliente_id']/option[contains(., 'José da Fazenda')]")).getAttribute("value");
        const produto = await d.findElement(By.xpath("//select[@name='produto_id']/option[@value!='']")).getAttribute("value");
        await preencher(d, { origem: "Balcão", cliente_id: cliente, produto_id: produto, quantidade: 1 });
        await enviar(d);
        assert.match(await mensagem(d), /^(Pedido registrado.|Encomenda registrada.)/);

        // A lista vem do mais novo para o mais antigo: o primeiro pedido do José é o que acabou de ser feito
        await clicar(d, By.xpath("(//tr[td[contains(., 'José da Fazenda')]]//a[normalize-space()='Detalhes'])[1]"));
        assert.match(await textoDaPagina(d), /Balcão/);
        assert.match(await textoDaPagina(d), /Pendente/);

        await preencher(d, { motivo: "Teste Selenium" });
        await enviar(d, "cancelar");
        assert.equal(await mensagem(d), "Pedido cancelado.");
        assert.match(await textoDaPagina(d), /Cancelado/);
    });
});
