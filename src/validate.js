const LEVELS = ['beginner', 'intermediate', 'advanced'];
const FIELDS = ['title', 'instructor', 'level', 'credits'];
const REQUIRED = ['title', 'level'];

const rules = {
  title: (value) =>
    typeof value === 'string' && value.trim() !== '' ? null : 'title must be a non-empty string',
  instructor: (value) => (typeof value === 'string' ? null : 'instructor must be a string'),
  level: (value) => (LEVELS.includes(value) ? null : `level must be one of: ${LEVELS.join(', ')}`),
  credits: (value) =>
    Number.isInteger(value) && value >= 1 && value <= 10
      ? null
      : 'credits must be an integer from 1 to 10',
};

// partial = true is used by PATCH: only the fields that were sent are checked
function validateCourse(body, partial = false) {
  const errors = [];
  for (const field of FIELDS) {
    if (body[field] === undefined) {
      if (!partial && REQUIRED.includes(field)) errors.push(`${field} is required`);
      continue;
    }
    const error = rules[field](body[field]);
    if (error) errors.push(error);
  }
  return errors;
}

// Keeps only the fields of this variant, so id, createdAt and anything unknown are dropped
function pickCourseFields(body) {
  const course = {};
  for (const field of FIELDS) {
    if (body[field] !== undefined) course[field] = body[field];
  }
  return course;
}

module.exports = { validateCourse, pickCourseFields };
