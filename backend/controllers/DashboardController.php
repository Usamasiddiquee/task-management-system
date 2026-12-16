<?php

namespace App\Controllers;

use AllTables;
use App\Utils\Response;
use App\Middleware\AuthMiddleware;

class DashboardController
{
    private $alltables;

    public function __construct()
    {
        $this->alltables = new AllTables();
    }

    public function index()
    {
        $user = AuthMiddleware::authenticate();

        $where = " WHERE 1 = 1 ";

        $params = array();

        // Normal User - Own Tasks Only

        if ($user['role'] !== 'admin')
        {
            $where .= " AND t.user_id = ? ";

            $params[] = $user['id'];
        }

        // Dashboard Statistics

        $sql = "SELECT
                    COUNT(*) AS total_tasks,

                    COUNT(CASE WHEN t.status = 'todo'
                        THEN 1 END) AS todo,

                    COUNT(CASE WHEN t.status = 'in-progress'
                        THEN 1 END) AS in_progress,

                    COUNT(CASE WHEN t.status = 'done'
                        THEN 1 END) AS completed,

                    COUNT(CASE WHEN t.due_date < CURDATE()
                        AND t.status != 'done'
                        THEN 1 END) AS overdue

                FROM tasks t

                $where";

        $data = $this->alltables->getInfo($sql, $params);

        $stats = array_map('intval', $data[0]);

        // Recent Tasks

        $sql = "SELECT
                    t.*,
                    u.name AS owner_name,
                    u.email AS owner_email

                FROM tasks t

                INNER JOIN users u ON t.user_id = u.id

                $where

                ORDER BY t.id DESC

                LIMIT 5";

        $recentTasks = $this->alltables->getInfo(
            $sql,
            $params
        );

        $array = array();

        $array['stats'] = $stats;
        $array['recent_tasks'] = $recentTasks;

        // Total Users - Admin Only

        if ($user['role'] === 'admin')
        {
            $sql = "SELECT COUNT(*) AS total FROM users";

            $users = $this->alltables->getInfo($sql);

            $array['stats']['total_users'] =
                (int) $users[0]['total'];
        }

        Response::send(
            true,
            'Dashboard fetched successfully',
            $array,
            200
        );
    }
}