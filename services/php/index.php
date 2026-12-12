<?php
require __DIR__ . '/vendor/autoload.php';

use Symfony\Component\HttpFoundation\IpUtils;
use Symfony\Component\HttpFoundation\Request;

function mayReadInternalStatus(Request $request): bool {
    Request::setTrustedProxies([$request->server->get('REMOTE_ADDR')], Request::HEADER_X_FORWARDED_FOR);
    return IpUtils::checkIp($request->getClientIp(), '10.0.0.0/8');
}

if (realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    $allowed = mayReadInternalStatus(Request::createFromGlobals());
    http_response_code($allowed ? 200 : 403);
    header('Content-Type: application/json');
    echo json_encode($allowed ? ['status' => 'ready', 'queue' => 'internal'] : ['error' => 'forbidden']);
}
