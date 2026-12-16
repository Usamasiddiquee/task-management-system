<?php

use App\Controllers\AuthController;
use App\Utils\Response;

$method = $_SERVER['REQUEST_METHOD'];

$uri = parse_url(
    $_SERVER['REQUEST_URI'],
    PHP_URL_PATH
);

$uri = rtrim($uri, '/');

switch ($uri)
{
    // API Health Check

    case '':
    case '/api':

        if ($method === 'GET')
        {
            Response::send(
                true,
                'Task Management API is running'
            );
        }

        Response::send(
            false,
            'Method not allowed',
            null,
            405
        );

        break;


    // Registration API

    case '/api/auth/register':

        if ($method === 'POST')
        {
            $auth = new AuthController();

            $auth->register();
        }

        Response::send(
            false,
            'Method not allowed',
            null,
            405
        );

        break;


    // Login API

case '/api/auth/login':

    if ($method === 'POST')
    {
        $auth = new AuthController();

        $auth->login();
    }

    Response::send(
        false,
        'Method not allowed',
        null,
        405
    );

    break;

    // Logged-in User API

case '/api/auth/me':

    if ($method === 'GET')
    {
        $auth = new AuthController();

        $auth->me();
    }

    Response::send(
        false,
        'Method not allowed',
        null,
        405
    );

    break;

    default:

        Response::send(
            false,
            'API endpoint not found',
            null,
            404
        );

        break;
}