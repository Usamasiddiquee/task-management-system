<?php

// CORS Configuration
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Vary: Origin");
header("Content-Type: application/json");

// Handle Preflight Request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS')
{
    http_response_code(204);
    exit();
}

try
{
    require_once __DIR__ . '/../config/startup.php';

    require_once ROUTES_PATH . 'api.php';
}
catch (Throwable $e)
{
    error_log($e->getMessage());

    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => 'Internal server error'
    ]);
}