# 📁 File Organizer - Express.js Project

A comprehensive Express.js project that teaches all core concepts through a practical file organizer application.

## 🎯 What You'll Learn

This project demonstrates **all Express.js concepts** through a real-world file organizer:

- ✅ **Express Setup & Middleware**
- ✅ **HTTP Methods (GET, POST, PUT, DELETE)**
- ✅ **Route Parameters & Query Strings**
- ✅ **Static File Serving**
- ✅ **Custom Middleware**
- ✅ **Modular Routing**
- ✅ **Controllers & Business Logic**
- ✅ **Error Handling**
- ✅ **Node.js Modules (fs, path)**
- ✅ **Input Validation & Security**
- ✅ **JSON API Responses**
- ✅ **Frontend Integration**

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start the server
npm start

# Visit the app
http://localhost:5000/organize
```

## 📚 Express Concepts Covered

### 1. **Express Setup & Middleware**

```javascript
// Security headers middleware
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});

// JSON parsing middleware
app.use(express.json());
```

### 2. **HTTP Methods**

```javascript
app.get("/api/test", (req, res) => {
  /* GET */
});
app.post("/api/test", (req, res) => {
  /* POST */
});
app.put("/api/test/:id", (req, res) => {
  /* PUT */
});
app.delete("/api/test/:id", (req, res) => {
  /* DELETE */
});
```

### 3. **Route Parameters & Query Strings**

```javascript
// Route params: /user/123
app.get("/api/user/:id", (req, res) => {
  const userId = req.params.id; // "123"
});

// Query strings: /search?q=files&type=pdf
app.get("/api/search", (req, res) => {
  const { q, type } = req.query; // q="files", type="pdf"
});
```

### 4. **Modular Routing**

```javascript
// Separate route files for better organization
app.use("/api/files", fileRoutes);
```

### 5. **Node.js Modules**

```javascript
const fs = require("fs"); // File system operations
const path = require("path"); // Path manipulation
```

### 6. **Switch Cases & Loops**

```javascript
// File categorization with switch cases
const getFileCategory = (ext) => {
  switch (ext.toLowerCase()) {
    case ".jpg":
    case ".png":
      return "images";
    case ".pdf":
      return "pdfs";
    default:
      return "others";
  }
};

// File processing with loops
files.forEach((file) => {
  // Process each file
});
```

## 🌐 Available Endpoints

### Main Interface

- **`GET /organize`** - File organizer web interface
- **`GET /`** - API information

### File Operations

- **`POST /api/files/organize`** - Organize files by type
- **`GET /api/files/categories`** - Get file categories
- **`GET /api/files/statistics`** - Get file statistics

### Express Concepts Demo

- **`POST /api/test`** - Test POST method
- **`PUT /api/test/:id`** - Test PUT with params
- **`DELETE /api/test/:id`** - Test DELETE
- **`GET /api/user/:id`** - Test route parameters
- **`GET /api/search?q=term`** - Test query strings

## 📁 File Categories

The organizer supports **15+ categories**:

| Category      | File Types               |
| ------------- | ------------------------ |
| **Images**    | JPG, PNG, GIF, SVG, WebP |
| **Documents** | DOC, DOCX, TXT, RTF      |
| **PDFs**      | PDF                      |
| **Sheets**    | XLS, XLSX, CSV           |
| **Slides**    | PPT, PPTX                |
| **Videos**    | MP4, AVI, MOV, MKV       |
| **Audio**     | MP3, WAV, FLAC, AAC      |
| **Downloads** | EXE, MSI, DMG            |
| **Archives**  | ZIP, RAR, 7Z             |
| **Code**      | JS, PY, JAVA, CPP        |
| **Web**       | HTML, CSS, PHP           |
| **Scripts**   | BAT, SH, PS1             |
| **Software**  | PSD, AI, SKETCH          |
| **Data**      | DB, SQL, JSON            |
| **Fonts**     | TTF, OTF, WOFF           |

## 🔧 Project Structure

```
file-organizer/
├── app.js                    # Main Express app
├── package.json              # Dependencies
├── middleware/
│   ├── logger.js            # Request logging
│   └── responseTime.js      # Response time tracking
├── routes/
│   └── fileRoutes.js        # File organizer routes
├── controllers/
│   └── fileController.js    # Business logic
├── public/
│   └── styles.css           # Styling
└── README.md                # This file
```

## 🛡️ Security Features

- **Input Validation**: Prevents malicious paths
- **Path Sanitization**: Removes dangerous characters
- **Directory Restrictions**: Only allows safe folders
- **Error Handling**: Secure error messages

## 🚀 Ready for Deployment

This project is **production-ready** and can be deployed to:

- **Render** (Recommended)
- **Railway**
- **Vercel**
- **Heroku**

### Deployment Steps:

1. Push to GitHub
2. Connect to hosting platform
3. Deploy automatically

## 📖 Learning Path

### Start Here:

1. **Visit** `http://localhost:5000/organize`
2. **Try organizing** files from your Downloads folder
3. **Test API endpoints** using the interface
4. **Read the code** with detailed comments

### Explore Concepts:

1. **Middleware**: Check `middleware/` folder
2. **Routing**: Check `routes/fileRoutes.js`
3. **Business Logic**: Check `controllers/fileController.js`
4. **Main App**: Check `app.js` for setup

## 🎯 Perfect for Learning

This project is designed to teach Express.js through **practical application**:

- ✅ **Real-world use case**
- ✅ **Comprehensive comments**
- ✅ **All Express concepts**
- ✅ **Production-ready code**
- ✅ **Easy to understand**
- ✅ **Ready to deploy**

---

**Start organizing files and learning Express.js! 🚀**

**📋 CONCEPTS:**

- **Separation of Concerns**: Different files for different responsibilities
- **Modular Architecture**: Breaking code into logical modules
- **Scalability**: Structure that grows with your application

**🔧 Benefits:**

- Routes handle URL mapping
- Controllers handle business logic
- Middleware handles cross-cutting concerns
- Views handle presentation

### 6. Middleware (Core Concept)

**📋 CONCEPTS:**

- **Middleware Functions**: Functions that run between request and response
- **Request Processing Pipeline**: Chain of middleware functions
- **Next Function**: Control flow to next middleware or route handler

**🔧 Key Points:**

- Middleware can modify request/response objects
- Middleware can end the request-response cycle
- Middleware can call the next middleware function

### 7. Routing & Controllers

**📋 CONCEPTS:**

- **Router**: Mini Express app for related routes
- **Controller Pattern**: Separating business logic from route definitions
- **Modular Routing**: Organizing routes into separate files

**🔧 Benefits:**

- Better code organization
- Easier testing
- Reusable logic
- Cleaner route definitions

### 8. Views with EJS

**📋 CONCEPTS:**

- **Template Engine**: Server-side HTML generation
- **Dynamic Content**: Passing data from server to templates
- **EJS Syntax**: Embedded JavaScript in HTML

**🔧 Features:**

- `<%= %>` for outputting values
- `<% %>` for JavaScript logic
- Layout support for reusable templates

### 9. Error Handling

**📋 CONCEPTS:**

- **Error Middleware**: Special middleware for handling errors
- **Status Codes**: HTTP status codes for different scenarios
- **Graceful Degradation**: Handling errors without crashing

**🔧 Implementation:**

```javascript
// 404 Not Found
app.use((req, res) => {
  res.status(404).send("Route not found");
});

// 500 Server Error
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong");
});
```

### 10. Mini Project: File Organizer

**📋 CONCEPTS:**

- **File System Operations**: Reading, writing, and moving files
- **File Extensions**: Categorizing files by their extensions
- **Directory Management**: Creating and organizing folders
- **Error Handling**: Managing file operation errors

**🔧 Features:**

- Automatically categorizes files by type
- Creates organized folder structure
- Handles errors gracefully
- Provides user feedback

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

```bash
# Clone or download the project
cd express-course

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon

## 🌐 Available Routes

### Basic Routes

- `GET /` - Welcome message
- `POST /` - Echo POST data
- `PUT /:id` - Echo PUT data with ID
- `DELETE /:id` - Echo DELETE with ID

### Parameter & Query Routes

- `GET /user/:id` - Display user ID from URL parameter
- `GET /search?q=term` - Display search query

### Static & Template Routes

- `GET /home` - Static HTML file
- `GET /welcome` - EJS template with dynamic content

### File Organizer Routes

- `GET /api/files` - File organizer interface
- `POST /api/files/organize` - Organize files by type
- `GET /api/files/categories` - Get available file categories

## 🎨 UI Features

### Design Principles

- **Purple Theme**: Consistent purple background with white text
- **Responsive Design**: Works on all device sizes
- **Modern UI**: Clean, professional appearance
- **Interactive Elements**: Hover effects and smooth transitions

### Color Scheme

- Background: Purple gradient (`#667eea` to `#764ba2`)
- Text: White (`#ffffff`)
- Accents: Gold (`#ffd700`)
- Success: Green (`#2ecc71`)
- Error: Red (`#e74c3c`)

## 📁 File Organizer Mini Project

### How It Works

1. **Input**: User provides a directory path
2. **Scanning**: System reads all files in the directory
3. **Categorization**: Files are categorized by extension
4. **Organization**: Files are moved to appropriate folders
5. **Feedback**: User receives results and error reports

### File Categories

- **Images**: .jpg, .jpeg, .png, .gif, .bmp, .svg, .webp
- **Documents**: .pdf, .doc, .docx, .txt, .rtf, .odt
- **Sheets**: .xls, .xlsx, .csv, .ods
- **Slides**: .ppt, .pptx, .odp
- **Videos**: .mp4, .avi, .mov, .wmv, .flv, .webm, .mkv
- **Audio**: .mp3, .wav, .flac, .aac, .ogg, .wma
- **Code**: .js, .py, .java, .cpp, .c, .html, .css, .php, .rb, .go, .rs, .ts
- **Archives**: .zip, .rar, .7z, .tar, .gz
- **Others**: Any file type not in above categories

### Safety Features

- Skips directories (only processes files)
- Creates category folders automatically
- Handles file move errors gracefully
- Provides detailed error reporting

## 🔧 Development

### Adding New Routes

1. Create route handler in `app.js` or add to existing route files
2. Follow the established pattern for consistency
3. Add appropriate error handling

### Adding New Middleware

1. Create middleware function in `middleware/` folder
2. Export the function
3. Import and use in `app.js`

### Adding New Controllers

1. Create controller file in `controllers/` folder
2. Export controller functions
3. Import in route files

## 📚 Learning Path

### Beginner Level

1. Start with basic routes (`GET /`, `POST /`)
2. Understand middleware concept
3. Learn about static files
4. Practice with parameters and queries

### Intermediate Level

1. Implement routing and controllers
2. Work with EJS templates
3. Add error handling
4. Build the file organizer project

### Advanced Level

1. Add authentication middleware
2. Implement database integration
3. Add file upload functionality
4. Create RESTful APIs

## 🐛 Troubleshooting

### Common Issues

- **Port already in use**: Change PORT in `app.js`
- **Module not found**: Run `npm install`
- **Permission errors**: Check file system permissions
- **Path not found**: Verify directory paths exist

### Debug Tips

- Check console logs for errors
- Use browser developer tools
- Verify route paths match exactly
- Test API endpoints with Postman

## 📝 License

This project is for educational purposes. Feel free to use and modify as needed.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Happy Learning! 🎉**
