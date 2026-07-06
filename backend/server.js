import express from "express"
import cors from 'cors'
import dotenv from "dotenv"
import path from "path"

import notesRouter from "./src/routes/notesRoutes.js"
import { connectDB } from "./src/config/db.js"
import rateLimiter from "./src/middleware/rateLimiter.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5001
const __dirname = path.resolve()

if (process.env.NODE_ENV !== "production") {
    app.use(  // This should be called before rateLimiter function
        cors({
            origin: "http://localhost:5173"  // If we want to allow only requests from specific domain. Otherwise "cors()" only sufficient
        })
    )
}

app.use(express.json()) // this middleware will parse JSON bodies: req.body
app.use(rateLimiter)


app.use("/api/notes/", notesRouter)

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
    })
}

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server started on PORT: ${PORT}`);
    })
})