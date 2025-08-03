 
const fs = require('fs');
const path = require('path');

// ✅ NODE.JS MODULES CONCEPTS
// fs = File System module for reading/writing files
// path = Path module for handling file/directory paths

// ✅ SWITCH CASE LOGIC
// Categorize files by extension using switch statements
const getFileCategory = (ext) => {
  switch (ext.toLowerCase()) {
    case '.jpg': case '.jpeg': case '.png': case '.gif': case '.svg': case '.webp': return 'images';
    case '.doc': case '.docx': case '.txt': case '.rtf': return 'documents';
    case '.pdf': return 'pdfs';
    case '.xls': case '.xlsx': case '.csv': return 'sheets';
    case '.ppt': case '.pptx': return 'slides';
    case '.mp4': case '.avi': case '.mov': case '.mkv': return 'videos';
    case '.mp3': case '.wav': case '.flac': case '.aac': return 'audio';
    case '.exe': case '.msi': case '.dmg': return 'downloads';
    case '.zip': case '.rar': case '.7z': return 'archives';
    case '.js': case '.py': case '.java': case '.cpp': return 'code';
    case '.html': case '.css': case '.php': return 'web';
    case '.bat': case '.sh': case '.ps1': return 'scripts';
    case '.psd': case '.ai': case '.sketch': return 'software';
    case '.db': case '.sql': case '.json': return 'data';
    case '.ttf': case '.otf': case '.woff': return 'fonts';
    default: return 'others';
  }
};

// ✅ INPUT VALIDATION & SECURITY
// Validate and sanitize user input to prevent security issues
const validatePath = (inputPath) => {
  const cleanPath = inputPath.trim();
  
  // Security checks
  if (cleanPath.includes('..') || cleanPath.includes('~')) {
    throw new Error('Invalid path - security violation');
  }
  
  // For deployment, we'll use a test directory approach
  // In production, this would be more restrictive
  const allowedDirs = ['Downloads', 'Desktop', 'Documents', 'Pictures', 'Music', 'Videos', 'test'];
  
  // Check if path contains any allowed directory
  const isAllowed = allowedDirs.some(dir => 
    cleanPath.toLowerCase().includes(dir.toLowerCase())
  );
  
  if (!isAllowed) {
    throw new Error('Directory not allowed. Use: Downloads, Desktop, Documents, Pictures, Music, Videos');
  }
  
  // For deployment safety, we'll create a test directory if needed
  if (cleanPath.toLowerCase().includes('test')) {
    const testDir = path.join(__dirname, 'test-files');
    if (!fs.existsSync(testDir)) {
      fs.mkdirSync(testDir, { recursive: true });
      // Create some test files
      const testFiles = [
        'test-image.jpg',
        'test-document.pdf',
        'test-video.mp4',
        'test-audio.mp3',
        'test-code.js',
        'test-archive.zip'
      ];
      testFiles.forEach(file => {
        const filePath = path.join(testDir, file);
        if (!fs.existsSync(filePath)) {
          fs.writeFileSync(filePath, 'Test file content');
        }
      });
    }
    return testDir;
  }
  
  // For local development, try to resolve the path
  try {
    return path.resolve(cleanPath);
  } catch (error) {
    throw new Error('Invalid path format');
  }
};

// ✅ HTML RESPONSES & FRONTEND INTEGRATION
// Send HTML directly from Express (no template engine needed)
const getFileOrganizer = (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
        <title>File Organizer - Express.js Project</title>
        <link rel="stylesheet" href="/styles.css">
        <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
        <style>
            .file-organizer-container {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                padding: 20px;
            }
            .file-organizer-box {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                border-radius: 20px;
                padding: 40px;
                max-width: 600px;
                width: 100%;
                text-align: center;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            }
            .file-icon {
                font-size: 4rem;
                margin-bottom: 20px;
                display: block;
            }
            .form-group {
                margin-bottom: 25px;
                text-align: left;
            }
            .form-group label {
                display: block;
                margin-bottom: 8px;
                font-weight: bold;
                color: #fff;
            }
            .form-group input {
                width: 100%;
                padding: 12px;
                border: 2px solid rgba(255, 255, 255, 0.3);
                border-radius: 10px;
                background: rgba(255, 255, 255, 0.1);
                color: #fff;
                font-size: 16px;
            }
            .form-group input::placeholder {
                color: rgba(255, 255, 255, 0.7);
            }
            .form-group small {
                display: block;
                margin-top: 8px;
                color: rgba(255, 255, 255, 0.8);
                font-size: 14px;
            }
            .organize-btn {
                background: linear-gradient(45deg, #667eea, #764ba2);
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 25px;
                font-size: 18px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
                margin: 20px 0;
            }
            .organize-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
            }
            .api-section {
                margin-top: 40px;
                padding-top: 30px;
                border-top: 1px solid rgba(255, 255, 255, 0.2);
            }
            .api-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
                margin: 20px 0;
            }
            .api-card {
                background: rgba(255, 255, 255, 0.1);
                padding: 20px;
                border-radius: 15px;
                text-align: center;
            }
            .api-btn {
                background: rgba(255, 255, 255, 0.2);
                color: white;
                border: 1px solid rgba(255, 255, 255, 0.3);
                padding: 10px 20px;
                border-radius: 20px;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            .api-btn:hover {
                background: rgba(255, 255, 255, 0.3);
            }
            .nav-links {
                margin-top: 30px;
                display: flex;
                justify-content: center;
                gap: 15px;
                flex-wrap: wrap;
            }
            .nav-links a {
                color: rgba(255, 255, 255, 0.8);
                text-decoration: none;
                padding: 8px 16px;
                border-radius: 20px;
                background: rgba(255, 255, 255, 0.1);
                transition: all 0.3s ease;
            }
            .nav-links a:hover {
                background: rgba(255, 255, 255, 0.2);
                color: white;
            }
        </style>
    </head>
    <body>
        <div class="file-organizer-container">
            <div class="file-organizer-box">
                <span class="file-icon">📁</span>
                <h1>File Organizer</h1>
                <p class="subtitle">Express.js Project - Organize files by type</p>
                
                <!-- ✅ FORM HANDLING CONCEPTS -->
                <form id="organizeForm">
                    <div class="form-group">
                        <label>Directory Path:</label>
                        <input type="text" id="sourcePath" placeholder="test, Downloads, Desktop, Documents..." required>
                        <small>Allowed: test, Downloads, Desktop, Documents, Pictures, Music, Videos</small>
                    </div>
                    <button type="submit" class="organize-btn">Organize Files</button>
                </form>
                
                <!-- ✅ API TESTING SECTION -->
                <div class="api-section">
                    <h3>API Endpoints</h3>
                    <div class="api-grid">
                        <div class="api-card">
                            <h4>Test Categories</h4>
                            <button class="api-btn" onclick="testCategories()">Get Categories</button>
                        </div>
                        <div class="api-card">
                            <h4>Test Statistics</h4>
                            <button class="api-btn" onclick="testStats()">Get Stats</button>
                        </div>
                    </div>
                </div>
                
                <div class="nav-links">
                    <a href="/">API Info</a>
                    <a href="/api/test">Test POST</a>
                    <a href="/api/user/123">Test Params</a>
                    <a href="/api/search?q=files&type=pdf">Test Query</a>
                </div>
            </div>
        </div>
        
        <script>
            // ✅ JAVASCRIPT & FETCH API CONCEPTS
            // Event handling, async/await, fetch API, DOM manipulation
            
            document.getElementById('organizeForm').addEventListener('submit', async (e) => {
                e.preventDefault();
                const sourcePath = document.getElementById('sourcePath').value;
                
                // Show loading
                Swal.fire({
                    title: 'Organizing Files...',
                    text: 'Please wait while we organize your files',
                    allowOutsideClick: false,
                    didOpen: () => {
                        Swal.showLoading();
                    }
                });
                
                try {
                    const response = await fetch('/api/files/organize', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ sourcePath })
                    });
                    const data = await response.json();
                    
                    if (data.success) {
                        Swal.fire({
                            icon: 'success',
                            title: 'Success!',
                            text: data.message,
                            confirmButtonColor: '#667eea'
                        });
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: 'Error',
                            text: data.error,
                            confirmButtonColor: '#e74c3c'
                        });
                    }
                } catch (error) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Network Error',
                        text: 'Failed to connect to server',
                        confirmButtonColor: '#e74c3c'
                    });
                }
            });
            
            async function testCategories() {
                try {
                    const response = await fetch('/api/files/categories');
                    const data = await response.json();
                    Swal.fire({
                        icon: 'info',
                        title: 'File Categories',
                        html: '<div style="text-align: left;">' + 
                              data.categories.map(cat => '• ' + cat).join('<br>') + 
                              '</div>',
                        confirmButtonColor: '#667eea'
                    });
                } catch (error) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: error.message,
                        confirmButtonColor: '#e74c3c'
                    });
                }
            }
            
            async function testStats() {
                const { value: path } = await Swal.fire({
                    title: 'Enter Directory Path',
                    input: 'text',
                    inputPlaceholder: 'Downloads, Desktop, Documents...',
                    showCancelButton: true,
                    confirmButtonColor: '#667eea',
                    cancelButtonColor: '#e74c3c'
                });
                
                if (path) {
                    try {
                        const response = await fetch('/api/files/statistics?sourcePath=' + encodeURIComponent(path));
                        const data = await response.json();
                        
                        if (data.success) {
                            const stats = data.stats;
                            Swal.fire({
                                icon: 'info',
                                title: 'File Statistics',
                                html: \`
                                    <div style="text-align: left;">
                                        <p><strong>Total Files:</strong> \${stats.totalFiles}</p>
                                        <p><strong>Total Directories:</strong> \${stats.totalDirectories}</p>
                                        <p><strong>Total Size:</strong> \${(stats.totalSize / 1024 / 1024).toFixed(2)} MB</p>
                                        <p><strong>Categories:</strong></p>
                                        <ul style="margin-left: 20px;">
                                            \${Object.entries(stats.categories).map(([cat, count]) => 
                                                '<li>' + cat + ': ' + count + '</li>'
                                            ).join('')}
                                        </ul>
                                    </div>
                                \`,
                                confirmButtonColor: '#667eea'
                            });
                        } else {
                            Swal.fire({
                                icon: 'error',
                                title: 'Error',
                                text: data.error,
                                confirmButtonColor: '#e74c3c'
                            });
                        }
                    } catch (error) {
                        Swal.fire({
                            icon: 'error',
                            title: 'Error',
                            text: error.message,
                            confirmButtonColor: '#e74c3c'
                        });
                    }
                }
            }
        </script>
    </body>
    </html>
  `;
  res.send(html);
};

// ✅ FILE SYSTEM OPERATIONS & LOOPS
// Read directories, create folders, move files using Node.js fs module
const organizeFiles = (req, res) => {
  const { sourcePath } = req.body;
  if (!sourcePath) return res.status(400).json({ error: 'Source path required' });

  try {
    // ✅ PATH VALIDATION & SECURITY
    const absolutePath = validatePath(sourcePath);
    if (!fs.existsSync(absolutePath)) return res.status(400).json({ error: 'Directory not found' });
    
    // ✅ DIRECTORY READING
    const files = fs.readdirSync(absolutePath);
    let moved = 0, errors = [];
    
    // ✅ LOOP CONCEPTS - forEach
    // Iterate through each file in the directory
    files.forEach(file => {
      const filePath = path.join(absolutePath, file);
      
      // ✅ FILE SYSTEM STATS
      // Check if item is a directory (skip folders)
      if (fs.statSync(filePath).isDirectory()) return;
      
      // ✅ PATH MANIPULATION
      // Get file extension and determine category
      const ext = path.extname(file);
      const category = getFileCategory(ext);
      const categoryDir = path.join(absolutePath, category);
      
      // ✅ DIRECTORY CREATION
      // Create category folder if it doesn't exist
      if (!fs.existsSync(categoryDir)) fs.mkdirSync(categoryDir);
      
      // ✅ FILE MOVING
      // Move file to appropriate category folder
      try {
        fs.renameSync(filePath, path.join(categoryDir, file));
        moved++;
      } catch (err) {
        errors.push(`Failed to move ${file}`);
      }
    });
    
    // ✅ JSON RESPONSES
    // Send structured data back to client
    res.json({ 
      success: true, 
      message: `Organized ${moved} files${errors.length ? `, ${errors.length} errors` : ''}`
    });
    
  } catch (error) {
    // ✅ ERROR HANDLING
    // Handle and return meaningful error messages
    res.status(400).json({ error: error.message });
  }
};

// ✅ API ENDPOINTS & DATA RESPONSES
// Return structured data for frontend consumption
const getCategories = (req, res) => {
  const categories = ['images', 'documents', 'pdfs', 'sheets', 'slides', 'videos', 'audio', 'downloads', 'archives', 'code', 'web', 'scripts', 'software', 'data', 'fonts', 'others'];
  res.json({ categories, total: categories.length });
};

// ✅ QUERY PARAMETERS & DATA ANALYSIS
// Process query strings and analyze file statistics
const getFileStatistics = (req, res) => {
  // ✅ QUERY STRING PARSING
  // Extract parameters from URL: /stats?sourcePath=Downloads
  const { sourcePath } = req.query;
  if (!sourcePath) return res.status(400).json({ error: 'Source path required' });

  try {
    const absolutePath = validatePath(sourcePath);
    if (!fs.existsSync(absolutePath)) return res.status(400).json({ error: 'Directory not found' });
    
    const files = fs.readdirSync(absolutePath);
    const stats = {
      totalFiles: 0,
      totalDirectories: 0,
      categories: {},
      totalSize: 0
    };
    
    // ✅ DATA COLLECTION & ANALYSIS
    // Loop through files and collect statistics
    files.forEach(file => {
      const filePath = path.join(absolutePath, file);
      const fileStat = fs.statSync(filePath);
      
      if (fileStat.isDirectory()) {
        stats.totalDirectories++;
        return;
      }
      
      stats.totalFiles++;
      stats.totalSize += fileStat.size;
      
      const ext = path.extname(file);
      const category = getFileCategory(ext);
      
      if (!stats.categories[category]) stats.categories[category] = 0;
      stats.categories[category]++;
    });
    
    res.json({ success: true, stats });
    
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { 
  getFileOrganizer, 
  organizeFiles, 
  getCategories,
  getFileStatistics
}; 