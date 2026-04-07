import { Router } from "@oak/oak";
import Todo from "../models/Todo.ts";

const router = new Router();

router.get("/todos", async (ctx, _next) => {
  const todos = await Todo.find();
  ctx.response.body = { todos };
});

router.post("/todos", async (ctx, _next) => {
  const data = await ctx.request.body.json();
  const newTodo = {
    id: new Date().toISOString(),
    text: data.text,
  };
  const todo = new Todo(newTodo);
  await todo.save();
  ctx.response.status = 201;
  ctx.response.body = { message: "Todo created successfully", todo };
});
router.put("/todos/:id", async (ctx, _next) => {
  const updated = await Todo.findOneAndUpdate(
    { id: ctx.params.id },
    { text: (await ctx.request.body.json()).text },
    { new: true }, //return the updated document instead of the original document
  );
  if (updated) {
    ctx.response.body = { message: "Todo updated successfully", todo: updated };
  } else {
    ctx.response.status = 404;
    ctx.response.body = { message: "Todo not found" };
  }
});

router.delete("/todos/:id", async (ctx, _next) => {
  const deleted = await Todo.findOneAndDelete({ id: ctx.params.id });
  if (deleted) {
    ctx.response.body = { message: "Todo deleted successfully" };
  } else {
    ctx.response.status = 404;
    ctx.response.body = { message: "Todo not found" };
  }
});
export default router;
