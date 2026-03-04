<?php
header("Content-Type: application/json");

$input = json_decode(file_get_contents("php://input"), true);
$reference = $input['reference'];

$secretKey = "sk_test_7431f17a494baa97436298fa3dfdac2506b106b5"; // SECRET KEY (PHP ONLY)

$curl = curl_init();
curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.paystack.co/transaction/verify/$reference",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    "Authorization: Bearer $secretKey"
  ]
]);

$response = curl_exec($curl);
curl_close($curl);

$result = json_decode($response, true);

if ($result['status'] && $result['data']['status'] === "success") {
  // ✅ SAVE TRANSACTION TO DATABASE
  // ✅ UPDATE USER BALANCE
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false]);
}
