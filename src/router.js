const handlers = require('./handlers');
const { sendError } = require('./utils');

const routes = [
  {
    pattern: /^\/$/,
    methods: { GET: handlers.getInfo },
  },
  {
    pattern: /^\/api\/courses\/?$/,
    methods: { GET: handlers.listCourses, POST: handlers.createCourse },
  },
  {
    pattern: /^\/api\/courses\/([^/]+)\/?$/,
    methods: {
      GET: handlers.getCourse,
      PUT: handlers.replaceCourse,
      PATCH: handlers.updateCourse,
      DELETE: handlers.deleteCourse,
    },
  },
];

async function route(req, res) {
  // req.url is only a path, so a base is needed to build a full URL
  const url = new URL(req.url, 'http://localhost');

  for (const { pattern, methods } of routes) {
    const match = url.pathname.match(pattern);
    if (!match) continue;

    const handler = methods[req.method];
    if (!handler) {
      return sendError(res, 405, 'Method not allowed', {
        headers: { Allow: Object.keys(methods).join(', ') },
      });
    }
    return handler(req, res, { id: match[1], query: url.searchParams });
  }

  sendError(res, 404, 'Route not found');
}

module.exports = { route };
