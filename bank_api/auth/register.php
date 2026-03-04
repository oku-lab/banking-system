<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

require "../config/db.php";

/* =========================
   GENERATE UNIQUE ACCOUNT NUMBER
   Format: 80XXXXXXXX (10 digits total)
   ========================= */
function generateAccountNumber($conn) {
    do {
        $accountNumber = "80" . rand(10000000, 99999999);

        $check = $conn->prepare("SELECT id FROM users WHERE account_number = ?");
        $check->bind_param("s", $accountNumber);
        $check->execute();
        $result = $check->get_result();

    } while ($result->num_rows > 0);

    return $accountNumber;
}

/* =========================
   READ INPUT
   ========================= */
$data = json_decode(file_get_contents("php://input"), true);

$username = trim($data['username'] ?? '');
$email    = trim($data['email'] ?? '');
$password = trim($data['password'] ?? '');

if (!$username || !$email || !$password) {
    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);
    exit;
}

/* =========================
   CHECK IF EMAIL EXISTS
   ========================= */
$checkEmail = $conn->prepare("SELECT id FROM users WHERE email = ?");
$checkEmail->bind_param("s", $email);
$checkEmail->execute();
$result = $checkEmail->get_result();

if ($result->num_rows > 0) {
    echo json_encode([
        "success" => false,
        "message" => "User already exists"
    ]);
    exit;
}

/* =========================
   HASH PASSWORD
   ========================= */
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

/* =========================
   GENERATE ACCOUNT NUMBER
   ========================= */
$accountNumber = generateAccountNumber($conn);

/* =========================
   INSERT USER
   ========================= */
$stmt = $conn->prepare(
    "INSERT INTO users (account_number, username, email, password)
     VALUES (?, ?, ?, ?)"
);

$stmt->bind_param(
    "ssss",
    $accountNumber,
    $username,
    $email,
    $hashedPassword
);

if ($stmt->execute()) {

    echo json_encode([
        "success" => true,
        "message" => "Registration successful ✅",
        "account_number" => $accountNumber,
        "starting_balance" => 50000
    ]);
    

} else {

    echo json_encode([
        "success" => false,
        "message" => "Registration failed",
        "error" => $stmt->error
    ]);
}
