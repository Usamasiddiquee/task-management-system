<?php
use App\Controllers\UserController;
use App\Controllers\DashboardController;
use App\Controllers\TaskController;
use App\Controllers\AuthController;
use App\Utils\Response;

$method = $_SERVER['REQUEST_METHOD'];

$uri = parse_url(
    $_SERVER['REQUEST_URI'],
    PHP_URL_PATH
);

$uri = rtrim($uri, '/');
// Dynamic Task Routes

if (preg_match('/^\/api\/tasks\/([1-9][0-9]*)$/', $uri, $matches))
{
    $id = filter_var($matches[1], FILTER_VALIDATE_INT);

    if (!$id)
    {
        Response::send(false, 'Invalid task ID', null, 400);
    }

    $task = new TaskController();

    if ($method === 'GET')
    {
        $task->show($id);
    }

    if ($method === 'PUT')
    {
        $task->update($id);
    }

    if ($method === 'DELETE')
    {
        $task->delete($id);
    }

    Response::send(
        false,
        'Method not allowed',
        null,
        405
    );
}

// Dynamic User Routes

if (preg_match('/^\/api\/users\/([1-9][0-9]*)$/', $uri, $matches))
{
    $id = filter_var($matches[1], FILTER_VALIDATE_INT);

    if (!$id)
    {
        Response::send(false, 'Invalid user ID', null, 400);
    }

    $userController = new UserController();

    if ($method === 'PUT')
    {
        $userController->update($id);
    }

    Response::send(false, 'Method not allowed', null, 405);
}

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


    // Task Management API

// Task Management API

case '/api/tasks':

    $task = new TaskController();

    if ($method === 'POST')
    {
        $task->create();
    }

    if ($method === 'GET')
    {
        $task->index();
    }

    Response::send(
        false,
        'Method not allowed',
        null,
        405
    );

    break;

    // View All Users

case '/api/users':

    if ($method === 'GET')
    {
        $userController = new UserController();

        $userController->index();
    }

    Response::send(false, 'Method not allowed', null, 405);

    break;


// Dashboard Statistics

case '/api/dashboard/stats':

    if ($method === 'GET')
    {
        $dashboard = new DashboardController();

        $dashboard->index();
    }

    Response::send(false, 'Method not allowed', null, 405);

    break;

    // Logout API

case '/api/auth/logout':

    if ($method === 'POST')
    {
        $auth = new AuthController();

        $auth->logout();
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