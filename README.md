# Assignment 1: Courses API

A small JSON API written in plain Node.js with no frameworks. The data is stored in `data/courses.json`.

- Full name: Arlan Kudabay
- Group: SE-2537
- Last digit of student ID: 6
- Variant: 6, Courses (`/api/courses`), filter by `level`

## How to run

You need Node.js 22 or newer.

```bash
npm install
npm start      # runs on http://localhost:3000
npm run dev    # restarts on file changes (node --watch)
```

To use another port, set `PORT`, for example `PORT=4000 npm start`.

## Course fields

| Field | Type | Rules |
|---|---|---|
| title | string | required, not empty |
| instructor | string | optional |
| level | string | required, one of `beginner`, `intermediate`, `advanced` |
| credits | integer | optional, from 1 to 10 |

The server also sets `id` (UUID), `createdAt` and `updatedAt`. If the client sends these fields, they are ignored.

## Endpoints

| Method | Path | What it does | Success |
|---|---|---|---|
| GET | `/` | API info | 200 |
| GET | `/api/courses` | List all courses, `?level=` filters | 200 |
| GET | `/api/courses/:id` | Get one course | 200 |
| POST | `/api/courses` | Create a course | 201 + Location |
| PUT | `/api/courses/:id` | Replace a course | 200 |
| PATCH | `/api/courses/:id` | Change only the sent fields | 200 |
| DELETE | `/api/courses/:id` | Delete a course | 204 |

Errors: 400 for invalid JSON or failed validation, 404 for an unknown id or path, 405 with an `Allow` header for an unsupported method, 500 for an unexpected error.

### curl examples

```bash
curl http://localhost:3000/

curl "http://localhost:3000/api/courses?level=beginner"

curl http://localhost:3000/api/courses/2c0a614f-0a1b-4b20-aad4-c0523d6708d7

curl -X POST http://localhost:3000/api/courses -H "Content-Type: application/json" -d '{"title":"Node.js Basics","instructor":"Aidos Bekov","level":"beginner","credits":4}'

curl -X PUT http://localhost:3000/api/courses/2c0a614f-0a1b-4b20-aad4-c0523d6708d7 -H "Content-Type: application/json" -d '{"title":"Programming 1","instructor":"Aigerim Sadykova","level":"beginner","credits":5}'

curl -X PATCH http://localhost:3000/api/courses/2c0a614f-0a1b-4b20-aad4-c0523d6708d7 -H "Content-Type: application/json" -d '{"credits":6}'

curl -X DELETE http://localhost:3000/api/courses/2c0a614f-0a1b-4b20-aad4-c0523d6708d7
```

## Project structure

```
src/server.js     creates the server, logs requests, catches errors
src/router.js     parses the URL and picks a handler by method and path
src/handlers.js   one function per endpoint
src/storage.js    readAll() and writeAll() with fs/promises
src/validate.js   validation rules for courses
src/utils.js      sendJson(), sendError(), parseBody()
```

The Postman collection is in `postman/assignment1.postman_collection.json`.

## AI usage

AI TOOLS STATEMENT
