import sessionsDal from '../DAL/sessions.dal'
import z from 'zod'
import { createError } from './createError'
import usersDal from '../DAL/users.dal'
import { SIGN_OUT_SCOPES } from '@supabase/supabase-js'

const ValidBody = z.object({
    "studentId": z.string()
})

export async function StudentRegistration(sId, uId) {
    if (!sessionsDal.ObjectId.isValid(sId) || !sessionsDal.ObjectId.isValid(uId)) 
        throw createError(400, "invalid id")
    const session = await sessionsDal.getSessions(sId)
    if (!session) throw createError(404, "session not fund")
    const user = await usersDal.findUser(uId)
    if (!user) throw createError(404, "user not fund")
    if (!session.remainingSpots > 0)
        throw createError(409, "session is full")
    if(user.labSessionsIds.includes(uId))
        throw createError(400, "user is alrady registered")
    user.labSessionsIds.push(sId)
    usersDal.updateUser(uId, {labSessionsIds: user.labSessionsIds})
    const sessUpdate = { 
       remainingSpots: --session.remainingSpots,
       registeredCount: ++session.registeredCount
    }
    sessionsDal.updateSession(sId,sessUpdate)
    return {remainingSpots: session.remainingSpots}
}

export async function getSession(id) {
    if(!sessionsDal.ObjectId.isValid(id))
        throw createError(400, "invalid id")
    const session = await sessionsDal.getSession(id)
    if (!user)
        throw createError(404," session not found")
    return session
}