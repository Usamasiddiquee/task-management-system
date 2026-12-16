<?php

define('ROOT_PATH', dirname(__DIR__) . '/');

// Composer Autoload

require_once ROOT_PATH . 'vendor/autoload.php';

// Load Environment Variables

$dotenv = Dotenv\Dotenv::createImmutable(ROOT_PATH);
$dotenv->load();

$dotenv->required('JWT_SECRET')->notEmpty();

// Application Configuration

define('APP_NAME', $_ENV['APP_NAME']);
define('APP_ENV', $_ENV['APP_ENV']);
define('APP_URL', $_ENV['APP_URL']);

// Folder Paths

define('CONFIG_PATH', ROOT_PATH . 'config/');
define('CLASS_PATH', ROOT_PATH . 'classes/');
define('CONTROLLER_PATH', ROOT_PATH . 'controllers/');
define('MIDDLEWARE_PATH', ROOT_PATH . 'middleware/');
define('SERVICE_PATH', ROOT_PATH . 'services/');
define('UTILS_PATH', ROOT_PATH . 'utils/');
define('ROUTES_PATH', ROOT_PATH . 'routes/');

// Database Configuration

define('DB_HOST', $_ENV['DB_HOST']);
define('DB_USER', $_ENV['DB_USER']);
define('DB_PASS', $_ENV['DB_PASS']);
define('DB_NAME', $_ENV['DB_NAME']);

define('DB_TYPE', 'mysql');
define('DB_PREFIX', '');

// Database Tables

define('USERS_TABLE', 'users');
define('ROLES_TABLE', 'roles');
define('TASKS_TABLE', 'tasks');
define('REVOKED_TOKENS_TABLE', 'revoked_tokens');

// JWT Configuration

define('JWT_SECRET', $_ENV['JWT_SECRET']);
define('JWT_EXPIRY', (int) $_ENV['JWT_EXPIRY']);

// Frontend Configuration

define('FRONTEND_URL', $_ENV['FRONTEND_URL']);

// Timezone

date_default_timezone_set('Asia/Kolkata');