import express from 'express'
import {StudentRegistration, getSession} from '../services/sessions.service.js'

const router = express.Router()

router.post("/", (req, res) =>{
    try {
        const {sessionId}= req.params
        const {studentId}= req.body
        const result = await StudentRegistration(sessionId, studentId)
        res.status(201).json(result)
    } catch (error) {
        const status = error.status || 500
        res.status(status).json(error)
    }
})

router.get("/", (req, res) =>{
    try {
        const {SessionId} = req.params
        const result = await getSession(SessionId)
        res.status(200).json(result)
    } catch (error) {
        const status = error.status || 500
        res.status(status).json(error)
    }
})

export default router