<?php

function conectarDb(): mysqli
{
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

    try {
        $db = new mysqli(
            $_ENV['DB_HOST'],
            $_ENV['DB_USER'],
            $_ENV['DB_PASS'],
            $_ENV['DB_NAME']
        );
        $db->set_charset('utf8mb4');
    } catch (mysqli_sql_exception $e) {
        // El detalle queda en el log y no se muestra al visitante
        error_log($e->getMessage());
        http_response_code(503);
        exit('Servicio no disponible. Inténtalo de nuevo en unos minutos.');
    }

    return $db;
}
