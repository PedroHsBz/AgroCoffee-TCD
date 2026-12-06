<?php
/* ==========================================================================
 *  ContaTest.php
 *
 *  ID: CT-01
 *  Nome: Juros de conta a receber vencida
 *  Tipo: Unitário        Prioridade: Alta        Requisito: RF21
 *  Autor: Pedro Henrique da Silva Bazilio
 *
 *  Pré-condições: Conta do tipo Receber, valor R$ 1.000,00, vencimento 01/09/2026
 *                 (taxa de Conta::JUROS_AO_MES ao mês, juros simples).
 *  Passos: chamar calcularMesesAtraso e calcularJuros com datas diferentes.
 *  Resultado esperado: cada mês de atraso começado conta inteiro; 44 dias de
 *                      atraso = 2 meses; zero para conta a pagar ou não vencida.
 * ========================================================================== */

use PHPUnit\Framework\TestCase;

require_once __DIR__ . "/../../modelo/financeiro/Conta.php";

final class ContaTest extends TestCase {

    private function conta($tipo, $vencimento) {
        $c = new Conta();
        $c->setTipo($tipo);
        $c->setValor(1000);
        $c->setVencimento($vencimento);
        return $c;
    }

    public function testQuarentaEQuatroDiasDeAtrasoSaoDoisMeses() {
        $c = $this->conta("Receber", "2026-09-01");
        $this->assertSame(2, $c->calcularMesesAtraso("2026-10-15"));
        $this->assertEquals(1000 * Conta::JUROS_AO_MES / 100 * 2, $c->calcularJuros("2026-10-15"));
    }

    public function testUmDiaDeAtrasoJaContaUmMes() {
        $c = $this->conta("Receber", "2026-09-01");
        $this->assertSame(1, $c->calcularMesesAtraso("2026-09-02"));
    }

    public function testNoDiaDoVencimentoNaoTemJuros() {
        $c = $this->conta("Receber", "2026-09-01");
        $this->assertSame(0, $c->calcularMesesAtraso("2026-09-01"));
        $this->assertEquals(0, $c->calcularJuros("2026-09-01"));
    }

    public function testContaAPagarNaoTemJuros() {
        $c = $this->conta("Pagar", "2026-09-01");
        $this->assertEquals(0, $c->calcularJuros("2026-10-15"));
    }

    public function testContaSemVencimentoNaoTemJuros() {
        $c = $this->conta("Receber", null);
        $this->assertEquals(0, $c->calcularJuros("2026-10-15"));
    }
}
