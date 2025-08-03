// ✅ 6. Middleware - Response Time Tracker
// Tracks how long each request takes to process

function responseTime(req, res, next) {
  const start = Date.now();
  
  // Override res.end to capture response time
  const originalEnd = res.end;
  res.end = function(...args) {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;
    
    // Color code based on status
    let statusEmoji = '✅';
    if (statusCode >= 400 && statusCode < 500) statusEmoji = '⚠️';
    if (statusCode >= 500) statusEmoji = '❌';
    
    console.log(`   ${statusEmoji} Response: ${statusCode} - ${duration}ms`);
    console.log('   ──────────────────────────────────────────');
    
    originalEnd.apply(this, args);
  };
  
  next();
}

module.exports = responseTime; 