// Dynamic App Scanner - reads HTML files and extracts metadata
const AppIndexer = {
    // Scan directories and extract app information from HTML files
    scanApps: async function(basePath = '../curriculum') {
        const url = 'api/scan-apps.php?path=' + encodeURIComponent(basePath);
        try {
            const response = await fetch(url);
            const text = await response.text();

            // Try parse JSON, but if server emitted HTML (errors/warnings) show raw snippet
            let data;
            try {
                data = JSON.parse(text);
            } catch (parseErr) {
                console.error('Invalid JSON response from', url, parseErr);
                const snippet = text.replace(/</g, '&lt;').slice(0, 2000);
                this.showError('Invalid server response when loading exercises. Server returned non-JSON output.\n\nPreview:\n' + snippet);
                return await this.loadLocalApps();
            }

            if (!response.ok) {
                const msg = (data && data.error) ? data.error : 'Server returned an error: ' + response.status;
                this.showError('Error loading structure: ' + msg);
                return await this.loadLocalApps();
            }

            if (data && Array.isArray(data)) {
                return data;
            }

            if (data && data.error) {
                this.showError('Error loading structure: ' + data.error);
                return await this.loadLocalApps();
            }

            this.showError('Unexpected response format from server.');
            return await this.loadLocalApps();
        } catch (error) {
            console.error('Error scanning apps:', error);
            this.showError('Failed to load exercises from server. Trying local cache...');
            return await this.loadLocalApps();
        }
    },

    // Load apps from local apps.json file (fallback)
    loadLocalApps: async function() {
        try {
            const response = await fetch('apps.json');
            if (!response.ok) {
                throw new Error('Local apps.json not found');
            }
            const data = await response.json();
            console.log('Loaded', data.length, 'apps from local cache');
            return data;
        } catch (error) {
            console.error('Error loading local apps:', error);
            this.showError('No exercises available. Please run generate-apps-json.php to create a local cache, or start a PHP server.');
            return [];
        }
    },

    // Organize apps by category
    organizeApps: function(apps) {
        const organized = {};
        
        apps.forEach(app => {
            // Extract category from path (first directory)
            const parts = app.path.split('/').filter(p => p);
            const category = parts[0] || 'other';
            
            if (!organized[category]) {
                organized[category] = [];
            }
            
            organized[category].push(app);
        });
        
        return organized;
    },

    // Format category name
    formatCategoryName: function(category) {
        return category
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    },

    // Display apps organized by category
    displayApps: function(organized) {
        const container = document.getElementById('content');
        
        if (Object.keys(organized).length === 0) {
            container.innerHTML = '<div class="error">No exercises found. Please check the curriculum directory.</div>';
            return;
        }

        let html = '';

        Object.keys(organized).sort().forEach(category => {
            const apps = organized[category];
            html += `
                <div class="category">
                    <h2 class="category-title">${this.formatCategoryName(category)}</h2>
                    <div class="apps-grid">
                        ${apps.map(app => this.createAppCard(app)).join('')}
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;
    },

    // Create a single app card
    createAppCard: function(app) {
        const title = app.title || 'Untitled';
        const desc = app.description || 'Interactive exercise';
        const path = app.path;

        return `
            <a href="${path}" class="app-card">
                <div class="app-title">${this.escapeHtml(title)}</div>
                <div class="app-description">${this.escapeHtml(desc)}</div>
                <span class="app-link">Open Exercise</span>
            </a>
        `;
    },

    // Escape HTML to prevent XSS
    escapeHtml: function(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    // Show error message
    showError: function(message) {
        const container = document.getElementById('content');
        container.innerHTML = `<div class="error">${this.escapeHtml(message)}</div>`;
    },

    // Provide server-run instructions when opened via file://
    getServerInstructions: function() {
        return [
            'This page can work locally or with a server.',
            '',
            'Option 1 - Use local cache (recommended for offline):',
            '• Run: php generate-apps-json.php',
            '• Then refresh this page',
            '',
            'Option 2 - Run PHP server (for live scanning):',
            '• Run: php -S localhost:8000 -t .',
            '• Open: http://localhost:8000/index.html',
            '',
            'Option 3 - Use server-side version:',
            '• Open: index.php (requires PHP server)',
        ].join('\n');
    },

    // Initialize and populate the index
    init: async function() {
        // If loaded via file:// the browser will block fetch requests to run API
        const isFileProtocol = (location.protocol === 'file:' || location.origin === 'null');
        if (isFileProtocol) {
            const container = document.getElementById('content');
            container.innerHTML = `<div class="error"><strong>Local file detected.</strong> The index needs to run via HTTP so the PHP scanner can execute.<pre style="white-space:pre-wrap;margin-top:.5rem;padding:.5rem;background:#fff;border:1px solid #ddd;border-radius:4px;color:#111;font-size:.9rem;">${this.escapeHtml(this.getServerInstructions())}</pre></div>`;
            return;
        }

        const apps = await this.scanApps();
        const organized = this.organizeApps(apps);
        this.displayApps(organized);
    }
};

// Auto-initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    AppIndexer.init();
});
