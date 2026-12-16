<?php

require_once __DIR__ . '/../config/startup.php';

$alltables = new AllTables();

try
{
    // 1. INSERT

    $array = array();

    $array['name'] = 'Test User';
    $array['email'] = uniqid('test_') . '@example.com';
    $array['password'] = password_hash(
        'Test1234',
        PASSWORD_DEFAULT
    );
    $array['role_id'] = 2;

    $id = $alltables->AddInfo(
        $array,
        USERS_TABLE,
        1
    );

    echo "INSERT SUCCESS - ID: $id\n";


    // 2. SELECT

    $sql = "SELECT id, name, email, role_id
            FROM users WHERE id = ?";

    $data = $alltables->getInfo($sql, [$id]);

    echo "\nSELECT RESULT:\n";

    print_r($data);


    // 3. UPDATE

    $array = array();

    $array['name'] = 'Updated Test User';

    $where = array();

    $where['id'] = $id;

    $editform = $alltables->EditInfo(
        $array,
        $where,
        USERS_TABLE
    );

    $data = $alltables->getInfo($sql, [$id]);

    echo "\nUPDATE RESULT:\n";

    print_r($data);


    // 4. DELETE

    $deleteform = $alltables->DeleteInfo(
        $where,
        USERS_TABLE
    );

    $data = $alltables->getInfo($sql, [$id]);

    if (empty($data))
    {
        echo "\nDELETE SUCCESS\n";
    }
    else
    {
        echo "\nDELETE FAILED\n";
    }

}
catch (Throwable $e)
{
    echo "ERROR: " . $e->getMessage();
}