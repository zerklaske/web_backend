const { randomUUID } = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateCourse, pickCourseFields } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

const BASE_PATH = '/api/courses';

function sendNotFound(res) {
  sendError(res, 404, 'Course not found');
}

function sendValidationError(res, errors) {
  sendError(res, 400, 'Validation failed', { details: errors });
}

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      name: 'Arlan Kudabay',
      group: 'SE-2537',
      variant: 6,
      resource: 'courses',
      endpoints: [
        'GET /',
        `GET ${BASE_PATH}`,
        `GET ${BASE_PATH}?level=<value>`,
        `GET ${BASE_PATH}/:id`,
        `POST ${BASE_PATH}`,
        `PUT ${BASE_PATH}/:id`,
        `PATCH ${BASE_PATH}/:id`,
        `DELETE ${BASE_PATH}/:id`,
      ],
    },
  });
}

async function listCourses(req, res, { query }) {
  let courses = await readAll();
  const level = query.get('level');
  if (level !== null) {
    courses = courses.filter(
      (course) => String(course.level).toLowerCase() === level.toLowerCase(),
    );
  }
  sendJson(res, 200, { count: courses.length, data: courses });
}

async function getCourse(req, res, { id }) {
  const courses = await readAll();
  const course = courses.find((c) => c.id === id);
  if (!course) return sendNotFound(res);
  sendJson(res, 200, { data: course });
}

async function createCourse(req, res) {
  const body = await parseBody(req);
  const errors = validateCourse(body);
  if (errors.length) return sendValidationError(res, errors);

  const now = new Date().toISOString();
  const course = { id: randomUUID(), ...pickCourseFields(body), createdAt: now, updatedAt: now };

  const courses = await readAll();
  courses.push(course);
  await writeAll(courses);

  sendJson(res, 201, { data: course }, { Location: `${BASE_PATH}/${course.id}` });
}

async function replaceCourse(req, res, { id }) {
  const courses = await readAll();
  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return sendNotFound(res);

  const body = await parseBody(req);
  const errors = validateCourse(body);
  if (errors.length) return sendValidationError(res, errors);

  const old = courses[index];
  courses[index] = {
    id: old.id,
    ...pickCourseFields(body),
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(courses);

  sendJson(res, 200, { data: courses[index] });
}

async function updateCourse(req, res, { id }) {
  const courses = await readAll();
  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return sendNotFound(res);

  const body = await parseBody(req);
  const errors = validateCourse(body, true);
  if (errors.length) return sendValidationError(res, errors);

  courses[index] = {
    ...courses[index],
    ...pickCourseFields(body),
    updatedAt: new Date().toISOString(),
  };
  await writeAll(courses);

  sendJson(res, 200, { data: courses[index] });
}

async function deleteCourse(req, res, { id }) {
  const courses = await readAll();
  const index = courses.findIndex((c) => c.id === id);
  if (index === -1) return sendNotFound(res);

  courses.splice(index, 1);
  await writeAll(courses);

  res.writeHead(204);
  res.end();
}

module.exports = {
  getInfo,
  listCourses,
  getCourse,
  createCourse,
  replaceCourse,
  updateCourse,
  deleteCourse,
};
