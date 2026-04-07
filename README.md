# Deno Todos API

A REST API built with Deno, Oak, and MongoDB (Mongoose).

## Stack

- [Deno](https://deno.com/) — runtime
- [Oak](https://jsr.io/@oak/oak) — HTTP framework
- [Mongoose](https://mongoosejs.com/) — MongoDB ODM

## Project Structure

```
Deno/
├── app.ts               # Entry point
├── deno.json            # Config and import map
├── .env                 # Environment variables (not committed)
├── db/
│   └── connection.ts    # MongoDB connection
├── middlewares/
│   └── cors.ts          # CORS middleware
├── models/
│   └── Todo.ts          # Mongoose model
├── routes/
│   └── todos.ts         # Todo routes
└── types/
    └── Todo.ts          # Todo interface
```

## Setup

1. Create a `.env` file in the root:
   ```
   MONGO_URI=mongodb://localhost:27017/todos
   ```

2. Run the server:
   ```sh
   deno task dev    # development with auto-reload
   deno task start  # production
   ```

## API Endpoints

| Method | Endpoint        | Description       |
|--------|-----------------|-------------------|
| GET    | /todos          | Get all todos     |
| POST   | /todos          | Create a todo     |
| PUT    | /todos/:id      | Update a todo     |
| DELETE | /todos/:id      | Delete a todo     |

### Request Body (POST / PUT)

```json
{
  "text": "Buy groceries"
}
```
