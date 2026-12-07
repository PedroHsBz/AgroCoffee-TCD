<?php
/* ==========================================================================
 *  EstoqueMovimento.php
 *  Camada: MODELO -> Entidade
 *
 *  Uma entrada ou saída de estoque de um produto (RNF03).
 *  tipo : Entrada | Saída
 *  saldo: estoque do produto depois da movimentação
 * ========================================================================== */

class EstoqueMovimento
{

    private $id;
    private $produtoId;
    private $produtoNome;   // vem do JOIN com produto, só para exibir
    private $tipo;
    private $quantidade;
    private $saldo;
    private $motivo;
    private $data;

    public function getId()
    {
        return $this->id;
    }
    public function setId($id)
    {
        $this->id = $id;
    }

    public function getProdutoId()
    {
        return $this->produtoId;
    }
    public function setProdutoId($produtoId)
    {
        $this->produtoId = $produtoId;
    }

    public function getProdutoNome()
    {
        return $this->produtoNome;
    }
    public function setProdutoNome($produtoNome)
    {
        $this->produtoNome = $produtoNome;
    }

    public function getTipo()
    {
        return $this->tipo;
    }
    public function setTipo($tipo)
    {
        $this->tipo = $tipo;
    }

    public function getQuantidade()
    {
        return $this->quantidade;
    }
    public function setQuantidade($quantidade)
    {
        $this->quantidade = $quantidade;
    }

    public function getSaldo()
    {
        return $this->saldo;
    }
    public function setSaldo($saldo)
    {
        $this->saldo = $saldo;
    }

    public function getMotivo()
    {
        return $this->motivo;
    }
    public function setMotivo($motivo)
    {
        $this->motivo = $motivo;
    }

    public function getData()
    {
        return $this->data;
    }
    public function setData($data)
    {
        $this->data = $data;
    }
}
