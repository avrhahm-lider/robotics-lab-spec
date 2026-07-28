import express from 'express'
import { createUser, getUser } from '../services/users.service.js'

const router = express.Router()

router.post("/", (req, res) =>{
    try {
        const result = await createUser(req.body)
        res.status(201).json(result)
    } catch (error) {
        const status = error.status || 500
        res.status(status).json(error)
    }
})

router.get("/", (req, res) =>{
    try {
        const {userId} = req.params
        const result = await getUser(userId)
        res.status(200).json(result)
    } catch (error) {
        const status = error.status || 500
        res.status(status).json(error)
    }
})

export default router