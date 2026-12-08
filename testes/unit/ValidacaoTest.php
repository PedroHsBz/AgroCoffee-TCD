<?php
/* ==========================================================================
 *  ValidacaoTest.php
 *
 *  ID: CT-04
 *  Nome: Validação de CPF e CNPJ
 *  Tipo: Unitário        Prioridade: Média       Requisito: RF01
 *  Autor: Pedro Henrique da Silva Bazilio
 *
 *  Pré-condições: nenhuma (função pura, sem banco).
 *  Passos: chamar documentoValido com documentos certos e errados.
 *  Resultado esperado: documento inválido ou com dígitos a mais é recusado.
 * ========================================================================== */

use PHPUnit\Framework\TestCase;

require_once __DIR__ . "/../../controle/Validacao.php";

final class ValidacaoTest extends TestCase {

    public function testCpfComOnzeNumerosEhAceito() {
        $this->assertTrue(documentoValido("Física", "529.982.247-25"));
        $this->assertTrue(documentoValido("Física", "52998224725"));
    }

    public function testCpfComNumerosAMaisOuAMenosEhRecusado() {
        $this->assertFalse(documentoValido("Física", "529.982.247-255"));
        $this->assertFalse(documentoValido("Física", "529.982.247-2"));
    }

    public function testCnpjComQuatorzeNumerosEhAceito() {
        $this->assertTrue(documentoValido("Jurídica", "45.997.418/0001-53"));
    }

    public function testCnpjComNumerosAMaisEhRecusado() {
        $this->assertFalse(documentoValido("Jurídica", "45.997.418/0001-530"));
    }

    public function testDocumentoDoTipoErradoEhRecusado() {
        $this->assertFalse(documentoValido("Jurídica", "529.982.247-25"));   // CPF numa pessoa jurídica
        $this->assertFalse(documentoValido("Física", "45.997.418/0001-53")); // CNPJ numa pessoa física
    }

    public function testDocumentoSoComNumerosFicaNoFormatoDoBanco() {
        $this->assertSame("529.982.247-25", formatarDocumento("52998224725"));
        $this->assertSame("45.997.418/0001-53", formatarDocumento("45997418000153"));
        $this->assertSame("529.982.247-25", formatarDocumento("529.982.247-25"));   // já formatado: igual
        $this->assertSame("123.456.789", formatarDocumento("123.456.789"));         // incompleto: como veio
    }

    public function testTelefoneFixoECelularSaoFormatados() {
        $this->assertSame("(34) 3851-2200", formatarTelefone("3438512200"));
        $this->assertSame("(34) 99999-0000", formatarTelefone("34 99999 0000"));
        $this->assertSame("9999", formatarTelefone("9999"));                        // incompleto: como veio
    }
}
