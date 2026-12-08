// Área: "Cadastre-se" do site (visitante) e máscaras de CPF/CNPJ e telefone.
// Cria um cliente com login. Usuário não tem exclusão: no fim o gerente desativa o login de teste.
const { describe, it, before, after } = require("node:test");
const {
    By, assert, abrirNavegador, ir, entrar, entrarComo, sair, preencher, enviar, clicar, mensagem, erro,
} = require("../apoio");

const AGORA = String(Date.now());
const NOME = "Cliente Cadastro Selenium " + AGORA;
const EMAIL = "cadastro" + AGORA + "@agrocoffee.test";
const CPF = AGORA.slice(-11);   // 11 números, diferente a cada execução
const SENHA_TESTE = "teste123";

async function valor(d, nome) {
    return d.findElement(By.name(nome)).getAttribute("value");
}

describe("Cadastro pelo site", () => {
    let d;
    before(async () => { d = await abrirNavegador(); });
    after(async () => { await d.quit(); });

    it("máscara formata CPF, CNPJ e telefone enquanto digita", async () => {
        await ir(d, "usuario.php?fun=cadastrar");
        await preencher(d, { tipo: "Física", cpf_cnpj: "52998224725", telefone: "34999990000" });
        assert.equal(await valor(d, "cpf_cnpj"), "529.982.247-25");
        assert.equal(await valor(d, "telefone"), "(34) 99999-0000");

        await preencher(d, { tipo: "Jurídica", cpf_cnpj: "45997418000153", telefone: "3438512200" });
        assert.equal(await valor(d, "cpf_cnpj"), "45.997.418/0001-53");
        assert.equal(await valor(d, "telefone"), "(34) 3851-2200");
    });

    it("não cadastra com e-mail que já existe", async () => {
        await ir(d, "usuario.php?fun=cadastrar");
        await preencher(d, { tipo: "Física", nome: NOME, cpf_cnpj: CPF, email: "vendedor@agrocoffee.test", telefone: "34999990000", senha: SENHA_TESTE });
        await enviar(d);
        assert.equal(await erro(d), "Este e-mail já está cadastrado.");
    });

    it("visitante cria a conta e consegue entrar", async () => {
        await ir(d, "usuario.php?fun=cadastrar");
        await preencher(d, { tipo: "Física", nome: NOME, cpf_cnpj: CPF, email: EMAIL, telefone: "34999990000", senha: SENHA_TESTE });
        await enviar(d);
        assert.equal(await mensagem(d), "Cadastro feito com sucesso! Agora é só entrar.");

        await entrarComo(d, EMAIL, SENHA_TESTE);
        await ir(d, "pedido.php?fun=meus");
        assert.match(await d.findElement(By.css("h2")).getText(), /Meus pedidos/);
    });

    it("o mesmo CPF não cria uma segunda conta", async () => {
        await sair(d);
        await ir(d, "usuario.php?fun=cadastrar");
        await preencher(d, { tipo: "Física", nome: NOME, cpf_cnpj: CPF, email: "outro" + EMAIL, telefone: "34999990000", senha: SENHA_TESTE });
        await enviar(d);
        assert.equal(await erro(d), "Este CPF/CNPJ já tem uma conta. Use a opção Entrar.");
    });

    it("limpeza: o gerente desativa o login de teste", async () => {
        await entrar(d, "gerente");
        await ir(d, "usuario.php?fun=listar");
        await clicar(d, By.xpath("//tr[td[contains(., '" + EMAIL + "')]]//button[normalize-space()='Desativar']"));
        assert.equal(await mensagem(d), "Usuário desativado.");
    });
});
