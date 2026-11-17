<?php
/* ==========================================================================
 *  Requisicao.php
 *  Camada: CONTROLE
 *
 *  Funções para ler o que veio da tela (URL e formulário) sempre do mesmo
 *  jeito, sem avisos do PHP quando um campo não veio.
 *  Carregado junto com o Acesso.php, então todo controlador pode usar.
 * ========================================================================== */

// id que veio na URL (?id=3) como número; 0 se não veio.
function idDaUrl() {
    return isset($_GET["id"]) ? (int) $_GET["id"] : 0;
}

// Valor de um campo do formulário (POST) sem espaços nas pontas; "" se não veio.
function campo($nome) {
    return isset($_POST[$nome]) ? trim($_POST[$nome]) : "";
}

// Para as telas: o mesmo campo() já protegido com htmlspecialchars, para
// repreencher o formulário quando o envio volta com erro.
// Exemplo na tela: value="..." com echo valorCampo("valor")
function valorCampo($nome) {
    return htmlspecialchars(campo($nome));
}

// Valor de um parâmetro da URL (GET), como busca e filtros; "" se não veio.
function parametro($nome) {
    return isset($_GET[$nome]) ? trim($_GET[$nome]) : "";
}

// true se o formulário foi enviado pelo botão com este name.
function enviado($botao = "enviar") {
    return isset($_POST[$botao]);
}

// Mostra a mensagem padrão quando o registro pedido não existe.
// Exemplo: naoEncontrado("Pedido")  ->  "Pedido não encontrado."
function naoEncontrado($oQue) {
    echo "<main class='conteudo'><p class='erro'>" . htmlspecialchars($oQue) . " não encontrado.</p></main>";
}
