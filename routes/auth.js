import express from 'express'
import { registerUser, loginUser } from '../controllers/users.js'
import { validateLoginUser, validateRegiserUser } from '../middlewares/validateUser.js'

const router = express.Router()

// all routes
router.post("/create", validateRegiserUser, registerUser)
router.post("/login", validateLoginUser, loginUser)

export default router