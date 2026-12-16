<?php

namespace App\Controllers;

use AllTables;
use App\Utils\Response;
use App\Utils\Validation;
use App\Middleware\AuthMiddleware;

class UserController
{
    private $alltables;

    public function __construct()
    {
        $this->alltables = new AllTables();
    }

    // View All Users - Admin Only

  public function index()
{
    AuthMiddleware::adminOnly();

    $sql = "SELECT
                u.id,
                u.name,
                u.email,
                u.role_id,
                u.created_at,
                r.name AS role,

                COUNT(t.id) AS total_tasks,

                COUNT(CASE WHEN t.status = 'todo'
                    THEN 1 END) AS todo,

                COUNT(CASE WHEN t.status = 'in-progress'
                    THEN 1 END) AS in_progress,

                COUNT(CASE WHEN t.status = 'done'
                    THEN 1 END) AS completed,

                COUNT(CASE WHEN t.due_date < CURDATE()
                    AND t.status != 'done'
                    THEN 1 END) AS overdue

            FROM users u

            INNER JOIN roles r
                ON u.role_id = r.id

            LEFT JOIN tasks t
                ON u.id = t.user_id

            GROUP BY
                u.id,
                u.name,
                u.email,
                u.role_id,
                u.created_at,
                r.name

            ORDER BY u.id DESC";

    $data = $this->alltables->getInfo($sql);

    Response::send(
        true,
        'Users fetched successfully',
        $data,
        200
    );
}

    // Update Own Profile

    public function update($id)
    {
        $user = AuthMiddleware::authenticate();

        if ($user['id'] != $id)
        {
            Response::send(false, 'Access denied', null, 403);
        }

        $input = json_decode(
            file_get_contents('php://input'),
            true
        );

        if (!is_array($input) || empty($input))
        {
            Response::send(false, 'Invalid JSON data', null, 400);
        }

        $name = $input['name'] ?? $user['name'];
        $email = $input['email'] ?? $user['email'];

        // Validation

        if (
            !Validation::required($name) ||
            !Validation::minLength(trim($name), 3) ||
            !Validation::maxLength($name, 100)
        ) {
            Response::send(false, 'Invalid name', null, 422);
        }

        if (
            !Validation::email($email) ||
            !Validation::maxLength($email, 191)
        ) {
            Response::send(false, 'Invalid email', null, 422);
        }

        $name = trim($name);
        $email = strtolower(trim($email));

        // Check Duplicate Email

        $sql = "SELECT id FROM users
                WHERE email = ? AND id != ?";

        $data = $this->alltables->getInfo(
            $sql,
            [$email, $id]
        );

        if (count($data) > 0)
        {
            Response::send(false, 'Email already exists', null, 409);
        }

        // Update Profile

        $array = array();

        $array['name'] = $name;
        $array['email'] = $email;

        $where = array();

        $where['id'] = $id;

        try
        {
            $editform = $this->alltables->EditInfo(
                $array,
                $where,
                USERS_TABLE
            );
        }
        catch (\mysqli_sql_exception $e)
        {
            if ($e->getCode() == 1062)
            {
                Response::send(false, 'Email already exists', null, 409);
            }

            throw $e;
        }

        if ($editform)
        {
            $user['name'] = $name;
            $user['email'] = $email;

            Response::send(
                true,
                'Profile updated successfully',
                $user,
                200
            );
        }

        Response::send(false, 'Profile update failed', null, 500);
    }
}