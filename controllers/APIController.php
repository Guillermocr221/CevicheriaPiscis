<?php

namespace Controllers;

use Model\Producto;

class APIController{

    public static function index(){
        $productos = Producto::all();
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($productos);
    }
}

