<?php

namespace App\Services;

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class JwtService
{
    public static function generateToken($user)
    {
        $payload = array();

        $payload['iss'] = APP_URL;
        $payload['iat'] = time();
        $payload['exp'] = time() + JWT_EXPIRY;
        $payload['sub'] = (string) $user['id'];
        $payload['role'] = $user['role'];

        $payload['jti'] = bin2hex(random_bytes(16));


        return JWT::encode(
            $payload,
            JWT_SECRET,
            'HS256'
        );
    }

    public static function verifyToken($token)
    {
        $decoded = JWT::decode(
            $token,
            new Key(JWT_SECRET, 'HS256')
        );

        if (($decoded->iss ?? '') !== APP_URL)
        {
            throw new \UnexpectedValueException(
                'Invalid token issuer'
            );
        }

        return (array) $decoded;
    }
}