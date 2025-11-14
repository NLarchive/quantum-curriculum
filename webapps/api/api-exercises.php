<?php
/**
 * API Backend for Interactive Exercises
 * Handles HTML structure scanning and content delivery
 * Separate from curriculum markdown API
 */

// Ensure errors are not printed as HTML (so responses stay valid JSON)
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');

$action = $_GET['action'] ?? 'getStructure';
$exercisesPath = realpath(dirname(__FILE__) . '/../interactive-exercises');

if (!is_dir($exercisesPath)) {
    die(json_encode(['success' => false, 'error' => 'Exercises directory not found at: ' . (dirname(__FILE__) . '/../interactive-exercises')]));
}

switch ($action) {
    case 'getStructure':
        echo json_encode(getStructure($exercisesPath));
        break;
    
    case 'getContent':
        $file = $_GET['file'] ?? '';
        
        // Validate file parameter
        if (empty($file)) {
            echo json_encode(['success' => false, 'error' => 'File path required']);
            exit;
        }
        
        // Check path length
        if (strlen($file) > 500) {
            echo json_encode(['success' => false, 'error' => 'Path exceeds maximum length']);
            exit;
        }
        
        // Prevent absolute paths and directory traversal
        if (strpos($file, ':') !== false || strpos($file, '\\') !== false || strpos($file, '..') !== false) {
            echo json_encode(['success' => false, 'error' => 'Invalid file path']);
            exit;
        }
        
        echo json_encode(getContent($file));
        break;
    
    default:
        echo json_encode(['success' => false, 'error' => 'Unknown action']);
}

/**
 * Recursively scan exercises directory and return structure with metadata
 */
function getStructure($path, $exclude = ['.git', '.tasks-project-state', '.DS_Store', 'backup', 'docs', 'shared', 'app-index.js', 'README.md', 'styles.css', 'tasks-project-state.json'], $root = null) {
    $items = [];

    if ($root === null) {
        $root = realpath(dirname(__FILE__) . '/../interactive-exercises');
    }

    if (!is_dir($path)) {
        return $items;
    }

    $files = scandir($path);
    $files = array_diff($files, ['.', '..'], $exclude);

    // Sort: folders first, then files
    usort($files, function($a, $b) use ($path) {
        $aIsDir = is_dir($path . '/' . $a);
        $bIsDir = is_dir($path . '/' . $b);
        if ($aIsDir != $bIsDir) {
            return $bIsDir ? 1 : -1;
        }
        return strcasecmp($a, $b);
    });

    foreach ($files as $file) {
        $fullPath = $path . '/' . $file;
        $fullPath = realpath($fullPath) ?: $fullPath;

        // Compute relative path
        $rel = '';
        $rootNormalized = str_replace('\\', '/', $root);
        $fullNormalized = str_replace('\\', '/', $fullPath);
        if (strpos($fullNormalized, $rootNormalized) === 0) {
            $rel = ltrim(substr($fullNormalized, strlen($rootNormalized)), '/');
            $rel = rtrim($rel, '/');
        } else {
            $rel = basename($fullPath);
        }

        if (is_dir($fullPath)) {
            // Skip hidden directories
            if (substr($file, 0, 1) === '.') {
                continue;
            }

            $item = [
                'type' => 'folder',
                'name' => formatFolderName($file),
                'path' => $rel,
                'children' => getStructure($fullPath, $exclude, $root)
            ];
        } else {
            // Only include HTML files
            if (strtolower(pathinfo($file, PATHINFO_EXTENSION)) === 'html') {
                $metadata = extractHtmlMetadata($fullPath);
                $item = [
                    'type' => 'file',
                    'name' => $metadata['title'] ?? formatFileName($file),
                    'path' => $rel,
                    'title' => $metadata['title'] ?? 'Untitled',
                    'description' => $metadata['description'] ?? ''
                ];
            } else {
                continue;
            }
        }

        $items[] = $item;
    }

    return $items;
}

/**
 * Extract metadata from HTML file (title and description)
 */
function extractHtmlMetadata($filePath) {
    $content = @file_get_contents($filePath);
    
    if ($content === false) {
        return [];
    }

    $metadata = [
        'title' => '',
        'description' => ''
    ];

    // Extract title
    if (preg_match('/<title[^>]*>(.*?)<\/title>/i', $content, $matches)) {
        $metadata['title'] = trim($matches[1]);
    }

    // Extract description from meta tag
    if (preg_match('/<meta\s+name="description"\s+content="(.*?)"/i', $content, $matches)) {
        $metadata['description'] = trim($matches[1]);
    }

    // If no description, try to get from h1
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

    return $metadata;
}

/**
 * Format folder name for display
 */
function formatFolderName($name) {
    // Remove chapter numbers like "01-" prefix
    $name = preg_replace('/^\d+-/', '', $name);
    // Replace hyphens with spaces
    $name = str_replace('-', ' ', $name);
    // Capitalize each word
    $name = ucwords($name);
    return $name;
}

/**
 * Format file name for display
 */
function formatFileName($name) {
    // Remove .html extension
    $name = preg_replace('/\.html?$/', '', $name);
    // Remove number prefixes like "01-"
    $name = preg_replace('/^\d+-/', '', $name);
    // Replace hyphens with spaces
    $name = str_replace('-', ' ', $name);
    // Capitalize each word
    $name = ucwords($name);
    return $name;
}

/**
 * Load HTML file content (returns metadata and link)
 */
function getContent($file) {
    $exercisesPath = realpath(dirname(__FILE__) . '/../interactive-exercises');
    
    // Sanitize file path to prevent directory traversal
    $file = str_replace(['..', '\\'], ['', '/'], $file);
    $file = ltrim($file, '/');
    
    $fullPath = $exercisesPath . '/' . $file;
    $fullPath = realpath($fullPath) ?: $fullPath;

    // If the path resolves to a directory, try to serve index.html inside it
    if (is_dir($fullPath)) {
        $candidate = rtrim($fullPath, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . 'index.html';
        if (file_exists($candidate)) {
            $fullPath = realpath($candidate);
            $file = str_replace('\\', '/', substr($fullPath, strlen($exercisesPath) + 1));
        } else {
            return [
                'success' => false,
                'error' => 'Requested path is a directory and no index.html was found: ' . htmlspecialchars($file)
            ];
        }
    }

    // Verify the file is within exercises directory
    if (!$fullPath || strpos($fullPath, $exercisesPath) !== 0) {
        return [
            'success' => false,
            'error' => 'Invalid file path'
        ];
    }

    if (!file_exists($fullPath) || !is_file($fullPath)) {
        return [
            'success' => false,
            'error' => 'File not found: ' . htmlspecialchars($file)
        ];
    }
    
    if (strtolower(pathinfo($fullPath, PATHINFO_EXTENSION)) !== 'html') {
        return [
            'success' => false,
            'error' => 'Only HTML files are supported'
        ];
    }
    
    try {
        $metadata = extractHtmlMetadata($fullPath);
        
        return [
            'success' => true,
            'path' => $file,
            'title' => $metadata['title'] ?? 'Untitled',
            'description' => $metadata['description'] ?? '',
            'url' => 'interactive-exercises/' . $file
        ];
    } catch (Exception $e) {
        return [
            'success' => false,
            'error' => 'Error loading content: ' . $e->getMessage()
        ];
    }
}
?>
