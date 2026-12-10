import express from 'express';
import notesRoutes from "./routes/notesRoutes.js"
import healthRoutes from "./routes/healthRoutes.js"
import { connectDB } from './config/db.js';

import dotenv from "dotenv"
dotenv.config()

const app = express();
const PORT = process.env.PORT

connectDB();

app.use(express.json());

app.use("/api/notes", notesRoutes);
app.use("/api/health", healthRoutes)

app.listen(PORT, () => {
    console.log(`RUNNING... at ${PORT}`)
})
