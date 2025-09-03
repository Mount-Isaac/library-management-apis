import express from 'express'
import { Books } from '../models/models.js'
import { createBook, DeleteBookById, getAllBooks, getBookById, updateBookById } from '../controllers/books.js'
import { validateBookId, validateBookTitle } from '../middlewares/validateUser.js'

const router = express.Router()

router.get("/", getAllBooks)
router.post("/create", createBook)
router.get("/:id", validateBookId, getBookById)
router.put("/:id", validateBookTitle, validateBookId, updateBookById)
router.delete("/:id", validateBookId, DeleteBookById)

export default router