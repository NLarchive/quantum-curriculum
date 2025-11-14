<?php
/**
 * Unified Quantum Computing Curriculum & Exercises Navigator (Root)
 * Combines curriculum (MD) and interactive exercises (HTML) in single interface
 * Located at: index.php (root)
 * Backend API: index/api.php
 */

// Ensure errors are not printed as HTML
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
error_reporting(E_ALL);

// Paths
$baseDir = dirname(__FILE__);
$curriculumPath = realpath($baseDir . '/curriculum');
$exercisesPath = realpath($baseDir . '/webapps/interactive-exercises');

// Include Parsedown for markdown rendering
$parsedownFile = $baseDir . '/webpage/Parsedown.php';
if (!file_exists($parsedownFile)) {
    die('Error: Parsedown.php not found at ' . htmlspecialchars($parsedownFile));
}
require_once $parsedownFile;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Quantum Computing - Curriculum & Exercises</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">
    <link rel="stylesheet" href="webpage/styles.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js"></script>
    <style>
        /* Custom styles for unified interface */
        .nav-type-badge {
            display: inline-block;
            font-size: 0.65em;
            padding: 2px 6px;
            border-radius: 3px;
            margin-left: 8px;
            font-weight: 600;
            text-transform: uppercase;
        }
        
        .nav-type-badge.curriculum {
            background: rgba(102, 126, 234, 0.3);
            color: #667eea;
        }
        
        .nav-type-badge.exercise {
            background: rgba(118, 75, 162, 0.3);
            color: #764ba2;
        }
        
        .content-type-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid #e0e0e0;
        }
        
        .content-type-header .icon {
            font-size: 1.5em;
            color: #667eea;
        }
        
        .content-type-header.exercise .icon {
            color: #764ba2;
        }
        
        .content-type-header h1 {
            margin: 0;
            font-size: 1.5em;
        }
        
        .iframe-container {
            width: 100%;
            height: 100%;
            border: none;
            overflow: auto;
            -webkit-overflow-scrolling: touch;
            touch-action: pan-y;
        }
        
        .loading-state {
            text-align: center;
            padding: 40px 20px;
            color: #666;
        }
        
        .loading-state i {
            font-size: 3em;
            margin-bottom: 20px;
            color: #667eea;
        }
        
        .error-state {
            padding: 20px;
            background: #fee;
            border: 1px solid #fcc;
            border-radius: 4px;
            color: #c33;
        }
        
        .error-state h2 {
            margin-top: 0;
        }
        
        /* Exercise full-screen styling */
        #content html, #content body {
            height: 100%;
            margin: 0;
            padding: 0;
        }
        
        /* Skip link for accessibility */
        .skip-link {
            position: absolute;
            top: -40px;
            left: 6px;
            background: #000;
            color: #fff;
            padding: 8px;
            text-decoration: none;
            z-index: 10000;
            border-radius: 4px;
        }
        
        .skip-link:focus {
            top: 6px;
        }
    </style>
</head>
<body>
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <div class="sidebar" id="sidebar" role="navigation" aria-label="Site navigation">
        <div class="sidebar-header">
            <h1><i class="fas fa-atom"></i> Quantum Computing</h1>
            <p>Zero to Senior Architect</p>
        </div>
        <div class="search-box">
            <input type="text" id="searchInput" placeholder="Search..." aria-label="Search curriculum and exercises" />
        </div>
        
        <div class="sidebar-nav" id="sidebarNav" role="navigation" aria-label="Main navigation">
            <!-- Dynamically populated with curriculum and exercises -->
        </div>
    </div>

    <div class="main-container">
        <div class="topbar">
            <button class="toggle-sidebar" id="toggleSidebar" aria-label="Toggle navigation sidebar" aria-expanded="false"><i class="fas fa-bars"></i></button>
            <div class="breadcrumb" id="breadcrumb" aria-label="Breadcrumb navigation">
                <!-- Dynamically populated -->
            </div>
        </div>
        <div class="content-area">
            <main class="content" id="content" role="main">
                <div class="empty-state" id="main-content">
                    <div class="empty-state-icon"><i class="fas fa-book"></i></div>
                    <h2>Welcome to Quantum Computing Curriculum</h2>
                    <p>Select a chapter from the sidebar to begin learning</p>
                </div>
            </main>
        </div>
    </div>

    <script>
        // Configuration
        const baseUrl = '<?php echo str_replace('\\', '/', $baseDir); ?>';
        
        let fileStructure = {};
        let currentPath = null;
        let currentType = null; // 'curriculum' or 'exercise'

        // ============ INITIALIZATION ============
        window.addEventListener('DOMContentLoaded', () => {
            initializeSidebar();
            // Load the root README.md as the default landing page for the unified navigator
            loadContent('README.md', 'local');
        });

        // ============ SIDEBAR MANAGEMENT ============
        async function initializeSidebar() {
            try {
                const response = await fetch('index/api.php?action=getStructure');
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                const structure = await response.json();
                if (!structure.success) {
                    throw new Error(structure.error || 'Failed to load structure');
                }
                fileStructure = structure.data;
                buildSidebar(structure.data);
            } catch (error) {
                console.error('Error loading structure:', error);
                const navContainer = document.getElementById('sidebarNav');
                navContainer.innerHTML = '<div style="padding: 20px; color: #ff6b6b;"><i class="fas fa-exclamation-triangle"></i> Failed to load content index</div>';
            }
        }

        function buildSidebar(structure) {
            const navContainer = document.getElementById('sidebarNav');
            navContainer.innerHTML = '';
            
            // Group items by type: curriculum and exercises
            const curriculumItems = [];
            const exerciseItems = [];
            
            structure.forEach(item => {
                if (item.type === 'curriculum') {
                    curriculumItems.push(item);
                } else if (item.type === 'exercise') {
                    exerciseItems.push(item);
                }
            });
            
            // Build curriculum section (collapsible)
            if (curriculumItems.length > 0) {
                const currSection = document.createElement('div');
                currSection.style.marginBottom = '10px';
                
                const currHeader = document.createElement('div');
                currHeader.className = 'nav-folder';
                currHeader.style.marginLeft = '15px';
                currHeader.style.marginTop = '15px';
                currHeader.style.marginBottom = '10px';
                currHeader.innerHTML = '<i class="fas fa-book"></i> Curriculum <span class="nav-folder-icon" style="float: right;"><i class="fas fa-chevron-right"></i></span>';
                currHeader.setAttribute('aria-expanded', 'true');
                currHeader.setAttribute('aria-label', 'Curriculum sections');
                currHeader.setAttribute('role', 'button');
                currHeader.setAttribute('tabindex', '0');
                
                const currContent = document.createElement('div');
                currContent.className = 'nav-subfolder open';
                
                curriculumItems.forEach(item => {
                    if (item.isFolder) {
                        currContent.appendChild(createFolderElement(item, 'curriculum'));
                    } else {
                        currContent.appendChild(createFileElement(item, 'curriculum'));
                    }
                });
                
                // Click to collapse/expand
                function toggleCurriculum(e) {
                    e.stopPropagation();
                    currHeader.classList.toggle('open');
                    currContent.classList.toggle('open');
                    const isExpanded = currHeader.classList.contains('open');
                    currHeader.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
                }

                currHeader.addEventListener('click', toggleCurriculum);
                currHeader.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleCurriculum(e);
                    }
                });
                
                currSection.appendChild(currHeader);
                currSection.appendChild(currContent);
                navContainer.appendChild(currSection);
            }
            
            // Build exercises section (collapsible)
            if (exerciseItems.length > 0) {
                const exerSection = document.createElement('div');
                exerSection.style.borderTop = '1px solid rgba(255,255,255,0.2)';
                exerSection.style.paddingTop = '10px';
                exerSection.style.marginTop = '10px';
                
                const exerHeader = document.createElement('div');
                exerHeader.className = 'nav-folder';
                exerHeader.style.marginLeft = '15px';
                exerHeader.style.marginTop = '10px';
                exerHeader.style.marginBottom = '10px';
                exerHeader.innerHTML = '<i class="fas fa-flask"></i> Interactive Exercises <span class="nav-folder-icon" style="float: right;"><i class="fas fa-chevron-right"></i></span>';
                exerHeader.setAttribute('aria-expanded', 'true');
                exerHeader.setAttribute('aria-label', 'Interactive exercises');
                exerHeader.setAttribute('role', 'button');
                exerHeader.setAttribute('tabindex', '0');
                
                const exerContent = document.createElement('div');
                exerContent.className = 'nav-subfolder open';
                
                exerciseItems.forEach(item => {
                    if (item.isFolder) {
                        exerContent.appendChild(createFolderElement(item, 'exercise'));
                    } else {
                        exerContent.appendChild(createFileElement(item, 'exercise'));
                    }
                });
                
                // Click to collapse/expand
                function toggleExercises(e) {
                    e.stopPropagation();
                    exerHeader.classList.toggle('open');
                    exerContent.classList.toggle('open');
                    const isExpanded = exerHeader.classList.contains('open');
                    exerHeader.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
                }

                exerHeader.addEventListener('click', toggleExercises);
                exerHeader.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExercises(e);
                    }
                });
                
                exerSection.appendChild(exerHeader);
                exerSection.appendChild(exerContent);
                navContainer.appendChild(exerSection);
            }
        }

        function createFolderElement(folder, type) {
            const div = document.createElement('div');
            div.className = 'nav-item';
            
            const header = document.createElement('div');
            header.className = 'nav-folder';
            header.innerHTML = `${folder.name} <span class="nav-folder-icon"><i class="fas fa-chevron-right"></i></span>`;
            header.dataset.type = type;
            header.setAttribute('aria-expanded', 'false');
            header.setAttribute('aria-label', `Expand ${folder.name} section`);
            header.setAttribute('role', 'button');
            header.setAttribute('tabindex', '0');
            
            const subfolder = document.createElement('div');
            subfolder.className = 'nav-subfolder';
            
            if (folder.children && Array.isArray(folder.children)) {
                folder.children.forEach(child => {
                    if (child.isFolder) {
                        subfolder.appendChild(createFolderElement(child, type));
                    } else {
                        subfolder.appendChild(createFileElement(child, type));
                    }
                });
            }
            
            // Handle both click and touch for better mobile responsiveness
            function toggleFolder(e) {
                e.stopPropagation();
                e.preventDefault();
                header.classList.toggle('open');
                subfolder.classList.toggle('open');
                const isExpanded = header.classList.contains('open');
                header.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
                header.setAttribute('aria-label', isExpanded ? `Collapse ${folder.name} section` : `Expand ${folder.name} section`);
            }
            
            header.addEventListener('click', toggleFolder);
            header.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFolder(e);
                }
            });
            
            div.appendChild(header);
            div.appendChild(subfolder);
            
            return div;
        }

        function createFileElement(file, type) {
            const div = document.createElement('div');
            div.className = 'nav-item nav-subitem';
            
            const link = document.createElement('a');
            link.className = 'nav-link';
            link.textContent = file.name;
            link.dataset.type = type;
            link.setAttribute('role', 'button');
            link.setAttribute('tabindex', '0');
            link.setAttribute('aria-label', `Load ${file.name}`);
            
            function handleClick(e) {
                e.preventDefault();
                loadContent(file.path, type);
                
                // Update active state
                document.querySelectorAll('.nav-link').forEach(el => {
                    el.classList.remove('active');
                });
                link.classList.add('active');
                
                // Close sidebar on mobile
                if (window.innerWidth < 768) {
                    document.getElementById('sidebar').classList.remove('open');
                }
            }
            
            link.addEventListener('click', handleClick);
            link.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleClick(e);
                }
            });
            
            div.appendChild(link);
            return div;
        }

        // ============ CONTENT LOADING ============
        async function loadContent(filePath, type) {
            const contentArea = document.getElementById('content');
            currentType = type;
            currentPath = filePath;
            
            try {
                // Show loading state
                contentArea.innerHTML = '<div class="loading-state"><div><i class="fas fa-spinner fa-spin"></i></div><p>Loading content...</p></div>';
                
                const response = await fetch('index/api.php?action=getContent&file=' + encodeURIComponent(filePath) + '&type=' + encodeURIComponent(type));
                
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
                }
                
                const text = await response.text();
                
                // Try to parse JSON
                let data;
                try {
                    data = JSON.parse(text);
                } catch (jsonError) {
                    // If it's HTML (error page), show the error
                    if (text.includes('<!DOCTYPE') || text.includes('<html')) {
                        throw new Error('Server returned HTML instead of JSON. Check API response.');
                    }
                    throw new Error('Invalid JSON response: ' + text.substring(0, 100));
                }
                
                if (data.success) {
                    const fileName = filePath.split('/').pop();
                    const displayName = fileName.replace(/\.(md|html)$/, '').replace(/^\d+-/, '').replace(/-/g, ' ');
                    
                    // Add content type header for curriculum and local markdown
                    if (type === 'curriculum' || type === 'local') {
                        let contentHTML = `<div class="content-type-header"><i class="icon fas fa-book"></i><h1>${escapeHtml(displayName)}</h1></div>`;
                        contentHTML += data.html;
                        contentArea.innerHTML = contentHTML;
                        
                        // Render KaTeX for markdown content
                        if (window.renderMathInElement) {
                            window.renderMathInElement(contentArea, {
                                delimiters: [
                                    {left: '$$', right: '$$', display: true},
                                    {left: '$', right: '$', display: false}
                                ]
                            });
                        }
                    } else if (type === 'exercise') {
                        // For exercises, render HTML directly (full content area)
                        contentArea.innerHTML = data.html;
                    }
                    
                    updateBreadcrumb(filePath, type);
                } else {
                    contentArea.innerHTML = `<div class="error-state"><h2><i class="fas fa-exclamation-circle"></i> Error</h2><p>${escapeHtml(data.error || 'Unknown error')}</p></div>`;
                }
            } catch (error) {
                console.error('Error loading content:', error);
                contentArea.innerHTML = `<div class="error-state"><h2><i class="fas fa-exclamation-circle"></i> Error</h2><p>Failed to load content.</p><details><summary>Details</summary><pre>${escapeHtml(error.message)}</pre></details></div>`;
            }
        }

        function updateBreadcrumb(filePath, type) {
            const parts = filePath.split('/').filter(p => p);
            const breadcrumbEl = document.getElementById('breadcrumb');
            breadcrumbEl.innerHTML = '';
            
            // Home link
            const homeItem = document.createElement('span');
            homeItem.className = 'breadcrumb-item';
            const homeLink = document.createElement('a');
            homeLink.href = '#';
            homeLink.innerHTML = '<i class="fas fa-home"></i> Home';
            homeLink.setAttribute('aria-label', 'Go to home page');
            homeLink.addEventListener('click', (e) => {
                e.preventDefault();
                loadContent('curriculum/README.md', 'curriculum');
            });
            homeItem.appendChild(homeLink);
            breadcrumbEl.appendChild(homeItem);
            
            let currentPath = '';
            parts.forEach((part, index) => {
                currentPath += (currentPath ? '/' : '') + part;
                const isLast = index === parts.length - 1;
                
                const separator = document.createElement('span');
                separator.className = 'breadcrumb-separator';
                separator.textContent = '/';
                breadcrumbEl.appendChild(separator);
                
                const item = document.createElement('span');
                if (!isLast) {
                    item.className = 'breadcrumb-item';
                    const link = document.createElement('a');
                    link.href = '#';
                    link.textContent = decodeURIComponent(part);
                    link.setAttribute('aria-label', `Navigate to ${decodeURIComponent(part)}`);
                    const pathToLoad = currentPath;
                    const typeToLoad = type;
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        loadContent(pathToLoad, typeToLoad);
                    });
                    item.appendChild(link);
                } else {
                    item.className = 'breadcrumb-item active';
                    item.textContent = decodeURIComponent(part);
                    item.setAttribute('aria-current', 'page');
                }
                breadcrumbEl.appendChild(item);
            });
        }

        // ============ UTILITY FUNCTIONS ============
        function escapeHtml(unsafe) {
            return unsafe
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#039;");
        }

        // Toggle sidebar on mobile - with touch support
        const toggleBtn = document.getElementById('toggleSidebar');
        function handleToggle(e) {
            e.preventDefault();
            document.getElementById('sidebar').classList.toggle('open');
            const isOpen = document.getElementById('sidebar').classList.contains('open');
            toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }
        toggleBtn.addEventListener('click', handleToggle);
        toggleBtn.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleToggle(e);
            }
        });

        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const navItems = document.querySelectorAll('.nav-link, .nav-folder');
            navItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (query && text.includes(query)) {
                    item.parentElement.style.display = '';
                } else if (!query) {
                    item.parentElement.style.display = '';
                }
            });
        });
    </script>
</body>
</html>
