import dotenv from "dotenv";
import express, { Request, Response } from "express"
import { connectDB } from "./config/db.js";
import noteRoutes from "./routes/notes.route.js"

dotenv.config();

const app = express()

app.use(express.json());
app.use('/api/notes', noteRoutes);

connectDB();

app.get("/", (req: Request, res: Response) => {
    res.send("hay bud")
})
app.get("/hello", (req: Request, res: Response) => {
    res.send("hay hello")
})

export default app;