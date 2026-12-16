<?php

namespace App\Utils;

class Validation
{
    public static function required($value)
    {
        return is_string($value) && trim($value) !== '';
    }

    public static function email($value)
    {
        return is_string($value) &&
               filter_var($value, FILTER_VALIDATE_EMAIL) !== false;
    }

    public static function minLength($value, $length)
    {
        return is_string($value) &&
               strlen($value) >= $length;
    }

    public static function maxLength($value, $length)
    {
        return is_string($value) &&
               strlen($value) <= $length;
    }
}