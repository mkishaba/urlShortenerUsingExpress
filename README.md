# URL Shortener

A small URL shortener API built with Node.js and Express as a learning project. Links are stored as slug → URL pairs in a CSV file, and a slug can be used to redirect to its original URL.

## Tech stack

- [Node.js](https://nodejs.org/) (ES modules), v20.6+ required for `--env-file`
- [Express](https://expressjs.com/) 5
- [Joi](https://joi.dev/) for request validation
- [Helmet](https://helmetjs.github.io/) for security headers
- [Docker]

## Getting started

```sh
npm install
```

Create a `.env` file in the project root:

```
PORT=3000
```

`PORT` is optional and defaults to `3000`.

Start the server (restarts automatically on file changes):

```sh
npm start
```

## API

Base URL: `http://localhost:3000`

| Method | Endpoint                | Description                                  |
|--------|-------------------------|----------------------------------------------|
| GET    | `/api/links`            | List all links                               |
| POST   | `/api/links`            | Create a link                                |
| PUT    | `/api/links/:id`        | Update a link                                |
| DELETE | `/api/links/:id`        | Delete a link                                |
| GET    | `/api/redirect/:slug`   | Redirect to the URL stored for the slug      |

### Link object

```json
{
  "id": 1,
  "slug": "node",
  "link": "https://example.com/some/page"
}
```

### Validation rules

- `slug`: required string, cannot contain `;` or line breaks.
- `link`: required, must be a valid `http` or `https` URL, cannot contain `;` or line breaks.
- `id`: not allowed when creating, required when updating, and must match the `:id` in the URL.
- A slug must be unique across all links.

### Examples

Create a link:

```sh
curl -X POST http://localhost:3000/api/links \
  -H "Content-Type: application/json" \
  -d '{"slug": "python", "link": "https://example.com/python"}'
```

Follow a slug:

```sh
curl -i http://localhost:3000/api/redirect/python
```

### Errors

Errors are returned as plain text with the matching status code:

| Status | When                                                                 |
|--------|----------------------------------------------------------------------|
| 400    | Schema validation fails, ids don't match, or the slug is in use      |
| 404    | The id or slug doesn't exist                                         |
| 500    | Any unexpected error                                                 |

The [server.http](server.http) file contains ready-to-run requests for the
[REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) VS Code extension.

## Project structure

```
.
├── index.js              # App setup, redirect endpoint, error handler
├── routes/
│   └── linksRoute.js     # CRUD routes for /api/links
├── middlewares/          # Validation of schema, id, slug and id existence
├── schemas/
│   └── linkSchema.js     # Joi schemas for create and update
├── storage/
│   ├── links.js          # Loads and saves links
│   └── links.csv         # Data file (id,slug,link)
└── server.http           # Sample requests
```

## Storage

Links are loaded from [storage/links.csv](storage/links.csv) when the server starts, and the file is rewritten after every create, update or delete. Each line has the format:

```
id,slug,link
```

Because of this format, values are restricted from containing line breaks, and the file should be saved as UTF-8.

## License

ISC
