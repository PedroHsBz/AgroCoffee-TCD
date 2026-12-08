// Área: usuários (gerente). Cadastra um funcionário de teste, altera o perfil, desativa e ativa.
// Usuário não tem exclusão: no fim o funcionário de teste fica desativado no banco.
const { describe, it, before, after } = require("node:test");
const {
    By, assert, abrirNavegador, ir, entrar, entrarComo, sair, preencher, enviar, clicar, mensagem, erro,
    linkNaLinha, textoDaPagina,
} = require("../apoio");

const NOME = "Funcionário Selenium " + Date.now();
const EMAIL = "selenium" + Date.now() + "@agrocoffee.test";
const SENHA_TESTE = "teste123";

// Botão Ativar/Desativar da linha do funcionário de teste
function botaoNaLinha(rotulo) {
    return By.xpath("//tr[td[contains(., '" + EMAIL + "')]]//button[normalize-space()='" + rotulo + "']");
}

describe("Usuários", () => {
    let d;
    before(async () => { d = await abrirNavegador(); await entrar(d, "gerente"); });
    after(async () => { await d.quit(); });

    it("lista os usuários com a situação de cada um", async () => {
        await ir(d, "usuario.php?fun=listar");
        const status = await d.findElements(By.css(".tabela .status"));
        assert.ok(status.length > 0);
    });

    it("não cadastra funcionário com senha curta", async () => {
        await ir(d, "usuario.php?fun=salvar");
        await preencher(d, { nome: "Teste Selenium", email: "selenium" + Date.now() + "@agrocoffee.test", perfil: "vendedor", senha: "123" });
        await enviar(d);
        assert.equal(await erro(d), "A senha precisa ter pelo menos 6 caracteres.");
    });

    it("gerente não consegue desativar a si mesmo", async () => {
        await ir(d, "usuario.php?fun=listar");
        await clicar(d, By.xpath("//tr[td[contains(., 'gerente@agrocoffee.test')]]//button[normalize-space()='Desativar']"));
        assert.equal(await erro(d), "Você não pode desativar o seu próprio usuário.");
    });

    it("abrir 'ativar' por link não muda nada (só com o botão)", async () => {
        await ir(d, "usuario.php?fun=ativar&id=2&ativo=0");
        assert.equal(await erro(d), "");
        assert.equal((await d.findElements(By.css(".mensagem"))).length, 0);
    });

    it("cadastra um funcionário vendedor", async () => {
        await ir(d, "usuario.php?fun=salvar");
        await preencher(d, { nome: NOME, email: EMAIL, perfil: "vendedor", senha: SENHA_TESTE });
        await enviar(d);
        assert.equal(await mensagem(d), "Usuário " + NOME + " cadastrado.");
    });

    it("busca acha o funcionário pelo e-mail e some com os outros", async () => {
        await ir(d, "usuario.php?fun=listar&campo=email&busca=" + encodeURIComponent(EMAIL));
        const linhas = await d.findElements(By.xpath("//table//tr[td]"));
        assert.equal(linhas.length, 1);
        assert.match(await linhas[0].getText(), new RegExp(NOME));

        await ir(d, "usuario.php?fun=listar&busca=nao-existe-" + Date.now());
        assert.match(await textoDaPagina(d), /Nenhum usuário encontrado/);
    });

    it("altera o perfil do funcionário para financeiro", async () => {
        await ir(d, "usuario.php?fun=listar");
        await clicar(d, linkNaLinha(EMAIL, "Alterar"));
        await preencher(d, { perfil: "financeiro" });
        await enviar(d);
        assert.equal(await mensagem(d), "Usuário " + NOME + " alterado.");
        const linha = await d.findElement(By.xpath("//tr[td[contains(., '" + EMAIL + "')]]")).getText();
        assert.match(linha, /financeiro/);
    });

    it("funcionário desativado não consegue entrar", async () => {
        await ir(d, "usuario.php?fun=listar");
        await clicar(d, botaoNaLinha("Desativar"));
        assert.equal(await mensagem(d), "Usuário desativado.");

        await sair(d);
        await ir(d, "usuario.php?fun=logar");
        await preencher(d, { email: EMAIL, senha: SENHA_TESTE });
        await enviar(d);
        assert.equal(await erro(d), "E-mail ou senha incorretos.");
    });

    it("ativado de novo, entra e vê as telas do perfil novo (financeiro)", async () => {
        await entrar(d, "gerente");
        await ir(d, "usuario.php?fun=listar");
        await clicar(d, botaoNaLinha("Ativar"));
        assert.equal(await mensagem(d), "Usuário ativado.");

        await sair(d);
        await entrarComo(d, EMAIL, SENHA_TESTE);
        await ir(d, "conta.php?fun=listar");
        assert.doesNotMatch(await textoDaPagina(d), /Acesso negado/);
    });

    it("limpeza: o gerente desativa o funcionário de teste", async () => {
        await sair(d);
        await entrar(d, "gerente");
        await ir(d, "usuario.php?fun=listar");
        await clicar(d, botaoNaLinha("Desativar"));
        assert.equal(await mensagem(d), "Usuário desativado.");
    });
});
