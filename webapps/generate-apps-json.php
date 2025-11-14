<?php
/**
 * Generate static apps.json file for offline/local use
 * Run this once to create a JSON file that index.html can load locally
 */

// Reuse the scanning logic from index.php
$basePath = __DIR__ . '/../curriculum';
$apps = [];

// Recursively scan for HTML files
function scanDirectory($dir, $relativePath = '') {
    global $apps;

    if (!is_readable($dir)) {
        return;
    }

    $files = @scandir($dir);
    if ($files === false) {
        return;
    }

    foreach ($files as $file) {
        if ($file === '.' || $file === '..') {
            continue;
        }

        $fullPath = $dir . DIRECTORY_SEPARATOR . $file;
        $relPath = $relativePath ? $relativePath . '/' . $file : $file;

        if (is_dir($fullPath)) {
            if (in_array($file, ['.git', '.venv', 'node_modules', '__pycache__', '.tasks-project-state'])) {
                continue;
            }
            scanDirectory($fullPath, $relPath);
        } elseif (strtolower(pathinfo($file, PATHINFO_EXTENSION)) === 'html') {
            $metadata = extractMetadata($fullPath, $relPath);
            if ($metadata) {
                $apps[] = $metadata;
            }
        }
    }
}

// Extract metadata from HTML file
function extractMetadata($filePath, $relativePath) {
    $content = @file_get_contents($filePath);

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

// Scan and generate JSON
scanDirectory($basePath);

// Sort apps by path
usort($apps, function($a, $b) {
    return strcmp($a['path'], $b['path']);
});

// Write to apps.json
$jsonFile = __DIR__ . '/apps.json';
$json = json_encode($apps, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

if (file_put_contents($jsonFile, $json)) {
    echo "✅ Generated apps.json with " . count($apps) . " exercises\n";
    echo "File: $jsonFile\n";
} else {
    echo "❌ Failed to write apps.json\n";
}

// Also output to console
echo "\nJSON Content:\n";
echo $json;
?>