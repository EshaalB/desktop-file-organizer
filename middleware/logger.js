// ✅ 6. Middleware (Core Concept)
// Middleware = Function between request and response.

function logger(req, res, next) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  const userAgent = req.get('User-Agent') || 'Unknown';
  const ip = req.ip || req.connection.remoteAddress || 'Unknown';
  
  // Enhanced logging with more details
  console.log(`📝 [${timestamp}] ${method} ${url}`);
  console.log(`   👤 IP: ${ip}`);
  console.log(`   🌐 User-Agent: ${userAgent.substring(0, 50)}...`);
  
  // Add timestamp to request object for use in routes
  req.time = timestamp;
  
  // Log request body for POST/PUT requests
  if (method === 'POST' || method === 'PUT') {
    console.log(`   📦 Body: ${JSON.stringify(req.body, null, 2)}`);
  }
  
  // Log query parameters
  if (Object.keys(req.query).length > 0) {
    console.log(`   🔍 Query: ${JSON.stringify(req.query)}`);
  }
  
  console.log('   ──────────────────────────────────────────');
  
  next(); // move to next middleware or route
}

module.exports = logger; 