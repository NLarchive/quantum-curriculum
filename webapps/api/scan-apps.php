<?php
/**
 * Dynamic App Scanner - Scans curriculum directory structure
 * Extracts metadata from HTML files automatically
 */

header('Content-Type: application/json');
// Hide PHP warnings from the response body (we'll return JSON errors)
ini_set('display_errors', 0);
error_reporting(E_ALL & ~E_NOTICE & ~E_WARNING);

// Compute directories
$apiDir = __DIR__; // webapps/api
$webappsDir = realpath($apiDir . '/..'); // webapps
$projectRoot = realpath($webappsDir . '/..'); // project root (d:/teach/QUANTUM)

// Get the base path to scan (support several common forms)
$requested = isset($_GET['path']) ? $_GET['path'] : '../curriculum';

// Resolve candidate paths (prefer resolving relative to webapps dir)
$candidates = [
    $webappsDir . '/' . $requested,
    $projectRoot . '/' . $requested,
    $webappsDir . '/interactive-exercises', // Default to interactive-exercises
    $requested
];

$fullPath = null;
foreach ($candidates as $c) {
    $r = realpath($c);
    if ($r && is_dir($r)) {
        $fullPath = $r;
        break;
    }
}

// Validate path is within project root for safety
if (!$fullPath || strpos($fullPath, $projectRoot) !== 0) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid path or path not found: ' . $requested]);
    exit;
}

$apps = [];

// Recursively scan for HTML files
function scanDirectory($dir, $relativePath = '') {
    global $apps;
    
    if (!is_readable($dir)) {
        return;
    }

    $files = scandir($dir);
    
    foreach ($files as $file) {
        if ($file === '.' || $file === '..') {
            continue;
        }

        $fullPath = $dir . DIRECTORY_SEPARATOR . $file;
        $relPath = $relativePath ? $relativePath . '/' . $file : $file;

        if (is_dir($fullPath)) {
            // Skip certain directories
            if (in_array($file, ['.git', '.venv', 'node_modules', '__pycache__'])) {
                continue;
            }
            scanDirectory($fullPath, $relPath);
        } elseif (strtolower(pathinfo($file, PATHINFO_EXTENSION)) === 'html') {
            // Read HTML file and extract metadata
            $metadata = extractMetadata($fullPath, $relPath);
            if ($metadata) {
                $apps[] = $metadata;
            }
        }
    }
}

// Extract metadata from HTML file
function extractMetadata($filePath, $relativePath) {
    $content = file_get_contents($filePath);
    
    if ($content === false) {
        return null;
    }

    $metadata = [
        'path' => $relativePath,
        'file' => basename($filePath),
        'title' => 'Untitled',
        'description' => ''
    ];

    // Extract title
    if (preg_match('/<title>(.*?)<\/title>/i', $content, $matches)) {
        $metadata['title'] = trim($matches[1]);
    }

    // Extract description from meta tag
    if (preg_match('/<meta\s+name="description"\s+content="(.*?)"/i', $content, $matches)) {
        $metadata['description'] = trim($matches[1]);
    }

    // If no description, try to get h1
    if (empty($metadata['description'])) {
        if (preg_match('/<h1[^>]*>(.*?)<\/h1>/i', $content, $matches)) {
            $metadata['description'] = trim(strip_tags($matches[1]));
        }
    }

    // If still no description, try p tag
    if (empty($metadata['description'])) {
        if (preg_match('/<p[^>]*>(.*?)<\/p>/i', $content, $matches)) {
            $text = trim(strip_tags($matches[1]));
            $metadata['description'] = substr($text, 0, 150);
        }
    }

    // Skip entries with no useful metadata
    if (empty($metadata['title']) && empty($metadata['description'])) {
        return null;
    }

    return $metadata;
}

// Start scanning
scanDirectory($fullPath);

// Sort apps by path
usort($apps, function($a, $b) {
    return strcmp($a['path'], $b['path']);
});

echo json_encode($apps, JSON_UNESCAPED_SLASHES);
?>
