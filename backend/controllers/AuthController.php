<?php
namespace App\Controllers;
use App\Services\JwtService;

use App\Middleware\AuthMiddleware;
use AllTables;
use App\Utils\Response;
use App\Utils\Validation;

class AuthController
{
    private $alltables;

    public function __construct()
    {
        $this->alltables = new AllTables();
    }

    // User Registration

    public function register()
    {
        $input = json_decode(
            file_get_contents('php://input'),
            true
        );

        if (!is_array($input))
        {
            Response::send(
                false,
                'Invalid JSON data',
                null,
                400
            );
        }

        $name = $input['name'] ?? '';
        $email = $input['email'] ?? '';
        $password = $input['password'] ?? '';

        // Validate Name

        if (
            !Validation::required($name) ||
            !Validation::minLength(trim($name), 3) ||
            !Validation::maxLength($name, 100)
        ) {
            Response::send(
                false,
                'Name must be between 3 and 100 characters',
                null,
                422
            );
        }

        // Validate Email

        if (
            !Validation::email($email) ||
            !Validation::maxLength($email, 191)
        ) {
            Response::send(
                false,
                'Enter a valid email address',
                null,
                422
            );
        }

        // Validate Password

        if (
            !Validation::minLength($password, 6) ||
            !Validation::maxLength($password, 72) ||
            str_contains($password, "\0")
        ) {
            Response::send(
                false,
                'Password must be between 6 and 72 bytes and contain no null characters',
                null,
                422
            );
        }

        $name = trim($name);
        $email = strtolower(trim($email));

        // Check Email Already Exists

        $sql = "SELECT id FROM " . USERS_TABLE . "
                WHERE email = ?";

        $data = $this->alltables->getInfo(
            $sql,
            [$email]
        );

        if (count($data) > 0)
        {
            Response::send(
                false,
                'Email already registered',
                null,
                409
            );
        }

        // Insert User

        $array = array();

        $array['name'] = $name;
        $array['email'] = $email;

        $array['password'] = password_hash(
            $password,
            PASSWORD_DEFAULT
        );

        $array['role_id'] = 2;

        try
        {
            $addform = $this->alltables->AddInfo(
                $array,
                USERS_TABLE,
                1
            );
        }
        catch (\mysqli_sql_exception $e)
        {
            if ($e->getCode() == 1062)
            {
                Response::send(
                    false,
                    'Email already registered',
                    null,
                    409
                );
            }

            throw $e;
        }

        if ($addform)
        {
            $userdata = array();

            $userdata['id'] = $addform;
            $userdata['name'] = $name;
            $userdata['email'] = $email;
            $userdata['role_id'] = 2;
            $userdata['role'] = 'user';

            Response::send(
                true,
                'Registration successful',
                $userdata,
                201
            );
        }
        else
        {
            Response::send(
                false,
                'Registration failed',
                null,
                500
            );
        }
    }

    // User and Admin Login

public function login()
{
    $input = json_decode(
        file_get_contents('php://input'),
        true
    );

    if (!is_array($input))
    {
        Response::send(
            false,
            'Invalid JSON data',
            null,
            400
        );
    }

    $email = $input['email'] ?? '';
    $password = $input['password'] ?? '';

    // Validation

    if (
        !Validation::email($email) ||
        !Validation::required($password) ||
        !Validation::maxLength($password, 72)
    ) {
        Response::send(
            false,
            'Valid email and password are required',
            null,
            422
        );
    }

    $email = strtolower(trim($email));

    // Fetch User With Role

    $sql = "SELECT
                u.id,
                u.name,
                u.email,
                u.password,
                u.role_id,
                u.created_at,
                r.name AS role

            FROM users u

            INNER JOIN roles r
                ON u.role_id = r.id

            WHERE u.email = ?

            LIMIT 1";

    $data = $this->alltables->getInfo(
        $sql,
        [$email]
    );

    // Check User

    if (count($data) == 0)
    {
        Response::send(
            false,
            'Invalid email or password',
            null,
            401
        );
    }

    $user = $data[0];

    // Verify Password

    if (!password_verify(
        $password,
        $user['password']
    )) {
        Response::send(
            false,
            'Invalid email or password',
            null,
            401
        );
    }

    // Generate JWT Token

    $token = JwtService::generateToken($user);

    // Remove Password From Response

    unset($user['password']);

    $array = array();

    $array['token'] = $token;
    $array['user'] = $user;

    $array['expiresAt'] =
        (time() + JWT_EXPIRY) * 1000;

    Response::send(
        true,
        'Login successful',
        $array,
        200
    );
}

// Get Logged-in User

public function me()
{
    $user = AuthMiddleware::authenticate();

    Response::send(
        true,
        'User fetched successfully',
        $user,
        200
    );
}
// Logout

public function logout()
{
    AuthMiddleware::authenticate();

    $authorization =
        $_SERVER['HTTP_AUTHORIZATION'] ?? '';

    preg_match(
        '/^Bearer\s+(\S+)$/i',
        $authorization,
        $matches
    );

    $token = $matches[1];

    $payload = JwtService::verifyToken($token);

    $array = array();

    $array['token_hash'] = hash('sha256', $token);

    $array['expires_at'] = date(
        'Y-m-d H:i:s',
        $payload['exp']
    );

    try
    {
        $addform = $this->alltables->AddInfo(
            $array,
            REVOKED_TOKENS_TABLE
        );
    }
    catch (\mysqli_sql_exception $e)
    {
        if ($e->getCode() != 1062)
        {
            throw $e;
        }

        $addform = true;
    }

    if ($addform)
    {
        Response::send(
            true,
            'Logout successful',
            null,
            200
        );
    }

    Response::send(false, 'Logout failed', null, 500);
}
}