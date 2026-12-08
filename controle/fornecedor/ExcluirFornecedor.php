<?php
/* ==========================================================================
 *  ExcluirFornecedor.php
 *  Camada: CONTROLE
 *
 *  Exclusão em 2 passos, igual à do cliente:
 *    1. fornecedor.php?fun=excluir&id=3           -> pede confirmação
 *    2. fornecedor.php?fun=excluir&id=3  (POST, botão "confirmar") -> exclui e volta para a lista
 *  Fornecedor com orçamento não pode ser excluído (fica como inativo).
 * ========================================================================== */

require_once __DIR__ . "/../../modelo/reposicao/FornecedorDAO.php";

class ExcluirFornecedor {

    public function __construct() {

        if (!exigirAcesso(array("vendedor", "financeiro", "gerente"))) return;

        $dao        = new FornecedorDAO();
        $fornecedor = $dao->exibir(idDaUrl());
        $busca      = "";

        if ($fornecedor === null) {
            $erro  = "Fornecedor não encontrado.";
            $lista = $dao->listar(false);
            require __DIR__ . "/../../visao/fornecedor/lista.php";
            return;
        }

        // Passo 2 — confirmado: exclui e mostra a lista
        if (enviado("confirmar")) {
            $erro = $dao->excluir($fornecedor);
            if ($erro === null) {
                $status = "Fornecedor " . $fornecedor->getNome() . " excluído.";
            }
            $lista = $dao->listar(false);
            require __DIR__ . "/../../visao/fornecedor/lista.php";
            return;
        }

        // Passo 1 — pede confirmação
        require __DIR__ . "/../../visao/fornecedor/confirmaExclusao.php";
    }
}
