<?php

class AllTables
{
    public $obj1;
    public $con;

    // Allowed Tables and Columns
    private $allowedTables = [

        'roles' => [
            'id',
            'name'
        ],

        'users' => [
            'id',
            'name',
            'email',
            'password',
            'role_id',
            'created_at',
            'updated_at'
        ],

        'tasks' => [
            'id',
            'user_id',
            'title',
            'description',
            'status',
            'priority',
            'due_date',
            'created_at',
            'updated_at'
        ],
        'revoked_tokens' => [
            'id',
            'token_hash',
            'expires_at',
            'created_at'
        ]           
    ];

    public function __construct()
    {
        $this->obj1 = new dboperations();

        $this->con = $this->obj1->dbconnect();
    }

    // Validate Table and Column Names
    private function validateFields($tableName, $fields)
    {
        if (!isset($this->allowedTables[$tableName])) {
            throw new InvalidArgumentException(
                'Invalid table name'
            );
        }

        foreach ($fields as $field) {

            if (!in_array(
                $field,
                $this->allowedTables[$tableName],
                true
            )) {
                throw new InvalidArgumentException(
                    'Invalid column name'
                );
            }
        }
    }

    // SELECT Records
    public function getInfo($sql = '', $params = [])
    {
        if (empty($sql)) {
            return [];
        }

        $result = $this->obj1->select_query(
            $sql,
            $params
        );

        $records = [];

        while ($row = mysqli_fetch_assoc($result)) {
            $records[] = $row;
        }

        $result->free();

        return $records;
    }

    // INSERT Record
    public function AddInfo(
        $CompanyData,
        $tableName,
        $returnLastinsertId = 0
    ) {
        if (!is_array($CompanyData) || empty($CompanyData)) {
            return false;
        }

        $fields = array_keys($CompanyData);

        $this->validateFields($tableName, $fields);

        $fieldnames = implode(', ', $fields);

        $placeholders = implode(
            ', ',
            array_fill(0, count($fields), '?')
        );

        $sqltext = "INSERT INTO $tableName
                    ($fieldnames)
                    VALUES ($placeholders)";

        return $this->obj1->insert_query(
            $sqltext,
            array_values($CompanyData),
            $returnLastinsertId
        );
    }

    // UPDATE Record
    public function EditInfo(
        $applicationdata,
        $wherecondition,
        $tableName
    ) {
        if (
            !is_array($applicationdata) ||
            empty($applicationdata) ||
            !is_array($wherecondition) ||
            empty($wherecondition)
        ) {
            return false;
        }

        $this->validateFields(
            $tableName,
            array_keys($applicationdata)
        );

        $this->validateFields(
            $tableName,
            array_keys($wherecondition)
        );

        $setFields = [];

        foreach ($applicationdata as $key => $value) {
            $setFields[] = "$key = ?";
        }

        $whereFields = [];

        foreach ($wherecondition as $key => $value) {
            $whereFields[] = "$key = ?";
        }

        $set = implode(', ', $setFields);

        $where = implode(' AND ', $whereFields);

        $sqltext = "UPDATE $tableName
                    SET $set
                    WHERE $where";

        $params = array_merge(
            array_values($applicationdata),
            array_values($wherecondition)
        );

        return $this->obj1->update_query(
            $sqltext,
            $params
        );
    }

    // DELETE Record
    public function DeleteInfo(
        $wherecondition,
        $tableName
    ) {
        if (
            !is_array($wherecondition) ||
            empty($wherecondition)
        ) {
            return false;
        }

        $this->validateFields(
            $tableName,
            array_keys($wherecondition)
        );

        $whereFields = [];

        foreach ($wherecondition as $key => $value) {
            $whereFields[] = "$key = ?";
        }

        $where = implode(' AND ', $whereFields);

        $sqltext = "DELETE FROM $tableName
                    WHERE $where";

        return $this->obj1->delete_query(
            $sqltext,
            array_values($wherecondition)
        );
    }
}