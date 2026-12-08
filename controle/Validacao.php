<?php
/* ==========================================================================
 *  Validacao.php
 *  Camada: CONTROLE
 *
 *  Funções de validação usadas em mais de um controle.
 * ========================================================================== */

// Confere se o documento combina com o tipo de pessoa:
//   Física   -> CPF com 11 números
//   Jurídica -> CNPJ com 14 números
// Pontos, traços e barras são ignorados. O documento é obrigatório (RF01):
// quem chama confere antes se ele veio vazio.
function documentoValido($tipo, $documento) {
    if ($documento == "") {
        return true;
    }
    $numeros = preg_replace("/[^0-9]/", "", $documento);

    if ($tipo == "Física") {
        return strlen($numeros) == 11;
    }
    if ($tipo == "Jurídica") {
        return strlen($numeros) == 14;
    }
    return false;
}

// Mensagem de erro para quando documentoValido() devolve false
function erroDocumento($tipo) {
    if ($tipo == "Jurídica") {
        return "CNPJ inválido: pessoa jurídica precisa de um CNPJ com 14 números.";
    }
    return "CPF inválido: pessoa física precisa de um CPF com 11 números.";
}

// Deixa o CPF/CNPJ sempre no formato guardado no banco, para a busca de
// documento repetido funcionar mesmo se a pessoa digitar só os números:
//   11 números -> 000.000.000-00      14 números -> 00.000.000/0000-00
// Com outra quantidade devolve como veio (documentoValido() recusa depois).
function formatarDocumento($documento) {
    $n = preg_replace("/[^0-9]/", "", $documento);
    if (strlen($n) == 11) {
        return preg_replace("/(\d{3})(\d{3})(\d{3})(\d{2})/", "$1.$2.$3-$4", $n);
    }
    if (strlen($n) == 14) {
        return preg_replace("/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/", "$1.$2.$3/$4-$5", $n);
    }
    return $documento;
}

// Telefone no formato (34) 3851-2200 (fixo) ou (34) 99999-0000 (celular).
// Com outra quantidade de números devolve como veio.
function formatarTelefone($telefone) {
    $n = preg_replace("/[^0-9]/", "", $telefone);
    if (strlen($n) == 10) {
        return preg_replace("/(\d{2})(\d{4})(\d{4})/", "($1) $2-$3", $n);
    }
    if (strlen($n) == 11) {
        return preg_replace("/(\d{2})(\d{5})(\d{4})/", "($1) $2-$3", $n);
    }
    return $telefone;
}
