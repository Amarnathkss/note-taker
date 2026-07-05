import express from "express"
import { createNote, deleteNote, getAllNotes, getNotesById, updateNote } from "../controllers/notesController.js"

const notesRouter = express.Router()

notesRouter.get("/", getAllNotes)

notesRouter.get("/:id", getNotesById)

notesRouter.post("/", createNote)

notesRouter.put("/:id", updateNote)

notesRouter.delete("/:id", deleteNote)

export default notesRouter
