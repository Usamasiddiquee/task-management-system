<?php

class dboperations
{
    public $connection = null;

    public function __construct()
    {
    }

    // Database Connection
    public function dbconnect()
    {
        mysqli_report(
            MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT
        );

        $this->connection = mysqli_connect(
            DB_HOST,
            DB_USER,
            DB_PASS,
            DB_NAME
        );

        mysqli_set_charset($this->connection, 'utf8mb4');

        return $this->connection;
    }

    // Common Prepared Statement
    private function executeQuery($sqltext, $params = [])
    {
        $stmt = $this->connection->prepare($sqltext);

        try {
            $stmt->execute(array_values($params));

            return $stmt;

        } catch (Throwable $e) {
            $stmt->close();
            throw $e;
        }
    }

    // SELECT
    public function select_query($sqltext, $params = [])
    {
        $stmt = $this->executeQuery($sqltext, $params);

        $result = $stmt->get_result();

        $stmt->close();

        return $result;
    }

    // INSERT
    public function insert_query(
        $sqltext,
        $params = [],
        $returnlastinsertid = 0
    ) {
        $stmt = $this->executeQuery($sqltext, $params);

        $result = $returnlastinsertid == 1
            ? $this->connection->insert_id
            : true;

        $stmt->close();

        return $result;
    }

    // UPDATE
    public function update_query($sqltext, $params = [])
    {
        $stmt = $this->executeQuery($sqltext, $params);

        $stmt->close();

        return true;
    }

    // DELETE
    public function delete_query($sqltext, $params = [])
    {
        $stmt = $this->executeQuery($sqltext, $params);

        $stmt->close();

        return true;
    }

    // Count Records
    public function numRows($result)
    {
        return mysqli_num_rows($result);
    }

    // Close Connection
    public function dbdisconnect()
    {
        if ($this->connection !== null) {
            $this->connection->close();

            $this->connection = null;
        }
    }
}