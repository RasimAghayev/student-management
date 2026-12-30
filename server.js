const http = require("http");

function handler(req, res) {
  res.end("OK");
}

function createServer() {
  return http.createServer(handler);
}

if (require.main === module) {
  createServer().listen(3000);
}

module.exports = { createServer, handler };
