<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

require "../config/db.php";

$data = json_decode(file_get_contents("php://input"), true);

$username = trim($data["username"] ?? "");
$password = trim($data["password"] ?? "");

if ($username === "" || $password === "") {
  echo json_encode([
    "success" => false,
    "message" => "All fields are required"
  ]);
  exit;
}

$stmt = $conn->prepare("SELECT id, username, password FROM users WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
  echo json_encode([
    "success" => false,
    "message" => "Username not found"
  ]);
  exit;
}

$user = $result->fetch_assoc();

if (!password_verify($password, $user["password"])) {
  echo json_encode([
    "success" => false,
    "message" => "Incorrect password"
  ]);
  exit;
}

echo json_encode([
  "success" => true,
  "message" => "Login successful",
  "user" => [
    "id" => $user["id"],
    "username" => $username
  ]
]);
                                                                                   