# Todo API

A small Express-based CRUD API for managing a to-do list.

The project includes:
- `index.js` – Express server implementation
- `openapi.json` – OpenAPI 3.0 API specification
- `package.json` – project dependencies
- Swagger UI documentation available at `/docs`

## Features

- `GET /` – API information
- `GET /health` – health check
- `GET /tasks` – list all tasks
- `GET /tasks/:id` – retrieve a single task
- `POST /tasks` – create a new task
- `PUT /tasks/:id` – update an existing task
- `DELETE /tasks/:id` – delete a task
- Swagger docs at `http://localhost:3000/docs`

## How to run this project

If you are running this repo for the first time, follow these steps:

1. Open a terminal or command prompt.
2. Change into the `todo-api` folder:

```bash
cd todo-api
```

3. Install the project dependencies:

```bash
npm install
```

4. Start the server:

```bash
node index.js
```

5. Open a browser and visit:

```text
http://localhost:3000
```

You should see a small JSON response describing the API.

If the server is already running, open the Swagger documentation at:

```text
http://localhost:3000/docs
```

## API Documentation

Swagger UI is served from:

- `http://localhost:3000/docs`

This page is generated from `openapi.json` and shows the available endpoints, request bodies, and response schemas.

## Example Requests

### Get all tasks

```bash
curl http://localhost:3000/tasks
```

### Create a task

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries"}'
```

### Update a task

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated title","done":true}'
```

### Delete a task

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

## Notes

- The API stores tasks in memory. All data will reset when the server restarts.
- The server listens on port `3000` by default.
- The project uses ES modules via `type: "module"` in `package.json`.

## Screenshots

The screenshots attached to this project show:
- `first one` – the Swagger UI documentation page

- `second one` – a sample JSON response for `GET /tasks/3`


![Task API response screenshot](/todo-api/ss1.png)

![Swagger UI screenshot](/todo-api/ss2.png)
