<?php
/* ==========================================================================
 *  index.php
 *  Página inicial do site.
 * ========================================================================== */

session_start();
require_once __DIR__ . "/controle/Acesso.php";

$tituloPagina = "Tratores e implementos agrícolas";   // título da aba (WCAG 2.4.2)
require_once __DIR__ . "/visao/layout/topo.php";
require_once __DIR__ . "/visao/pagina/home.php";
require_once __DIR__ . "/visao/layout/base.php";
