const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const responseTime = require('./middleware/responseTime');
const fileRoutes = require('./routes/fileRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ 1. EXPRESS SETUP & MIDDLEWARE
// Middleware = Functions that run between request and response
// Order matters! Security first, then parsing, then custom middleware

// 🔒 Security Headers Middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

// ✅ 2. EXPRESS BASICS - JSON PARSING
// Parse incoming JSON and URL-encoded data
app.use(express.json()); // parse JSON body
app.use(express.urlencoded({ extended: true })); // parse form data

// ✅ 3. CUSTOM MIDDLEWARE
// Track response times and log requests
app.use(responseTime); // Track how long requests take
app.use(logger); // Log all incoming requests

// ✅ 4. HTTP METHODS DEMO
// GET - Retrieve data
app.get('/', (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>File Organizer API - Express.js Project</title>
        <link rel="stylesheet" href="/styles.css">
        <style>
            .api-container {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                padding: 20px;
            }
            .api-box {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                border-radius: 20px;
                padding: 40px;
                max-width: 800px;
                width: 100%;
                text-align: center;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            }
            .file-icon {
                font-size: 4rem;
                margin-bottom: 20px;
                display: block;
            }
            .endpoints-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 20px;
                margin: 30px 0;
            }
            .endpoint-card {
                background: rgba(255, 255, 255, 0.1);
                padding: 20px;
                border-radius: 15px;
                text-align: left;
                border-left: 4px solid #667eea;
            }
            .endpoint-method {
                font-weight: bold;
                color: #667eea;
                margin-bottom: 10px;
            }
            .endpoint-path {
                font-family: monospace;
                background: rgba(0, 0, 0, 0.3);
                padding: 5px 10px;
                border-radius: 5px;
                margin: 5px 0;
            }
            .endpoint-desc {
                color: rgba(255, 255, 255, 0.8);
                font-size: 14px;
            }
            .organize-link {
                display: inline-block;
                background: linear-gradient(45deg, #667eea, #764ba2);
                color: white;
                text-decoration: none;
                padding: 15px 30px;
                border-radius: 25px;
                font-size: 18px;
                font-weight: bold;
                margin: 20px 0;
                transition: all 0.3s ease;
            }
            .organize-link:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
            }
        </style>
    </head>
    <body>
        <div class="api-container">
            <div class="api-box">
                <span class="file-icon">📁</span>
                <h1>File Organizer API</h1>
                <p class="subtitle">Express.js Project - Complete API Documentation</p>
                
                <a href="/organize" class="organize-link">📁 Open File Organizer</a>
                
                <div class="endpoints-grid">
                    <div class="endpoint-card">
                        <div class="endpoint-method">GET /organize</div>
                        <div class="endpoint-path">/organize</div>
                        <div class="endpoint-desc">File organizer web interface</div>
                    </div>
                    <div class="endpoint-card">
                        <div class="endpoint-method">POST /api/files/organize</div>
                        <div class="endpoint-path">/api/files/organize</div>
                        <div class="endpoint-desc">Organize files by type</div>
                    </div>
                    <div class="endpoint-card">
                        <div class="endpoint-method">GET /api/files/categories</div>
                        <div class="endpoint-path">/api/files/categories</div>
                        <div class="endpoint-desc">Get file categories</div>
                    </div>
                    <div class="endpoint-card">
                        <div class="endpoint-method">GET /api/files/statistics</div>
                        <div class="endpoint-path">/api/files/statistics</div>
                        <div class="endpoint-desc">Get file statistics</div>
                    </div>
                    <div class="endpoint-card">
                        <div class="endpoint-method">POST /api/test</div>
                        <div class="endpoint-path">/api/test</div>
                        <div class="endpoint-desc">Test POST method</div>
                    </div>
                    <div class="endpoint-card">
                        <div class="endpoint-method">GET /api/user/:id</div>
                        <div class="endpoint-path">/api/user/123</div>
                        <div class="endpoint-desc">Test route parameters</div>
                    </div>
                    <div class="endpoint-card">
                        <div class="endpoint-method">GET /api/search</div>
                        <div class="endpoint-path">/api/search?q=files&type=pdf</div>
                        <div class="endpoint-desc">Test query strings</div>
                    </div>
                </div>
                
                <div class="nav-links">
                    <a href="/organize">📁 File Organizer</a>
                    <a href="/api/test">Test POST</a>
                    <a href="/api/user/123">Test Params</a>
                    <a href="/api/search?q=files&type=pdf">Test Query</a>
                </div>
            </div>
        </div>
    </body>
    </html>
  `;
  res.send(html);
});

// POST - Create/Submit data
app.post('/api/test', (req, res) => {
  res.json({ message: 'POST received', data: req.body });
});

// PUT - Update data
app.put('/api/test/:id', (req, res) => {
  res.json({ message: `PUT on ${req.params.id}`, data: req.body });
});

// DELETE - Remove data
app.delete('/api/test/:id', (req, res) => {
  res.json({ message: `DELETE on ${req.params.id}` });
});

// ✅ 5. ROUTE PARAMETERS & QUERY STRINGS
// Route params: /user/123 -> req.params.id = "123"
app.get('/api/user/:id', (req, res) => {
  res.json({ userId: req.params.id, message: 'User route with params' });
});

// Query strings: /search?q=files&type=pdf -> req.query.q = "files"
app.get('/api/search', (req, res) => {
  const { q, type } = req.query;
  res.json({ search: q, type, message: 'Search with query strings' });
});

// ✅ 6. STATIC FILES & HTML RESPONSES
// Serve static files (CSS, JS, images)
app.use(express.static('public'));

// ✅ 7. FILE ORGANIZER ROUTES
// Use modular routing - separate route files for better organization
app.use('/api/files', fileRoutes);

// ✅ MAIN FILE ORGANIZER INTERFACE
// Direct route to the file organizer (easier access)
app.get('/organize', (req, res) => {
  const fileController = require('./controllers/fileController');
  fileController.getFileOrganizer(req, res);
});

// ✅ 8. ERROR HANDLING MIDDLEWARE
// 404 - Route not found (must be last before error handler)
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// 500 - Server error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

// ✅ 9. SERVER STARTUP
app.listen(PORT, () => {
  console.log(`🚀 File Organizer API running on http://localhost:${PORT}`);
  console.log(`📁 Organize files: http://localhost:${PORT}/organize`);
  console.log(`📊 API endpoints: http://localhost:${PORT}/`);
}); 