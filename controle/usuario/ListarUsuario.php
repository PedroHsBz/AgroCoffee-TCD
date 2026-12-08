<?php
/* ==========================================================================
 *  ListarUsuario.php
 *  Camada: CONTROLE
 *
 *  Lista de usuários (somente gerente), com busca:
 *    usuario.php?fun=listar&busca=maria
 * ========================================================================== */

require_once __DIR__ . "/../../modelo/usuarios/UsuarioDAO.php";

class ListarUsuario {

    public function __construct() {

        if (!exigirAcesso(array("gerente"))) return;

        $dao   = new UsuarioDAO();
        $busca = parametro("busca");
        $campo = parametro("campo");   // "Buscar em" (vazio = todos os campos)
        $lista = $dao->listar($busca, $campo);
        require __DIR__ . "/../../visao/usuario/lista.php";
    }
}
