<?php
/* ==========================================================================
 *  ParcelasTest.php
 *
 *  ID: CT-02
 *  Nome: Divisão das parcelas
 *  Tipo: Unitário        Prioridade: Alta        Requisito: RF07
 *  Autor: Pedro Henrique da Silva Bazilio
 *  Pré-condições: nenhuma (cálculo puro, sem banco).
 *  Passos: chamar PedidoDAO::dividirParcelas com valores e números de parcelas.
 *  Resultado esperado: soma das parcelas igual ao total; centavos na última.
 *
 *  ID: CT-03
 *  Nome: Vencimento das parcelas
 *  Tipo: Unitário        Prioridade: Média       Requisito: RF07
 *  Autor: Pedro Henrique da Silva Bazilio
 *  Pré-condições: nenhuma (cálculo puro, sem banco).
 *  Passos: chamar PedidoDAO::somarMeses com a data da 1ª parcela.
 *  Resultado esperado: mesmo dia nos meses seguintes; último dia do mês
 *                      quando o dia não existe.
 * ========================================================================== */

use PHPUnit\Framework\TestCase;

require_once __DIR__ . "/../../modelo/vendas/PedidoDAO.php";

final class ParcelasTest extends TestCase {

    // CT-02
    public function testCemReaisEmTresVezesColocaOsCentavosNaUltima() {
        $this->assertSame(array(33.33, 33.33, 33.34), PedidoDAO::dividirParcelas(100, 3));
    }

    public function testSomaDasParcelasIgualAoTotal() {
        foreach (array(array(289900, 2), array(1250000, 7), array(68500, 24), array(300000, 3)) as $caso) {
            $soma = array_sum(PedidoDAO::dividirParcelas($caso[0], $caso[1]));
            $this->assertEqualsWithDelta($caso[0], $soma, 0.001, "total " . $caso[0] . " em " . $caso[1] . "x");
        }
    }

    public function testAVistaEhUmaParcelaComOValorTodo() {
        $this->assertSame(array(289900.0), PedidoDAO::dividirParcelas(289900, 1));
    }

    // CT-03
    public function testParcelasVencemNoMesmoDiaDosMesesSeguintes() {
        $this->assertSame("2026-12-10", PedidoDAO::somarMeses("2026-12-10", 0));
        $this->assertSame("2027-01-10", PedidoDAO::somarMeses("2026-12-10", 1));
        $this->assertSame("2027-02-10", PedidoDAO::somarMeses("2026-12-10", 2));
    }

    public function testDiaQueNaoExisteViraOUltimoDiaDoMes() {
        $this->assertSame("2027-02-28", PedidoDAO::somarMeses("2027-01-31", 1));
        $this->assertSame("2028-02-29", PedidoDAO::somarMeses("2028-01-31", 1));   // ano bissexto
        $this->assertSame("2027-04-30", PedidoDAO::somarMeses("2027-01-31", 3));
    }
}
