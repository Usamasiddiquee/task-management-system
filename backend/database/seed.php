<?php

require_once __DIR__ . '/../config/startup.php';

if (PHP_SAPI !== 'cli')
{
    exit('Access denied');
}

$alltables = new AllTables();

$email = 'newadmin@example.com';

$sql = "SELECT id FROM users WHERE email = ?";

$data = $alltables->getInfo($sql, [$email]);

if (count($data) > 0)
{
    exit("Email already exists\n");
}

echo "Enter admin password: ";

$password = trim(fgets(STDIN));

if (strlen($password) < 8 || strlen($password) > 72)
{
    exit("Password must be between 8 and 72 bytes\n");
}

$array = array();

$array['name'] = 'Administrator';
$array['email'] = $email;
$array['password'] = password_hash(
    $password,
    PASSWORD_DEFAULT
);
$array['role_id'] = 1;

$addform = $alltables->AddInfo(
    $array,
    USERS_TABLE,
    1
);

if ($addform)
{
    echo "Admin created successfully\n";
    echo "Admin ID: $addform\n";
}
else
{
    echo "Admin creation failed\n";
}