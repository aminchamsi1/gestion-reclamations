<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");
$host="localhost"; $user="root"; $pass=""; $db="gestion_reclamation";
$conn=new mysqli($host,$user,$pass,$db);
if($conn->connect_error){ http_response_code(500); echo json_encode(["success"=>false]); exit; }

$idR = intval($_POST['idR'] ?? 0);
$objet = $_POST['objet'] ?? '';
$service = $_POST['service'] ?? '';

if($idR && $objet && $service){
    $sql="UPDATE reclamation SET objet=?, service=? WHERE idR=?";
    $stmt=$conn->prepare($sql);
    $stmt->bind_param("ssi",$objet,$service,$idR);
    if($stmt->execute()){ echo json_encode(["success"=>true]); }
    else { http_response_code(400); echo json_encode(["success"=>false]); }
    $stmt->close();
}else{
    http_response_code(400);
    echo json_encode(["success"=>false,"error"=>"Champs manquants"]);
}

$conn->close();
