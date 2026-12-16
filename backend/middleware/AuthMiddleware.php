<?php

namespace App\Middleware;

use AllTables;
use App\Services\JwtService;
use App\Utils\Response;

class AuthMiddleware
{
    public static function authenticate()
    {
        // Get Authorization Header

        $authorization =
            $_SERVER['HTTP_AUTHORIZATION'] ?? '';

        // Check Bearer Token

        if (!preg_match(
            '/^Bearer\s+(\S+)$/i',
            $authorization,
            $matches
        )) {
            Response::send(
                false,
                'Authentication token required',
                null,
                401
            );
        }

        $token = $matches[1];

        // Verify JWT Token

        try
        {
            $payload = JwtService::verifyToken($token);
        }
        catch (\Exception $e)
        {
            Response::send(
                false,
                'Invalid or expired token',
                null,
                401
            );
        }

        // Validate User ID

        $user_id = filter_var(
            $payload['sub'] ?? null,
            FILTER_VALIDATE_INT
        );

        if (!$user_id || $user_id < 1)
        {
            Response::send(
                false,
                'Invalid token',
                null,
                401
            );
        }

        $alltables = new AllTables();

        // Check Revoked Token (Logout)

        $token_hash = hash('sha256', $token);

        $sql = "SELECT id FROM revoked_tokens
                WHERE token_hash = ?";

        $revoked = $alltables->getInfo(
            $sql,
            [$token_hash]
        );

        if (count($revoked) > 0)
        {
            Response::send(
                false,
                'Session expired. Please login again.',
                null,
                401
            );
        }

        // Fetch Current User

        $sql = "SELECT
                    u.id,
                    u.name,
                    u.email,
                    u.role_id,
                    u.created_at,
                    r.name AS role

                FROM users u

                INNER JOIN roles r
                    ON u.role_id = r.id

                WHERE u.id = ?";

        $data = $alltables->getInfo(
            $sql,
            [$user_id]
        );

        if (count($data) == 0)
        {
            Response::send(
                false,
                'User not found',
                null,
                401
            );
        }

        return $data[0];
    }


    // Check Admin Permission

    public static function adminOnly()
    {
        $user = self::authenticate();

        if ($user['role'] !== 'admin')
        {
            Response::send(
                false,
                'Access denied. Admin only.',
                null,
                403
            );
        }

        return $user;
    }
}