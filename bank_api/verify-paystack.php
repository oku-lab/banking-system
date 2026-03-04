<?php
require_once __DIR__ . "/config/db.php";


$ref = $_GET['reference'];

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, "https://api.paystack.co/transaction/verify/$ref");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
 "Authorization: Bearer sk_test_7431f17a494baa97436298fa3dfdac2506b106b5"
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$res = json_decode(curl_exec($ch), true);

if ($res['data']['status'] == "success") {
  $amount = $res['data']['amount'] / 100;
  $user_id = $res['data']['metadata']['user_id'];

  $conn->query("
   UPDATE users SET balance = balance + $amount WHERE id='$user_id'
  ");
}
