import usersDal from '../DAL/users.dal.js'
import z from 'zod'
import { createError } from './createError.js'


const User = z.object({
  "firstName": z.string().min(),
  "lastName": z.string().min(),
  "className": z.string().min
}
)

export async function createUser(body) {
    const checkBody = User.safeParse(body)
    if (!checkBody.success)
        throw createError(400, "invalid body")
    body.labSessionsIds = []
    return usersDal.creatUser(body)
}

export async function getUser(id){
    if(!usersDal.ObjectId.isValid(id))
        throw createError(400, "invalid id")
    const user = await usersDal.getUser(id)
    if (!user)
        throw createError(404," user not found")
    return user
}