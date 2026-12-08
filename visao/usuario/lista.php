<?php
/* ============================================================
    lista.php
    Camada: VISÃO -> Usuário
    Espera do CONTROLE: $lista (array de Usuario) e $busca
   ============================================================ */
?>
<main class="conteudo">
    <h2>Usuários</h2>
    <?php require __DIR__ . "/../layout/mensagem.php"; ?>

    <!-- Botão à esquerda e a chamada para Clientes à direita -->
    <div class="linhaTopo">
        <a class="botao" href="usuario.php?fun=salvar">+ Novo funcionário</a>
        <div class="chamada">
            <p>Contas de cliente são criadas pelo próprio cliente no site.<br>Cliente do balcão é cadastrado em Clientes.</p>
            <a class="botaoContorno" href="cliente.php?fun=listar">Ir para Clientes</a>
        </div>
    </div>

    <form class="busca" method="get" action="usuario.php">
        <input type="hidden" name="fun" value="listar">
        <?php $camposBusca = UsuarioDAO::camposBusca();

        require __DIR__ . "/../layout/campoBusca.php"; ?>

        <input type="text" name="busca" value="<?php echo texto($busca); ?>" placeholder="Digite o que procura">

        <button class="botao" type="submit">Buscar</button>

        <?php if ($busca != ""): ?>
            <a class="botao" href="usuario.php?fun=listar">Limpar</a>
        <?php endif; ?>
    </form>

    <?php if (count($lista) == 0): ?>
        <p>Nenhum usuário encontrado.</p>
    <?php endif; ?>

    <table class="tabela">
        <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Perfil</th>
            <th>Situação</th>
            <th></th>
        </tr>
        <?php foreach ($lista as $u): ?>
            <tr>
                <td><?php echo texto($u->getNome()); ?></td>
                <td><?php echo texto($u->getEmail()); ?></td>
                <td><?php echo $u->getPerfil(); ?></td>
                <td>
                    <?php if ($u->getAtivo() == 1): ?>
                        <span class="status verde">Ativo</span>
                    <?php else: ?>
                        <span class="status vermelho">Desativado</span>
                    <?php endif; ?>
                </td>
                <td>
                    <a href="usuario.php?fun=salvar&id=<?php echo $u->getId(); ?>">Alterar</a>
                    <!-- Ativar/desativar só por formulário (POST), nunca por link -->
                    <?php if ($u->getAtivo() == 1): ?>
                        <form class="formAcao" method="post" action="usuario.php?fun=ativar&id=<?php echo $u->getId(); ?>&ativo=0">
                            <button class="acaoLink acaoPerigo" type="submit" name="confirmar">Desativar</button>
                        </form>
                    <?php else: ?>
                        <form class="formAcao" method="post" action="usuario.php?fun=ativar&id=<?php echo $u->getId(); ?>&ativo=1">
                            <button class="acaoLink" type="submit" name="confirmar">Ativar</button>
                        </form>
                    <?php endif; ?>
                </td>
            </tr>
        <?php endforeach; ?>
    </table>
</main>