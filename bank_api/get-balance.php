<?php
// require_once __DIR__ . "/config/db.php";
// $user_id = $_GET['user_id'];
// $result = $conn->query(
//   "SELECT balance FROM users WHERE id='$user_id'"
// );
// $row = $result->fetch_assoc();
// echo json_encode($row);
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit(0);
}

include __DIR__ . "/config/db.php";

// $user_id = $_GET['user_id'] ?? null;

// if (!$user_id) {
//     echo json_encode(["balance" => "0.00"]);
//     exit;
// }

// $stmt = $conn->prepare("SELECT balance FROM users WHERE id = ?");
// $stmt->bind_param("i", $user_id);
// $stmt->execute();
// $result = $stmt->get_result();

// if ($result->num_rows > 0) {
//     $row = $result->fetch_assoc();
//     echo json_encode(["balance" => $row['balance']]);
// } else {
//     echo json_encode(["balance" => "0.00"]);
// }

// $stmt->close();
// $conn->close();
// $user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : 0;

// if ($user_id <= 0) {
//     echo json_encode(["balance" => "0.00"]);
//     exit;
// }

// /* CALCULATE BALANCE FROM TRANSACTIONS */
// $stmt = $conn->prepare("
//     SELECT 
//         COALESCE(SUM(CASE WHEN LOWER(type)='credit' THEN amount ELSE 0 END),0) -
//         COALESCE(SUM(CASE WHEN LOWER(type)='debit' THEN amount ELSE 0 END),0)
//     AS balance
//     FROM transactions
//     WHERE user_id = ?
// ");

// $stmt->bind_param("i", $user_id);
// $stmt->execute();
// $result = $stmt->get_result();
// $row = $result->fetch_assoc();

// echo json_encode([
//     "balance" => number_format((float)$row['balance'], 2, '.', '')
// ]);

// $stmt->close();
// $conn->close(); 
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

require __DIR__ . "/config/db.php";

$user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : 0;

if ($user_id <= 0) {
    echo json_encode(["balance" => "0.00"]);
    exit;
}

$stmt = $conn->prepare("SELECT balance FROM users WHERE id = ?");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();
$row = $result->fetch_assoc();

echo json_encode([
    "balance" => number_format((float)$row['balance'], 2, '.', '')
]);

$stmt->close();
$conn->close();
?>