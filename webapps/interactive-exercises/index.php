<?php
/**
 * Interactive Exercises Index
 * Server-side generator using api-exercises.php logic
 * Scans webapps/interactive-exercises directory
 */

// Ensure clean JSON responses
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
error_reporting(E_ALL);

$exercisesPath = realpath(__DIR__ . '/interactive-exercises');
if (!is_dir($exercisesPath)) {
    die('<h1>Error</h1><p>Interactive exercises directory not found</p>');
}

$apps = [];

// Recursively scan for HTML files
function scanDirectory($dir, $relativePath = '', $exclude = ['.git', '.tasks-project-state', '.DS_Store', 'backup', 'docs', 'shared', 'app-index.js', 'README.md', 'styles.css', 'tasks-project-state.json']) {
    global $apps;
    
    if (!is_readable($dir)) {
        return;
    }

    $files = @scandir($dir);
    if ($files === false) {
        return;
    }
    
    $files = array_diff($files, ['.', '..'], $exclude);

    foreach ($files as $file) {
        $fullPath = $dir . DIRECTORY_SEPARATOR . $file;
        $relPath = $relativePath ? $relativePath . '/' . $file : $file;

        if (is_dir($fullPath)) {
            if (in_array($file, ['.git', '.venv', 'node_modules', '__pycache__', '.tasks-project-state'])) {
                continue;
            }
            scanDirectory($fullPath, $relPath, $exclude);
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

// Helper functions
function escapeHtml($text) {
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}

function formatCategoryName($category) {
    $words = explode('-', $category);
    $words = array_map(function($word) {
        return ucfirst($word);
    }, $words);
    return implode(' ', $words);
}

function getCategoryFromPath($path) {
    $parts = array_filter(explode('/', $path));
    return reset($parts) ?: 'other';
}

// Scan the curriculum directory
scanDirectory($exercisesPath);

// Organize by category
$organized = [];
foreach ($apps as $app) {
    $category = getCategoryFromPath($app['path']);
    if (!isset($organized[$category])) {
        $organized[$category] = [];
    }
    $organized[$category][] = $app;
}

// Sort categories
ksort($organized);

// Sort apps within each category
foreach ($organized as &$categoryApps) {
    usort($categoryApps, function($a, $b) {
        return strcmp($a['path'], $b['path']);
    });
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Interactive Quantum Computing Curriculum Exercises">
    <title>Quantum Computing - Interactive Exercises</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #f5f5f5;
            color: #333;
            line-height: 1.6;
        }

        header {
            background: #fff;
            border-bottom: 1px solid #ddd;
            padding: 2rem;
            text-align: center;
        }

        h1 {
            font-size: 2rem;
            margin-bottom: 0.5rem;
        }

        .subtitle {
            color: #666;
            font-size: 1rem;
        }

        main {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
        }

        .category {
            margin-bottom: 3rem;
        }

        .category-title {
            font-size: 1.5rem;
            margin-bottom: 1.5rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #007bff;
            color: #007bff;
        }

        .apps-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 1.5rem;
        }

        .app-card {
            background: #fff;
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 1.5rem;
            text-decoration: none;
            color: #333;
            transition: all 0.2s ease;
            display: flex;
            flex-direction: column;
        }

        .app-card:hover {
            border-color: #007bff;
            box-shadow: 0 2px 8px rgba(0, 123, 255, 0.15);
            transform: translateY(-2px);
        }

        .app-title {
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
            color: #007bff;
        }

        .app-description {
            font-size: 0.9rem;
            color: #666;
            flex-grow: 1;
            margin-bottom: 1rem;
            line-height: 1.5;
        }

        .app-link {
            display: inline-block;
            background: #007bff;
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 3px;
            text-decoration: none;
            font-size: 0.9rem;
            transition: background 0.2s ease;
            align-self: flex-start;
        }

        .app-card:hover .app-link {
            background: #0056b3;
        }

        .error {
            background: #f8d7da;
            color: #721c24;
            padding: 1rem;
            border-radius: 4px;
            margin: 1rem 0;
        }

        .stats {
            background: #f0f0f0;
            padding: 1rem;
            border-radius: 4px;
            margin-bottom: 2rem;
            font-size: 0.9rem;
            color: #666;
        }

        footer {
            background: #fff;
            border-top: 1px solid #ddd;
            padding: 2rem;
            text-align: center;
            color: #666;
            margin-top: 3rem;
            font-size: 0.9rem;
        }

        @media (max-width: 768px) {
            h1 {
                font-size: 1.5rem;
            }

            .apps-grid {
                grid-template-columns: 1fr;
            }

            main {
                padding: 1rem;
            }

            header {
                padding: 1rem;
            }
        }
    </style>
</head>
<body>
    <header>
        <h1>Quantum Computing</h1>
        <p class="subtitle">Interactive Curriculum Exercises</p>
    </header>

    <main>
        <?php if (empty($organized)): ?>
            <div class="error">
                <strong>No exercises found.</strong> Please check that the interactive-exercises directory exists and contains HTML files with proper metadata.
            </div>
        <?php else: ?>
            <div class="stats">
                <strong><?php echo count($apps); ?> exercises</strong> across <strong><?php echo count($organized); ?> categories</strong>
            </div>

            <?php foreach ($organized as $category => $categoryApps): ?>
                <div class="category">
                    <h2 class="category-title"><?php echo escapeHtml(formatCategoryName($category)); ?></h2>
                    <div class="apps-grid">
                        <?php foreach ($categoryApps as $app): ?>
                            <a href="interactive-exercises/<?php echo escapeHtml($app['path']); ?>" class="app-card" target="_blank" rel="noopener">
                                <div class="app-title"><?php echo escapeHtml($app['title']); ?></div>
                                <div class="app-description"><?php echo escapeHtml($app['description']); ?></div>
                                <span class="app-link">Open Exercise →</span>
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>
            <?php endforeach; ?>
        <?php endif; ?>
    </main>

    <footer>
        <p>&copy; 2025 Quantum Computing Curriculum | <?php echo count($apps); ?> interactive exercises available</p>
    </footer>
</body>
</html>
