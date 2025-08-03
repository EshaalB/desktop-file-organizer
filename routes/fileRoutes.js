// Routing 
//  ROUTING CONCEPTS:
// • Router: A mini Express app that handles a group of related routes
// • Modular Routing: Separates route logic into different files for better organization
// • Route Parameters: Dynamic values in URLs (e.g., /user/:id)
// • HTTP Methods: GET, POST, PUT, DELETE for different operations

const express = require('express');
const router = express.Router();
const fileController = require('../controllers/fileController');

// ✅ ROUTING CONCEPTS
// Router = Mini Express app for specific routes
// Modular routing = Organize routes by feature

// File Organizer Routes
router.get('/', fileController.getFileOrganizer); // Main interface
router.post('/organize', fileController.organizeFiles); // Organize files
router.get('/categories', fileController.getCategories); // Get file categories
router.get('/statistics', fileController.getFileStatistics); // Get file stats

module.exports = router; 