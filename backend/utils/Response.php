<?php

namespace App\Utils;

class Response
{
    public static function send(
        $success,
        $message,
        $data = null,
        $statusCode = 200
    ) {
        http_response_code($statusCode);

        header('Content-Type: application/json');

        $response = array();

        $response['success'] = $success;
        $response['message'] = $message;

        if ($data !== null)
        {
            $response['data'] = $data;
        }

        echo json_encode($response);

        exit;
    }
}