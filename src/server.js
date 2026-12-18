const http = require('http');
const { route } = require('./router');
const { HttpError, sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const startedAt = new Date();

  res.on('finish', () => {
    const duration = Date.now() - startedAt.getTime();
    console.log(
      `[${startedAt.toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`,
    );
  });

  try {
    await route(req, res);
  } catch (err) {
    if (err instanceof HttpError) {
      return sendError(res, err.status, err.message);
    }
    console.error(err);
    if (res.headersSent) return res.end();
    sendError(res, 500, 'Internal server error');
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
