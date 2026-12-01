import { Hono } from 'hono'
import mongoose from 'mongoose';
import { auth } from './lib/auth';
import { cors } from 'hono/cors'
import friendshipRouter from './routes/friendships';

try {
  await mongoose.connect(process.env.MONGO_URI!);
  console.log("Connected to Database!")
} catch (err) {
  console.log(err)
  process.exit(1)
}

const app = new Hono()

app.use('/*', cors({
  origin: "http://localhost:5173",
  credentials: true
}))

app.route("/api/friendship", friendshipRouter)

app.on(["POST", "GET"], "/api/auth/*", (c) => auth.handler(c.req.raw));

export default {
  port: 7474,
  fetch: app.fetch
}