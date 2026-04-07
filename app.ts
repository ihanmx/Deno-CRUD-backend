import { Application } from "@oak/oak";
import router from "./routes/todos.ts";
import { corsMiddleware } from "./middlewares/cors.ts";
import { connectDB } from "./db/connection.ts";

await connectDB();
const app = new Application();

app.use(corsMiddleware);
app.use(async (_ctx, next) => {
  console.log("middleware");
  await next();
});
app.use(router.routes()); //must call routes() method to register the routes
app.use(router.allowedMethods()); //must call allowedMethods() method to register the allowed methods for the routes
app.addEventListener("listen", () => {
  console.log("Server is running on http://localhost:3000");
});

await app.listen({ port: 3000 });
