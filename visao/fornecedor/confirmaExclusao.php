<?php
/* ============================================================
    confirmaExclusao.php
    Camada: VISÃO -> Fornecedor
    Espera do CONTROLE: $fornecedor (Fornecedor)
   ============================================================ */
?>
<main class="conteudo container">
    <h2>Excluir fornecedor</h2>
    <p>Tem certeza que deseja excluir <strong><?php echo texto($fornecedor->getNome()); ?></strong>?</p>
    <!-- Excluir só por formulário (POST): um link não consegue apagar nada -->
    <form method="post" action="fornecedor.php?fun=excluir&id=<?php echo $fornecedor->getId(); ?>">
        <button class="botao botaoPerigo" type="submit" name="confirmar">Sim, excluir</button>
        <a class="botao botaoSecundario" href="fornecedor.php?fun=listar">Não, voltar</a>
    </form>
</main>