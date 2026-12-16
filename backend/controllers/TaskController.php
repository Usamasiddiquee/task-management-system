<?php

namespace App\Controllers;

use AllTables;
use App\Utils\Response;
use App\Utils\Validation;
use App\Middleware\AuthMiddleware;

class TaskController
{
    private $alltables;

    public function __construct()
    {
        $this->alltables = new AllTables();
    }

    // Add Task

    public function create()
    {
        $user = AuthMiddleware::authenticate();

        $input = json_decode(
            file_get_contents('php://input'),
            true
        );

        if (!is_array($input))
        {
            Response::send(false, 'Invalid JSON data', null, 400);
        }

        $title = $input['title'] ?? '';
        $description = $input['description'] ?? '';
        $status = $input['status'] ?? 'todo';
        $priority = $input['priority'] ?? 'medium';
        $due_date = $input['due_date'] ?? '';

        // Title Validation

        if (
            !Validation::required($title) ||
            !Validation::minLength(trim($title), 3) ||
            !Validation::maxLength($title, 100)
        ) {
            Response::send(false, 'Invalid task title', null, 422);
        }

        // Description Validation

        if (!Validation::maxLength($description, 500))
        {
            Response::send(false, 'Invalid description', null, 422);
        }

        // Status Validation

        $allowedStatus = ['todo', 'in-progress', 'done'];

        if (!in_array($status, $allowedStatus, true))
        {
            Response::send(false, 'Invalid task status', null, 422);
        }

        // Priority Validation

        $allowedPriority = ['low', 'medium', 'high'];

        if (!in_array($priority, $allowedPriority, true))
        {
            Response::send(false, 'Invalid task priority', null, 422);
        }

        // Due Date Validation

        $date = is_string($due_date)
            ? \DateTime::createFromFormat('!Y-m-d', $due_date)
            : false;

        if (!$date || $date->format('Y-m-d') !== $due_date)
        {
            Response::send(false, 'Invalid due date', null, 422);
        }

        // Check User Role

        if ($user['role'] === 'admin')
        {
            $user_id = filter_var(
                $input['user_id'] ?? null,
                FILTER_VALIDATE_INT
            );
        }
        else
        {
            $user_id = $user['id'];
        }

        if (!$user_id || $user_id < 1)
        {
            Response::send(false, 'Invalid assigned user', null, 422);
        }

        // Check Assigned User Exists

        $sql = "SELECT id FROM users WHERE id = ?";

        $data = $this->alltables->getInfo(
            $sql,
            [$user_id]
        );

        if (count($data) == 0)
        {
            Response::send(false, 'Assigned user not found', null, 422);
        }

        // Insert Task

        $array = array();

        $array['title'] = trim($title);
        $array['description'] = trim($description);
        $array['status'] = $status;
        $array['priority'] = $priority;
        $array['due_date'] = $due_date;
        $array['user_id'] = $user_id;

        $addform = $this->alltables->AddInfo(
            $array,
            TASKS_TABLE,
            1
        );

        if ($addform)
        {
            $sql = "SELECT t.*,
                           u.name AS owner_name,
                           u.email AS owner_email
                    FROM tasks t
                    INNER JOIN users u ON t.user_id = u.id
                    WHERE t.id = ?";

            $data = $this->alltables->getInfo(
                $sql,
                [$addform]
            );

            Response::send(
                true,
                'Task created successfully',
                $data[0],
                201
            );
        }
        else
        {
            Response::send(
                false,
                'Task creation failed',
                null,
                500
            );
        }
    }

    // View Tasks with Pagination and Filtering

public function index()
{
    $user = AuthMiddleware::authenticate();

    // Pagination

    $page = min(1000000, max(1, (int) ($_GET['page'] ?? 1)));

    $limit = min(100, max(1, (int) ($_GET['limit'] ?? 10)));

    $offset = ($page - 1) * $limit;

    // Filters

    $status = $_GET['status'] ?? '';

    $where = " WHERE 1 = 1 ";

    $params = array();

    // User Permission

    if ($user['role'] !== 'admin')
    {
        $where .= " AND t.user_id = ? ";

        $params[] = $user['id'];
    }

    // Status Filter

    if ($status !== '')
    {
        $allowedStatus = ['todo', 'in-progress', 'done'];

        if (!in_array($status, $allowedStatus, true))
        {
            Response::send(false, 'Invalid status', null, 422);
        }

        $where .= " AND t.status = ? ";

        $params[] = $status;
    }

    // Priority Filter

$priority = $_GET['priority'] ?? '';

if ($priority !== '')
{
    if (!in_array($priority, ['low', 'medium', 'high'], true))
    {
        Response::send(false, 'Invalid priority', null, 422);
    }

    $where .= " AND t.priority = ?";

    $params[] = $priority;
}

// Search Filter

$search = $_GET['search'] ?? '';

if (!is_string($search) || strlen($search) > 300)
{
    Response::send(false, 'Invalid search', null, 422);
}

if (trim($search) !== '')
{
    $where .= " AND t.title LIKE ? ESCAPE '!'";

    $params[] = '%' . strtr(trim($search), [
        '!' => '!!',
        '%' => '!%',
        '_' => '!_'
    ]) . '%';
}

// Admin User Filter

$filter_user_id = $_GET['user_id'] ?? '';

if ($user['role'] === 'admin' && $filter_user_id !== '')
{
    $filter_user_id = filter_var(
        $filter_user_id,
        FILTER_VALIDATE_INT
    );

    if (!$filter_user_id || $filter_user_id < 1)
    {
        Response::send(false, 'Invalid user ID', null, 422);
    }

    $where .= " AND t.user_id = ?";

    $params[] = $filter_user_id;
}
    // Count Total Records

    $sql = "SELECT COUNT(*) AS total
            FROM tasks t
            $where";

    $totalData = $this->alltables->getInfo($sql, $params);

    $totalRecords = (int) $totalData[0]['total'];
    $totalPages = (int) ceil($totalRecords / $limit);

$page = min($page, max(1, $totalPages));

$offset = ($page - 1) * $limit;

    // Fetch Tasks

    $sql = "SELECT t.*,
                   u.name AS owner_name,
                   u.email AS owner_email

            FROM tasks t

            INNER JOIN users u ON t.user_id = u.id

            $where

            ORDER BY t.id DESC

            LIMIT $limit OFFSET $offset";

    $data = $this->alltables->getInfo($sql, $params);

    // Prepare Response

    $array = array();

    $array['tasks'] = $data;

    $array['pagination'] = array(
        'page' => $page,
        'limit' => $limit,
        'total' => $totalRecords,
        'total_pages' => (int) ceil($totalRecords / $limit)
    );

    Response::send(
        true,
        'Tasks fetched successfully',
        $array,
        200
    );
}

// View Single Task

public function show($id)
{
    $user = AuthMiddleware::authenticate();

    $sql = "SELECT t.*,
                   u.name AS owner_name,
                   u.email AS owner_email
            FROM tasks t
            INNER JOIN users u ON t.user_id = u.id
            WHERE t.id = ?";

    $data = $this->alltables->getInfo($sql, [$id]);

    if (count($data) == 0)
    {
        Response::send(false, 'Task not found', null, 404);
    }

    $task = $data[0];

    // Check Permission

    if (
        $user['role'] !== 'admin' &&
        $task['user_id'] != $user['id']
    ) {
        Response::send(false, 'Access denied', null, 403);
    }

    Response::send(
        true,
        'Task fetched successfully',
        $task,
        200
    );
}
// Edit Task

public function update($id)
{
    $user = AuthMiddleware::authenticate();

    // Check Task Exists

    $sql = "SELECT * FROM tasks WHERE id = ?";

    $data = $this->alltables->getInfo($sql, [$id]);

    if (count($data) == 0)
    {
        Response::send(false, 'Task not found', null, 404);
    }

    $task = $data[0];

    // Check Permission

    if (
        $user['role'] !== 'admin' &&
        $task['user_id'] != $user['id']
    ) {
        Response::send(false, 'Access denied', null, 403);
    }

    // Get Input

    $input = json_decode(
        file_get_contents('php://input'),
        true
    );

    if (!is_array($input) || empty($input))
    {
        Response::send(false, 'Invalid JSON data', null, 400);
    }

    // Existing Values if Field Not Provided

    $title = $input['title'] ?? $task['title'];

    $description = $input['description'] ?? $task['description'] ?? '';

    $status = $input['status'] ?? $task['status'];

    $priority = $input['priority'] ?? $task['priority'];

    $due_date = $input['due_date'] ?? $task['due_date'];

    $user_id = $input['user_id'] ?? $task['user_id'];

    // Validation

    if (
        !Validation::required($title) ||
        !Validation::minLength(trim($title), 3) ||
        !Validation::maxLength($title, 100)
    ) {
        Response::send(false, 'Invalid task title', null, 422);
    }

    if (!Validation::maxLength($description, 500))
    {
        Response::send(false, 'Invalid description', null, 422);
    }

    if (!in_array($status, ['todo', 'in-progress', 'done'], true))
    {
        Response::send(false, 'Invalid status', null, 422);
    }

    if (!in_array($priority, ['low', 'medium', 'high'], true))
    {
        Response::send(false, 'Invalid priority', null, 422);
    }

    $date = is_string($due_date) && !str_contains($due_date, "\0")
        ? \DateTime::createFromFormat('!Y-m-d', $due_date)
        : false;

    if (!$date || $date->format('Y-m-d') !== $due_date)
    {
        Response::send(false, 'Invalid due date', null, 422);
    }

    // Normal User Cannot Assign Task to Others

    if ($user['role'] !== 'admin')
    {
        $user_id = $user['id'];
    }

    $user_id = filter_var($user_id, FILTER_VALIDATE_INT);

    if (!$user_id || $user_id < 1)
    {
        Response::send(false, 'Invalid assigned user', null, 422);
    }

    $sql = "SELECT id FROM users WHERE id = ?";

    $userdata = $this->alltables->getInfo($sql, [$user_id]);

    if (count($userdata) == 0)
    {
        Response::send(false, 'Assigned user not found', null, 422);
    }

    // Update Task

    $array = array();

    $array['title'] = trim($title);
    $array['description'] = trim($description);
    $array['status'] = $status;
    $array['priority'] = $priority;
    $array['due_date'] = $due_date;
    $array['user_id'] = $user_id;

    $where = array();

    $where['id'] = $id;

    if ($user['role'] !== 'admin')
    {
        $where['user_id'] = $user['id'];
    }

    $editform = $this->alltables->EditInfo(
        $array,
        $where,
        TASKS_TABLE
    );

    if ($editform)
    {
        $sql = "SELECT t.*,
                       u.name AS owner_name,
                       u.email AS owner_email
                FROM tasks t
                INNER JOIN users u ON t.user_id = u.id
                WHERE t.id = ?";

        $data = $this->alltables->getInfo($sql, [$id]);

        if (empty($data))
        {
            Response::send(false, 'Task not found', null, 404);
        }

        if (
            $user['role'] !== 'admin' &&
            $data[0]['user_id'] != $user['id']
        ) {
            Response::send(false, 'Access denied', null, 403);
        }

        Response::send(
            true,
            'Task updated successfully',
            $data[0],
            200
        );
    }

    Response::send(false, 'Task update failed', null, 500);
}
// Delete Task

public function delete($id)
{
    $user = AuthMiddleware::authenticate();

    $sql = "SELECT * FROM tasks WHERE id = ?";

    $data = $this->alltables->getInfo($sql, [$id]);

    if (count($data) == 0)
    {
        Response::send(false, 'Task not found', null, 404);
    }

    $task = $data[0];

    // Check Permission

    if (
        $user['role'] !== 'admin' &&
        $task['user_id'] != $user['id']
    ) {
        Response::send(false, 'Access denied', null, 403);
    }

    // Delete Task

    $where = array();

    $where['id'] = $id;

    if ($user['role'] !== 'admin')
    {
        $where['user_id'] = $user['id'];
    }

    $deleteform = $this->alltables->DeleteInfo(
        $where,
        TASKS_TABLE
    );

    if ($deleteform)
    {
        Response::send(
            true,
            'Task deleted successfully',
            null,
            200
        );
    }

    Response::send(false, 'Task deletion failed', null, 500);
}

    }
